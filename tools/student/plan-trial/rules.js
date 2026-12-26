/* the proposed rules, as a trial planner running inside the page beside the real one. Everything is worked out from saved results. */
window.Rules = (function () {
  const DAY = 864e5, K = Plan.kit, S = Stu, R = { pass: 50, marks: 5, last: 28, review: .25, park: 7, back: 3, paperEvery: 7, core: 180 };
  const M = Plan.marksOn, sum = l => l.reduce((n, x) => n + x.m, 0);
  function look(exam) {
    const L = S.life(), now = Date.now(), out = {};
    S.STARS.forEach(x => { const s = x.id, l = S.onStar(s), ex = l.filter(r => /^(Exam question|Topic review)$/.test(r.kind)), ch = l.filter(r => /^(Star|Lab) check$|^Mixed/.test(r.kind)), big = ch.filter(r => r.of >= 10), tried = ex.reduce((n, r) => n + r.of, 0), got = ex.reduce((n, r) => n + r.got, 0);
      let row = 0; for (let i = big.length - 1; i >= 0 && 100 * big[i].got < R.pass * big[i].of; i--) row++;
      out[s] = { s, t: x.t, L: L[s], ok: L[s].stage >= 2, strong: L[s].stage === 3, due: L[s].fading, tried, ex: tried ? got / tried : null, last: l.length ? l[l.length - 1].t : 0, lastCheck: ch.length ? ch[ch.length - 1].t : 0, fails: row, met: !!(l.length || S.mine.learned[s]), marks: M(s) }; out[s].covered = out[s].ok && tried >= Math.min(R.marks, M(s)); });
    return out;
  }
  /** Which half of its topic's marks an idea is in: 1 = the ideas that together carry most of the topic's marks. */
  let rounds = null; function round(s) { if (R.group) return R.group[s] || 2; if (!rounds) { rounds = {}; for (let t = 1; t <= 8; t++) { const l = S.starsOf(t).slice().sort((a, b) => M(b.id) - M(a.id)); l.forEach((x, i) => rounds[x.id] = R.tiers ? Math.floor(i * R.tiers / l.length) + 1 : i < Math.ceil(l.length / 2) ? 1 : 2); } } return rounds[s]; }
  function order(X, o) { const at = {}; S.STARS.forEach((x, i) => at[x.id] = i); const first = o.topics || [1, 2, 3, 4, 5, 6, 7, 8];
    return Object.values(X).filter(x => !x.ok).sort((a, b) => (o.rounds === false ? 0 : round(a.s) - round(b.s)) || first.indexOf(a.t) - first.indexOf(b.t) || at[a.s] - at[b.s]); }
  function build(len, o, mem) {
    const X = look(), now = Date.now(), daysLeft = Math.round((o.exam - now) / DAY), span = Math.min(R.last, Math.round((o.exam - o.from) / DAY / 4)), late = daysLeft <= span, seq = [], used = {}, end = len < 30 ? 0 : 3; let room = len - end, since = 0, br = len < 60 ? 0 : 1 + Math.floor((len - 60) / 40);
    const put = x => { seq.push(x); room -= x.m; since += x.m; (x.run && x.run.stars || [x.star]).forEach(s => { if (s) used[s] = 1; }); }, rest = () => { if (br && since >= 25 && room >= 15) { seq.push({ k: 'rest', m: 5, name: '' }); room -= 5; since = 0; br--; } };
    const item = (k, s) => K.item(S.task(k, s)), ago = t => t ? (now - t) / DAY : 999;
    const fresh = order(X, o).filter(x => (!o.taught || (now - o.from) / DAY >= o.taught[x.t]) && !(x.fails >= 2 && ago(x.lastCheck) < R.park) && ago(x.lastCheck) >= .6), left = Object.values(X).filter(x => !x.covered);
    /* reviews: due ones first, then ones passed but not strong, no sooner than R.back days after the last look; worth most marks first */
    const revs = Object.values(X).filter(x => x.ok && !S.resting(x.s) && (x.due || !x.strong && ago(x.lastCheck) >= R.back * Math.pow(2, Math.max(0, S.onStar(x.s).filter(r => r.of === 5 && !/Exam/.test(r.kind)).length - 1)))).sort((a, b) => b.due - a.due || b.marks - a.marks);
    /* ideas to know very well: another check until it reaches R.sec percent, a few days apart */
    const g1 = s => R.group && R.group[s] === 1, lastBig = s => { const l = S.onStar(s).filter(r => r.of >= 10 && !/Exam|Topic/.test(r.kind)), r = l[l.length - 1]; return r ? 100 * r.got / r.of : 0; };
    const sec = !R.sec ? [] : Object.values(X).filter(x => x.ok && g1(x.s) && Math.max(lastBig(x.s), S.onStar(x.s).filter(r => r.of === 5 && !/Exam/.test(r.kind)).slice(-1).map(r => 20 * r.got)[0] || 0) < R.sec && ago(x.last) >= (R.gap || 2)).sort((a, b) => a.last - b.last);
    if (R.keep) revs.sort((a, b) => g1(b.s) - g1(a.s) || b.due - a.due || b.marks - a.marks);
    const secure = () => { const x = sec.filter(x => !used[x.s])[0]; if (!x || room < 15) return false; rest(); const a = K.item(S.task('improve', x.s)); a.k = 'improve'; a.star = x.s; a.m = Math.min(a.m || 8, 8); put(a); put({ k: 'mixed', m: 5, name: '', run: { stars: [x.s] } }); return true; };
    const owed = Object.values(X).filter(x => x.ok && !x.covered).sort((a, b) => a.last - b.last);
    const unused = s => M(s) - X[s].tried;
    const poor = Object.values(X).filter(x => x.ok && x.covered && x.ex != null && unused(x.s) >= 4).sort((a, b) => a.ex - b.ex);
    const review = n => { const l = revs.filter(x => !used[x.s]).slice(0, Math.min(n, 3, Math.floor(room / 5))); if (!l.length) return false; rest(); put({ k: 'mixed', m: 5 * l.length, name: '', run: { stars: l.map(x => x.s) } }); return true; };
    const exam = (l, m) => { const x = l.filter(x => !used['e' + x.s] && unused(x.s) >= 2)[0]; if (!x || room < 8) return false; rest(); const mm = Math.min(m, room, 2 * unused(x.s)); if (mm < 4) return false; const e = K.item(S.task('exam', x.s)); e.m = mm; put(e); used['e' + x.s] = 1; return true; };
    const visit = () => { for (const x of fresh) { if (used[x.s]) continue; const a = item('learn', x.s), l = [a, Object.assign(K.item(S.task('check', x.s)))]; if (S.mine.learned[x.s] && (!x.fails || S.mine.learned[x.s] > x.lastCheck)) l.shift(); if (sum(l) > room) { if (sum(l) > len && !seq.length && a.m <= room && l.length > 1) { put(a); return true; } return false; } rest(); if (sum(l) > room) return false; l.forEach(put); return true; } return false; };
    const paper = () => { const m = S.paperMins(30) + 10; if (room < m || ago(mem.paper || 0) < R.paperEvery) return false; rest(); if (room < m) return false; put({ k: 'paper', t: 0, m, name: '30 marks', weak: 1 }); mem.paper = now; return true; };
    const core = () => { if (o.core === false || room < 15 || (mem.since || 0) < R.core || (mem.k || 0) >= 15) return false; const id = 'K' + ((mem.k || 0) % 15 + 1); rest(); if (room < 15) return false; put({ k: 'learn', core: 1, key: id, m: 15, name: id }); mem.k = (mem.k || 0) + 1; mem.since = 0; return true; };
    mem.since = (mem.since || 0) + len;
    /* a mixed set of exam questions, on the ideas with the fewest exam marks so far */
    const set = () => { if (room < 20 || mem.set && ago(mem.set) < .9) return false; const ok = Object.values(X).filter(x => x.met && unused(x.s) >= 2).sort((a, b) => a.tried - b.tried || a.ex - b.ex); if (ok.length < 4) return false; rest(); const m = Math.min(30, room); put({ k: 'set', m, name: 'Mixed exam questions', ids: ok.slice(0, Math.floor(m / 4)).map(x => x.s) }); mem.set = now; return true; };
    const budget = Math.max(1, Math.round(R.review * len / 5)); let given = 0; const rev = n => { n = Math.min(n, budget - given); if (n < 1) return false; const a = seq.length; if (!review(n)) return false; given += seq[seq.length - 1].run.stars.length; return true; };
    const minsLeft = o.perDay ? o.perDay * Math.max(0, daysLeft - span) : 0, need = fresh.length * 22 + owed.length * 10 + fresh.length * 10;
    if (sec.length >= (R.cap || 1)) secure();
    if (!late) {
      if ((mem.since || 0) >= R.core && (mem.k || 0) < 15) { core(); if (len >= 30) visit(); rev(1); exam(owed, 10); }
      else if (len < 30) { const v = fresh.length && !(owed.length >= 2) && visit(); if (!v) { rev(1); exam(owed, 10) || exam(poor, 10); rev(1); exam(owed, 10); } }
      else if (R.share && revs.length >= 3 && (mem.rev || 0) < R.share * (mem.tot || 0) - 5) { review(3); exam(owed, 10) || exam(poor, 10); if (len >= 50) visit(); exam(owed, 10); core(); } else { rev(R.first || (room >= 38 && len >= 50 ? 2 : 1)); if (fresh.length) visit(); if (owed.length) exam(owed, 10); core(); }
      for (let i = 0; i < 12 && room >= 5; i++) if (!(visit() || exam(owed, 10) || rev(3) || !fresh.length && exam(poor, 10) || review(3) || exam(poor, 10))) break;
    } else {
      const big = fresh.filter(x => round(x.s) <= (R.group ? 1 : (R.tiers || 2) / 2)).length;
      if (!paper()) { rev(len < 30 ? 1 : 2); if (big && len >= 30) visit(); exam(owed, 10); set(); }
      for (let i = 0; i < 12 && room >= 5; i++) if (!(exam(owed, 10) || set() || exam(poor, 10) || rev(3) || visit() || review(3))) break;
    }
    mem.tot = (mem.tot || 0) + len; mem.rev = (mem.rev || 0) + seq.reduce((n, x) => n + (x.k === 'mixed' ? x.m : 0), 0);
    if (len - end > 0) seq.push({ k: 'end', m: Math.max(0, Math.min(5, end + room)), name: '' }); return seq;
  }
  /** The days before a test: everything on it is met, a third of the time goes to mixed exam questions, and ideas already passed go straight to questions. */
  function test(len, o, mem) {
    const X = look(), now = Date.now(), l = S.STARS.filter(x => !o.topic || x.t === o.topic).map(x => X[x.id]), end = len < 30 ? 0 : 3, seq = []; let room = len - end; const put = x => { seq.push(x); room -= x.m; };
    const rest = () => { if (len >= 60 && !seq.some(x => x.k === 'rest') && len - end - room >= 25 && room >= 15) put({ k: 'rest', m: 5, name: '' }); };
    mem.total = mem.total || o.total; const left = mem.total - (mem.spent || 0); mem.spent = (mem.spent || 0) + len;
    const need = l.filter(x => !x.ok && !S.mine.learned[x.s]), ago = t => (now - t) / DAY, n = need.length, each = n ? left * .5 / n : 0;
    const back = l.filter(x => x.met && ago(x.last || S.mine.learned[x.s] || 0) >= .6 && !(x.strong && !x.due)).sort((a, b) => a.last - b.last);
    const owedSet = Math.max(0, (mem.spent) / 4 - (mem.exam || 0));
    if (len >= 30 && back.length && n) put({ k: 'mixed', m: 5, name: '', run: { stars: [back[0].s] } });
    const setMin = l.filter(x => x.met).length >= 3 ? Math.min(room, Math.max(0, Math.round(owedSet))) : 0;
    for (const x of need) { const a = K.item(S.task('learn', x.s)), full = each >= a.m + 15; const m = a.m + (full ? 15 : 0); if (m > room - (setMin >= 10 ? setMin : 0)) continue; rest(); put(a); if (full) { const c = K.item(S.task('check', x.s)); put(c); } X[x.s].met = 1; }
    const met = l.filter(x => x.met && M(x.s) - x.tried >= 2).sort((a, b) => a.tried - b.tried || (a.ex == null ? .5 : a.ex) - (b.ex == null ? .5 : b.ex) || b.marks - a.marks); rest();
    if (room >= 8 && met.length) { const m = Math.min(room, 30), ids = met.slice(0, Math.floor(m / 4)).map(x => x.s); put({ k: 'set', m: ids.length * 4, name: 'Mixed exam questions', ids }); mem.exam = (mem.exam || 0) + ids.length * 4; }
    const b2 = back.filter(x => !seq.some(y => y.star === x.s || y.run && y.run.stars && y.run.stars.includes(x.s))).slice(0, Math.min(3, Math.floor(room / 5))); if (b2.length) put({ k: 'mixed', m: 5 * b2.length, name: '', run: { stars: b2.map(x => x.s) } });
    if (end) seq.push({ k: 'end', m: Math.min(5, end + room), name: '' }); return seq;
  }
  return { build, look, round, R, test };
})();
