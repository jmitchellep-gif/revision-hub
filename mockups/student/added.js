/* Results a student adds themselves (John, 28 Dec): an exam marked at school that the teacher hasn't put on, or a paper they sat and marked
   themselves away from the website, such as a past paper printed from the Exams page. Typed in, never a file.
   Kept in lk-added, the whole list each time: [{id, who, name, paper, topic, day, got, of, by: 'school'|'self', full, made, gone?}].
   full = timed, without notes. A deleted one stays, marked gone, so the deletion reaches the school Sheet (hub thread, 28 Dec).
   Whether one counts in the average exam grade is CosmosStars.added (star-rules.js), the one rule the Sheet uses too: 30 marks or more,
   timed without notes when self-marked, and a teacher's result for the same exam (same marks and total, within a week) counts in its place.
   dashboard.js tests() lists them; the editor opens from My results and the Past papers page. */
window.StudentAdded = (function () {
  'use strict';
  var S = Stu, KEY = 'lk-added', DAY = 864e5;
  function get() { try { var l = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
  function put(l) { try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) {} }
  /** A whole school day, kept as noon in Malaysia, as state.js shows a test day. */
  function noon(day) { var p = day.split('-'); return Date.UTC(+p[0], p[1] - 1, +p[2], 4); }
  function mine() { return get().filter(function (r) { return r.who === S.id && !r.gone && !(window.LK_ROUTE === '4SD0' && /-2P-/.test(r.paper || '')); }); }     // Double Award sits Paper 1P only, as state.js leaves out Paper 2P questions
  /** The teacher's own exams for this student, whole or one topic, as {t, got, of}. */
  function teacher() {
    var l = (S.base.exams || []).map(function (x) { return { t: x.t, got: x.got, of: x.of }; }), by = {};
    (S.base.results || []).forEach(function (r) { if (r.kind !== 'Teacher exam') return; var k = r.t + '/' + S.by[r.star].t; var e = by[k] = by[k] || { t: r.t, got: 0, of: 0 }; if (r.total) { e.got = r.total[0]; e.of = r.total[1]; } else { e.got += r.got; e.of += r.of; } });     // total: the exam's own, when a question counts for two key ideas
    return l.concat(Object.keys(by).map(function (k) { return by[k]; }));
  }
  /** id -> '' when it counts, or why not: 'teacher', 'short' or 'untimed'. */
  function why() { return window.CosmosStars && CosmosStars.added ? CosmosStars.added(mine(), teacher()) : {}; }
  /** Rows for dashboard.js tests(): one per result added, with loose when it doesn't count. */
  function tests() {
    var w = why();
    return mine().map(function (r) { return { name: r.name, topic: r.topic || 0, got: r.got, of: r.of, t: noon(r.day), loose: !!w[r.id] || w[r.id] === undefined, added: r.by, addedId: r.id, paper: r.paper, why: w[r.id] }; });
  }
  /** The line under an added result's name. */
  function note(x) { return (x.added === 'school' ? 'Marked at school' : 'Marked by you') + (x.why === 'teacher' ? ' · your teacher\'s mark counts' : x.why === 'untimed' ? ' · not counted' : ''); }
  function canAdd() { return !window.COSMOS_HUB || !!(COSMOS_HUB.canAdd && COSMOS_HUB.canAdd()); }

  /* ---- the editor: one pop-up, opened from everywhere, Cancel left of Done ---- */
  var ed = null, was = '', $ = function (q) { return document.querySelector(q); };
  function esc(t) { return QText.esc(String(t)); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function today() { return iso(new Date()); }
  /** Released past papers, newest first; Double Award sits Paper 1P only. Never an embargoed series (exam-index.js has none). */
  function papers() {
    return (window.COSMOS_WHOLE_PAPERS || []).filter(function (d) { return window.LK_ROUTE !== '4SD0' || /-1P-/.test(d.id); }).slice()
      .sort(function (a, b) { var x = a.id.split('-'), y = b.id.split('-'); return y[3] - x[3] || (x[2] < y[2] ? -1 : x[2] > y[2] ? 1 : 0) || a.id.length - b.id.length; });
  }
  function paperName(d) { return d.name.replace(/^Jun /, 'June ').replace(/^Nov /, 'November ').replace(/^Jan /, 'January '); }
  function paper(id) { return papers().filter(function (d) { return d.id === id; })[0]; }
  function opt(v, words, on) { return '<option value="' + esc(v) + '"' + (on ? ' selected' : '') + '>' + esc(words) + '</option>'; }
  function box(label, inner, cls) { return '<label class="tpc t-f' + (cls ? ' ' + cls : '') + '"><span>' + label + '</span>' + inner + '</label>'; }
  function seg(label, k, l) { return '<div class="tpc t-f"><span>' + label + '</span><div class="ad-sg" role="radiogroup" aria-label="' + label + '">' + l.map(function (x) { return '<button type="button" role="radio" data-ad="' + k + '" data-v="' + x[0] + '" aria-checked="' + (ed[k] === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div></div>'; }
  function num(v) { return v === '' || v == null ? NaN : +v; }
  function problem() {
    var P = ed.paper && paper(ed.paper), of = P ? P.marks : num(ed.of), got = num(ed.got);
    if (!P && !ed.name.trim()) return 'name'; if (!ed.day) return 'day';
    if (ed.day > today()) return 'Choose today or an earlier day'; if (ed.day < '2020-01-01') return 'Choose a day in 2020 or later';
    if (!(of > 0 && of <= 300 && of % 1 === 0)) return isNaN(of) ? 'of' : 'Out of must be a whole number from 1 to 300';
    if (isNaN(got)) return 'got'; if (got < 0 || got > of || got * 2 % 1) return 'Marks must be between 0 and ' + of + ', in half marks at most';
    if (!ed.by) return 'by'; if (ed.by === 'self' && ed.full == null) return 'full';
    if (mine().some(function (r) { return r.id !== ed.id && r.day === ed.day && r.of === of && r.got === got && r.name === (P ? paperName(P) : ed.name.trim()); })) return 'This result is already in your list'; return '';
  }
  function body() {
    var P = ed.paper && paper(ed.paper);
    return '<div class="t-fs ad-fs">' + box('Exam', '<select data-ad="paper">' + opt('', 'School exam or another paper', !ed.paper) + '<optgroup label="Past papers">' + papers().map(function (d) { return opt(d.id, paperName(d), d.id === ed.paper); }).join('') + '</optgroup></select>', 'ad-w3') +
      box('Day sat', '<input type="date" data-ad="day" value="' + ed.day + '" min="2020-01-01" max="' + today() + '">') +
      (P ? '' : box('Name', '<input data-ad="name" maxlength="60" value="' + esc(ed.name) + '">', 'ad-w2') + box('Topic', '<select data-ad="topic">' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (t) { return opt(t, t ? S.TOPICS[t] : 'Several topics', t === ed.topic); }).join('') + '</select>', 'ad-w2')) +
      box('Marks', '<input type="number" inputmode="decimal" data-ad="got" min="0" step="0.5" value="' + esc(ed.got) + '">') +
      box('Out of', P ? '<input type="number" value="' + P.marks + '" disabled>' : '<input type="number" inputmode="numeric" data-ad="of" min="1" max="300" value="' + esc(ed.of) + '">') +
      seg('Marked', 'by', [['school', 'At school'], ['self', 'By me']]) + (ed.by === 'self' ? seg('Timed, without notes', 'full', [[true, 'Yes'], [false, 'No']]) : '') + '</div><p class="err" role="alert"></p>';
  }
  function ready() { var p = problem(), b = $('.adpop [data-ad=save]'); if (b) b.disabled = !!p; var e = $('.adpop .err'); if (e) e.textContent = p.length > 5 ? p : ''; }
  function open(id) {
    if (!canAdd()) return;
    if (window.Later && !Later.here()) { Later.wait(); var n = 0, w = setInterval(function () { if (Later.here() || ++n > 100) { clearInterval(w); if (Later.here()) open(id); } }, 100); return; }     // the past papers come with exam-index.js
    var r = id && mine().filter(function (x) { return x.id === id; })[0];
    ed = r ? Object.assign({}, r) : { id: '', name: '', paper: '', topic: 0, day: '', got: '', of: '', by: '', full: null }; was = JSON.stringify(ed);
    Pages.pop(r ? 'Your result' : 'Add a result', body(), (r ? '<button class="quiet" data-ad="del">Delete</button>' : '') + '<span class="t-gap"></span><button class="quiet" data-act="shut">Cancel</button><button class="blue" data-ad="save">Done</button>');
    $('.pop').classList.add('adpop'); ready(); var f = $('.adpop select'); if (f) f.focus({ preventScroll: true }); $('.adpop .pb').scrollTop = 0;
  }
  function redraw(q) { var b = $('.adpop .pb'); b.innerHTML = body(); ready(); var f = q && $('.adpop ' + q); if (f) f.focus({ preventScroll: true }); }
  function changed() { Pages.draw(); }
  var gone = 0;
  function toast(t, undo) { var o = $('.toast'); if (o) o.remove(); clearTimeout(gone); document.body.insertAdjacentHTML('beforeend', '<div class="toast" role="status"><span>' + esc(t) + '</span>' + (undo ? '<button data-ad="undo">Undo</button>' : '') + '</div>'); gone = setTimeout(function () { var x = $('.toast'); if (x) x.remove(); }, 7000); }
  var before = null;
  function keep(r, words) { var l = get(); before = JSON.stringify(l); l = l.filter(function (x) { return x.id !== r.id; }).concat(r); put(l); Pages.shut(); changed(); toast(words, true); }
  function save() {
    if (problem()) return; if (ed.id && JSON.stringify(ed) === was) { Pages.shut(); return; }
    var P = ed.paper && paper(ed.paper), r = { id: ed.id || 'ADD-' + Date.now().toString(36), who: S.id, name: P ? paperName(P) : ed.name.replace(/[<>]/g, '').trim().slice(0, 60), paper: P ? P.id : '', topic: P ? 0 : +ed.topic || 0,
      day: ed.day, got: +ed.got, of: P ? P.marks : +ed.of, by: ed.by, full: ed.by === 'school' || ed.full, made: Date.now() };     // a school's exam is taken as timed; only a self-marked one is asked
    keep(r, (ed.id ? 'Saved ' : 'Added ') + r.name);
  }
  function del() { var r = Object.assign({}, mine().filter(function (x) { return x.id === ed.id; })[0], { gone: true, made: Date.now() }); keep(r, 'Deleted ' + r.name); }
  function undo() { if (before == null) return; var l = JSON.parse(before), now = get(); before = null;     // what was there before, marked as changed now so it wins on every laptop
    var ids = {}; now.forEach(function (x) { ids[x.id] = 1; }); l.forEach(function (x) { delete ids[x.id]; });
    l = l.map(function (x) { var y = now.filter(function (z) { return z.id === x.id; })[0]; return y && JSON.stringify(y) !== JSON.stringify(x) ? Object.assign({}, x, { made: Date.now() }) : x; });
    Object.keys(ids).forEach(function (k) { var y = now.filter(function (z) { return z.id === k; })[0]; l.push(Object.assign({}, y, { gone: true, made: Date.now() })); });
    put(l); var o = $('.toast'); if (o) o.remove(); changed(); toast('Undone'); }
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.ad; if (!k || !e.target.closest('.adpop')) return; if (k === 'name' || k === 'got' || k === 'of' || k === 'day') { ed[k] = e.target.value; ready(); } });
  document.addEventListener('change', function (e) {
    var k = e.target.dataset && e.target.dataset.ad; if (!k || !e.target.closest('.adpop')) return;
    if (k === 'paper') { ed.paper = e.target.value; if (ed.paper) { ed.topic = 0; } redraw('[data-ad=paper]'); }
    else if (k === 'topic') ed.topic = +e.target.value; else { ed[k] = e.target.value; ready(); }
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ad]'); if (!b || b.disabled || b.tagName === 'SELECT' || b.tagName === 'INPUT') return; var a = b.dataset.ad;
    if (a === 'open') { Pages.shut(); open(b.dataset.id); } else if (a === 'save') save(); else if (a === 'del') del(); else if (a === 'undo') undo();
    else if (a === 'by' || a === 'full') { ed[a] = a === 'full' ? b.dataset.v === 'true' : b.dataset.v; redraw('[data-ad=' + a + '][aria-checked=true]'); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.closest && e.target.closest('.adpop') && e.target.tagName === 'INPUT' && !problem()) { e.preventDefault(); save(); } });
  /** The button that opens the editor, the quiet kind beside a page's one gold button. */
  function button() { return canAdd() ? '<button class="line ad-add" data-ad="open">Add a result</button>' : ''; }
  return { tests: tests, note: note, open: open, button: button, canAdd: canAdd, list: mine };
})();
