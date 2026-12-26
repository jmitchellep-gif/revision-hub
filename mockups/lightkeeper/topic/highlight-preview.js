/* Mark it by highlighting: a preview (John, 26 Dec, "something to maybe develop").
   The student writes an answer, then for each mark scheme point they think they made, highlights the words in their
   own answer that made it. A point counts only with words highlighted. Done shows each point's highlighted words
   beside what the scheme accepts and rejects for that point, for the student to compare. The website checks nothing,
   so it never shows a tick, "Correct" or any colour of approval: the marks are only ever "You gave yourself". */
(function(){
"use strict";
var PID = "IG-PH-1P-2101-Q10b";
// the scheme's "do not accept" answers, matched by hand to the point they would have earned (ours, from the scheme)
var NOT = {2: ["particles expand"], 3: ["particles become less dense"]};
var p = (window.COSMOS_EXAM || []).filter(function(x){ return x.id === PID; })[0];
var root = document.getElementById("hl");
if (!p){ root.innerHTML = '<p>Question not found.</p>'; return; }

var CAP = (/any (\w+) from/i.exec(p.ms[0] || "") || [])[1];
CAP = {two: 2, three: 3, four: 4, five: 5, six: 6}[String(CAP).toLowerCase()] || p.marks;
var PTS = [];   // [ms index, text]
p.ms.forEach(function(m, i){ if (/\(\d\)\s*$/.test(m)) PTS.push([i, m.replace(/\s*\(\d\)\s*$/, "")]); });

var S = {stage: "write", ans: "", words: [], hl: {}, off: {}, act: 1, anchor: null, drag: null, undo: [], redo: []};
// hl: point number (1-based) -> [from word, to word]

function esc(t){ return String(t).replace(/[&<>"]/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]; }); }
function figs(t){ return esc(t).replace(/\[\[fig:([^|\]]+)\|(\d+)\|([^\]]*)\]\]/g, function(_, f, w, a){ return '</p><figure class="qfig"><img src="fig/' + f + '.webp" alt="' + a + '" style="width:' + Math.min(+w, 520) + 'px" draggable="false"></figure><p>'; }); }
function paras(t){ return String(t || "").split(/\n{2,}/).map(function(x){ return '<p>' + figs(x) + '</p>'; }).join("").replace(/<p><\/p>/g, ""); }
function given(){ return Object.keys(S.hl).length; }
function score(){ return Math.min(CAP, Object.keys(S.hl).filter(function(k){ return !(S.stage === "cmp" && S.off[k]); }).length); }
function isMac(){ return /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent); }
var IC = {
  pen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 15l-2 2 2.5 2.5L12 17M9 15l8.5-8.5 3 3L12 17z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 21h7" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".55"/></svg>',
  undo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14L4 9l5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 9h10a6 6 0 010 12h-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 013 3L8 18.5zM13.5 7l3 3" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
  erase: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 20h12M5.5 14.5l8-8a2 2 0 012.8 0l2.2 2.2a2 2 0 010 2.8L12 18H8z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9.5 10.5l5 5" stroke="currentColor" stroke-width="1.9"/></svg>',
  redo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 14l5-5-5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 9H10a6 6 0 000 12h3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
};

function keep(){ S.undo.push(JSON.stringify(S.hl)); S.redo = []; }
function undo(){ if (!S.undo.length) return; S.redo.push(JSON.stringify(S.hl)); S.hl = JSON.parse(S.undo.pop()); S.anchor = null; draw(); }
function redo(){ if (!S.redo.length) return; S.undo.push(JSON.stringify(S.hl)); S.hl = JSON.parse(S.redo.pop()); S.anchor = null; draw(); }
function setRange(n, a, b){ keep(); var lo = Math.min(a, b), hi = Math.max(a, b);
  S.hl[n] = [lo, hi]; S.anchor = null; }
function owners(i){ return Object.keys(S.hl).filter(function(k){ var r = S.hl[k]; return i >= r[0] && i <= r[1]; }).map(Number); }
function quote(n){ var r = S.hl[n]; return r ? S.words.slice(r[0], r[1] + 1).join(" ").replace(/[.,;:!?]+$/, "") : ""; }

function question(){
  return '<section class="box hq"><div class="src">' + esc(p.paper) + ' · Question ' + esc(p.label) + ' · ' + p.marks + ' marks</div>' +
    '<div class="stem">' + paras(p.stem) + '</div><div class="qtext">' + paras(p.text) + '</div></section>';
}
function answerWords(){
  var lo = S.drag ? Math.min(S.drag[0], S.drag[1]) : S.anchor, hi = S.drag ? Math.max(S.drag[0], S.drag[1]) : S.anchor;
  return S.words.map(function(w, i){ var o = owners(i), starts = o.filter(function(n){ return S.hl[n][0] === i; }), live = lo != null && i >= lo && i <= hi;
    return starts.map(function(n){ return '<sup class="hn" aria-hidden="true">' + n + '</sup>'; }).join("") +
      '<span class="w' + (o.length ? " on" : "") + (live ? " live" : "") + (o.indexOf(S.act) >= 0 ? " cur" : "") + '" data-w="' + i + '">' + esc(w) + '</span>'; }).join(" ");
}
function focusSel(q){ var el = root.querySelector(q); if (el) el.focus({preventScroll: true}); }
function draw(){
  var h = '<div class="hwrap">' + question() + '<section class="box ha">';
  if (S.stage === "write"){
    h += '<h2>Your answer</h2><textarea class="ans" id="ans" rows="9" aria-label="Your answer">' + esc(S.ans) + '</textarea>' +
      '<div class="acts"><button class="btn main" data-mark' + (S.ans.trim() ? "" : " disabled") + '>Mark it</button></div>';
  } else if (S.stage === "mark"){
    h += '<div class="hstick"><div class="mhead"><h2>Your answer</h2><button class="btn hb" data-edit title="Change my answer" aria-label="Change my answer">' + IC.edit + '</button></div><div class="hans' + (S.act ? " picking" : "") + '" id="hans">' + answerWords() + '</div></div>' +
      '<div class="mhead"><h2>Mark scheme</h2><span class="any">Any ' + CAP + '</span></div><ol class="hpts">' +
      PTS.map(function(pt, k){ var n = k + 1, q = quote(n), on = S.act === n;
        return '<li class="' + (q ? "has" : "") + (on ? " act" : "") + '" data-row="' + n + '"><span class="pn">' + n + '</span><div class="pb"><span class="pt">' + esc(pt[1]) + '</span>' +
          (q ? '<span class="yq">' + esc(q) + '</span>' : '') + '</div>' +
          (q && on ? '<button class="btn hb" data-clear="' + n + '" title="Remove the highlight" aria-label="Remove the highlight for point ' + n + '">' + IC.erase + '</button>' : '') +
          '<button class="btn hb" data-pick="' + n + '" aria-pressed="' + on + '" title="' + (q ? "Change the highlight" : "Highlight the words") + '" aria-label="Highlight the words for point ' + n + '">' + IC.pen + '</button></li>'; }).join("") + '</ol>' +
      '<div class="hfoot"><div class="ur"><button class="btn" data-undo title="Undo (' + (isMac() ? "Cmd" : "Ctrl") + '+Z)" aria-label="Undo"' + (S.undo.length ? "" : " disabled") + '>' + IC.undo + '</button>' +
      '<button class="btn" data-redo title="Redo (' + (isMac() ? "Cmd+Shift+Z" : "Ctrl+Y") + ')" aria-label="Redo"' + (S.redo.length ? "" : " disabled") + '>' + IC.redo + '</button></div>' +
      '<span class="score">You gave yourself <b>' + score() + '</b> of ' + p.marks + '</span><button class="btn done" data-done>Done</button></div>';
  } else {
    h += '<div class="mhead"><h2>Your marks beside the mark scheme</h2></div>' +
      '<p class="score big">You gave yourself <b>' + score() + '</b> of ' + p.marks + '</p>' +
      '<div class="cmp"><div class="ch"><span>Mark scheme</span><span>Your words</span></div>' +
      PTS.map(function(pt, k){ var n = k + 1, q = quote(n);
        return '<div class="cr' + (q ? "" : " none") + '"><div class="cs"><span class="pn">' + n + '</span><div><span class="pt">' + esc(pt[1]) + '</span>' +
          (NOT[n] ? '<span class="nota">Not accepted: ' + NOT[n].map(esc).join("; ") + '</span>' : '') + '</div></div>' +
          '<div class="cy">' + (q ? '<span class="yq">' + esc(q) + '</span><div class="seg" role="group" aria-label="Point ' + n + '">' +
            '<button data-keep="' + n + '" aria-pressed="' + !S.off[n] + '">Keep the mark</button><button data-off="' + n + '" aria-pressed="' + !!S.off[n] + '">Take it off</button></div>'
            : '<span class="nc">Not claimed</span>') + '</div></div>'; }).join("") + '</div>' +
      (p.er && p.er.comment ? '<div class="didyou"><div class="k">Examiners\u2019 report</div><p>' + esc(p.er.comment) + '</p></div>' : '') +
      '<div class="acts"><button class="btn" data-again>Change my marks</button></div>';
  }
  root.innerHTML = h + '</section></div>';
  var ta = document.getElementById("ans"); if (ta) ta.addEventListener("input", function(){ S.ans = ta.value; var b = root.querySelector("[data-mark]"); if (b) b.disabled = !S.ans.trim(); });
}

root.addEventListener("click", function(e){ var t;
  if (e.target.closest("[data-mark]")){ S.words = S.ans.trim().split(/\s+/); S.hl = {}; S.off = {}; S.undo = []; S.redo = []; S.act = 1; S.stage = "mark"; draw(); return; }
  if ((t = e.target.closest("[data-keep]"))){ delete S.off[t.dataset.keep]; draw(); focusSel('[data-keep="' + t.dataset.keep + '"]'); return; }
  if ((t = e.target.closest("[data-off]"))){ S.off[t.dataset.off] = true; draw(); focusSel('[data-off="' + t.dataset.off + '"]'); return; }
  if (e.target.closest("[data-edit]")){ S.stage = "write"; S.hl = {}; S.off = {}; S.act = 1; draw(); var a = document.getElementById("ans"); if (a) a.focus(); return; }
  if ((t = e.target.closest("[data-pick]")) || ((t = e.target.closest("[data-row]")) && !e.target.closest("button"))){ var n = +(t.dataset.pick || t.dataset.row); S.act = S.act === n ? null : n; S.anchor = null; draw(); focusSel('[data-pick="' + n + '"]'); return; }
  if ((t = e.target.closest("[data-clear]"))){ keep(); delete S.hl[+t.dataset.clear]; S.act = null; S.anchor = null; draw(); return; }
  if (e.target.closest("[data-undo]")){ undo(); return; }
  if (e.target.closest("[data-redo]")){ redo(); return; }
  if (e.target.closest("[data-done]")){ S.act = null; S.stage = "cmp"; draw(); window.scrollTo(0, 0); return; }
  if (e.target.closest("[data-again]")){ S.stage = "mark"; draw(); return; }
});
// highlighting: drag across words, or tap the first word and then the last (click to place as well as drag)
root.addEventListener("pointerdown", function(e){ var w = e.target.closest("#hans .w"); if (!w || !S.act) return; e.preventDefault();
  S.drag = [+w.dataset.w, +w.dataset.w]; S.moved = false; draw(); });
root.addEventListener("pointermove", function(e){ if (!S.drag) return; var el = document.elementFromPoint(e.clientX, e.clientY), w = el && el.closest("#hans .w");
  if (w && +w.dataset.w !== S.drag[1]){ S.drag[1] = +w.dataset.w; S.moved = true; draw(); } });
// a scroll that starts on a word is not a highlight
document.addEventListener("pointercancel", function(){ if (S.drag){ S.drag = null; draw(); } });
document.addEventListener("pointerup", function(){ if (!S.drag) return; var d = S.drag; S.drag = null;
  if (S.moved || d[0] !== d[1]) setRange(S.act, d[0], d[1]);
  else if (S.anchor == null) S.anchor = d[0];
  else setRange(S.act, S.anchor, d[0]);
  draw(); });
document.addEventListener("keydown", function(e){
  if (S.stage !== "mark") return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z"){ e.preventDefault(); if (e.shiftKey) redo(); else undo(); }
  else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y"){ e.preventDefault(); redo(); }
  else if (e.key === "Escape" && (S.act || S.anchor != null)){ S.act = null; S.anchor = null; draw(); }
});
draw();
})();
