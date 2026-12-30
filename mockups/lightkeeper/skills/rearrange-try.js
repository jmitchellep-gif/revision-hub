/* Rearranging: six ways to move a number across the equals sign (try-out page for John, 29-30 Dec).
   Any number, letter or little ² can be moved, in any order (John, 30 Dec: "the chance to get things wrong"): the move is done to both whole
   sides with the lesson's own rules (rearrange.js), however messy that makes it, and numbers combine when the student taps or drops one on another.
   Every visible bit has a data-id that it keeps from one state to the next, so each move is animated from where things were. No timers. */
(function () {
  "use strict";
  var G = window.COSMOS_REARRANGE.engine;
  var RQ = window.COSMOS_REARRANGE;
  var S = G.S, N = G.N, MUL = G.MUL, DIV = G.DIV, ADD = G.ADD, SQ = G.SQ;

  var EQS = [
    { name: "12 = 4R", L: N(12), R: MUL(N(4), S("R")), unk: "R", ans: 3 },
    { name: "R ÷ 4 = 2", L: DIV(S("R"), N(4)), R: N(2), unk: "R", ans: 8 },
    { name: "20 = u + 8", L: N(20), R: ADD(S("u"), N(8)), unk: "u", ans: 12 },
    { name: "v² = 49", L: SQ(S("v")), R: N(49), unk: "v", ans: 7 },
    { name: "26 = 4R + 6", L: N(26), R: ADD(MUL(N(4), S("R")), N(6)), unk: "R", ans: 5 }
  ];
  EQS.forEach(function (q, k) { q.id = "try" + k; q.val = {}; G.EQS.push(q); });   // the lesson's rules judge a move on the true values (no square root of a side below zero)
  var VERS = ["1 Moves, then combines", "2 Moves, you combine", "3 Both sides as you drag", "4 Changes as you drag", "5 Drop on the =", "6 New line each move", "Changes as you drag, working below"];
  var ORDER = [6, 0, 1, 2, 3, 4, 5];
  function live4() { return st.v === 3 || st.v === 6; }   // the equation is always what is true for where the piece is held (John, 30 Dec)
  var SAY = { "−": function (p) { return "Take away " + p + " from both sides."; }, "+": function (p) { return "Add " + p + " to both sides."; },
    "÷": function (p) { return "Divide both sides by " + p + "."; }, "×": function (p) { return "Multiply both sides by " + p + "."; },
    "√": function () { return "Square root both sides."; }, "²": function () { return "Square both sides."; }, neg: function () { return "Multiply both sides by −1."; } };
  var ANN = function (pl) { return pl.op === "√" ? "√" : pl.op === "²" ? "²" : pl.op === "neg" ? "× (−1)" : pl.op + " " + G.txt(pl.part, "den"); };

  /* ---------- trees that keep their ids ---------- */
  var uid = 0;
  function nid() { return "n" + (++uid); }
  function norm(e, seen) {
    var n;
    if (e.k === "s" || e.k === "n") {
      if (!e.id) { e.id = nid(); seen[e.id] = 1; return e; }   // a fresh piece: give it a name
      if (seen[e.id]) { n = { k: e.k, v: e.v, id: nid() }; seen[n.id] = 1; return n; }
      seen[e.id] = 1; return e;
    }
    if (e.k === "mul") n = { k: "mul", a: e.a.map(function (f) { return norm(f, seen); }) };
    else if (e.k === "div") n = { k: "div", n: norm(e.n, seen), d: norm(e.d, seen) };
    else if (e.k === "add") n = { k: "add", a: e.a.map(function (x) { return { s: x.s, e: norm(x.e, seen) }; }) };
    else n = { k: e.k, e: norm(e.e, seen) };
    n.id = e.id && !seen[e.id] ? e.id : nid(); seen[n.id] = 1;
    return n;
  }
  function normSt(st) { var seen = {}; return { L: norm(st.L, seen), R: norm(st.R, seen) }; }
  function clone(e, keep) {   // keep: the same ids (the piece that moves); otherwise new ones
    var n;
    if (e.k === "s" || e.k === "n") { n = { k: e.k, v: e.v }; if (keep) n.id = e.id; return n; }
    if (e.k === "mul") n = { k: "mul", a: e.a.map(function (f) { return clone(f, keep); }) };
    else if (e.k === "div") n = { k: "div", n: clone(e.n, keep), d: clone(e.d, keep) };
    else if (e.k === "add") n = { k: "add", a: e.a.map(function (x) { return { s: x.s, e: clone(x.e, keep) }; }) };
    else n = { k: e.k, e: clone(e.e, keep) };
    if (keep) n.id = e.id;
    return n;
  }
  function at(e, p) { return p.reduce(function (x, i) { return i === "n" || i === "d" || i === "e" ? x[i] : x.k === "add" ? x.a[i].e : x.a[i]; }, e); }
  function strip(e, p, handle) {   // the node at p gets new names, so the copy that moves can keep the old ones
    if (!p.length) { if (handle) { var c = Object.assign({}, e); delete c.id; return c; } return clone(e, false); }
    var h = p[0], t = p.slice(1), n;
    if (e.k === "mul") { n = { k: "mul", a: e.a.slice() }; n.a[h] = strip(e.a[h], t, handle); }
    else if (e.k === "add") { n = { k: "add", a: e.a.map(function (x, i) { return i === h ? { s: x.s, e: strip(x.e, t, handle) } : x; }) }; }
    else if (e.k === "div") { n = h === "n" ? { k: "div", n: strip(e.n, t, handle), d: e.d } : { k: "div", n: e.n, d: strip(e.d, t, handle) }; }
    else n = { k: e.k, e: strip(e.e, t, handle) };
    n.id = e.id; return n;
  }

  /* ---------- a move: both whole sides get the step ---------- */
  function planMove(st, side, q, h) {
    RQ.eq = EQS[window.TRY ? window.TRY.st.e : 0].id;
    var sqm = !h && q.length && q[q.length - 1] === "e" && at(st[side], q.slice(0, -1)).k === "sq" && tok(at(st[side], q)) && sqMove(st, side, q);
    if (sqm) return sqm;
    var n = G.next(st, side, q, h), pl = n.pl;
    if (pl.no) return { no: pl.no };
    var o = side === "L" ? "R" : "L", node = at(st[side], q), part = pl.part;
    var mine = !h && part === node;   // the piece itself travels; otherwise (½, −1, √, ²) a new piece arrives
    var dst = G.apply(st[o], pl.op, mine ? clone(part, true) : part ? clone(part) : null);
    if (pl.op === "×" && mine && part.k === "s" && st[o].k === "s" && st[o].v === part.v) dst = { k: "sq", e: st[o], id: part.id };   // v × v lands as v²: the moved v becomes the ²
    if (h) dst = Object.assign({}, dst, { id: node.id });   // the ² is the √ that lands over the other side
    var src0 = mine || h ? strip(st[side], q, !!h) : st[side];
    var src = G.apply(src0, pl.op, part ? clone(part) : null);
    if (pl.op === "÷") { dst = spread(dst); src = spread(src); }   // every term is divided, so students see it all gets divided (John, 30 Dec)
    var both = {}; both[side] = src; both[o] = dst; both = normSt(both);
    var after = both;
    if (pl.op === "÷" && both[side].k === "add" && st[side].k === "add" && q.length > 1) {   // the term the piece came from: it cancels there
      var ti = q[0], te = both[side].a[ti].e, rc = G.cancelAt(te, []);
      if (rc) { after = {}; after[side] = G.setAt(both[side], [ti], rc.e); after[o] = both[o]; after = normSt(after); }
    }
    if (!q.length && !h && pl.op === "−") pl = Object.assign({}, pl, { cancel: true });   // a whole side carried across leaves 0 behind, as a term does
    if (pl.cancel) {   // the piece and its undoing step meet where it was, and cancel
      var r = pl.op === "neg" ? G.workAt(both[side], []) : G.cancelAt(both[side], []);
      if (r) { after = {}; after[side] = r.e; after[o] = both[o]; after = normSt(after); }
    }
    return { pl: pl, side: side, o: o, both: both, after: after, piece: h ? [node.id] : mine ? leaves(node) : [], why: SAY[pl.op](part ? G.txt(part, "top") : "") };
  }
  /* the v in v² (John, 30 Dec): v² is v × v, so dragging the v divides both sides by v and one v stays (v = 49 ÷ v); the ² is the square root move */
  function sqMove(st, side, q) {
    var o = side === "L" ? "R" : "L", sqp = q.slice(0, -1), sq = at(st[side], sqp), v = sq.e;
    for (var k = 0; k < sqp.length; k++) { var nk = at(st[side], sqp.slice(0, k)).k; if (!(nk === "mul" || (k === 0 && nk === "add"))) return null; }   // only a v² standing in a product, or in a term of a sum
    var pl = { op: "÷", part: v, cancel: false };
    var dst = spread(G.apply(st[o], "÷", clone(v, true)));
    var keepV = { k: v.k, v: v.v };   // the v that stays
    var parentAdd = sqp.length && st[side].k === "add";
    var src;
    if (parentAdd) {   // every term is divided; the one with v² loses one v
      src = spread(G.apply(st[side], "÷", clone(v)));
      var ti = sqp[0];
      src = G.setAt(src, [ti], G.setAt(at(st[side], [ti]), sqp.slice(1), keepV));
    } else src = G.setAt(st[side], sqp, keepV);
    var after = {}; after[side] = src; after[o] = dst; after = normSt(after);
    return { pl: pl, side: side, o: o, both: after, after: after, piece: [v.id], why: SAY["÷"](v.v) };
  }
  function spread(e) {   // (a + b) ÷ 4 written as a ÷ 4 + b ÷ 4
    if (e.k !== "div" || e.n.k !== "add") return e;
    return { k: "add", a: e.n.a.map(function (x, i) { return { s: x.s, e: DIV(x.e, i ? clone(e.d) : e.d) }; }) };
  }
  function leaves(e) {
    if (e.k === "s" || e.k === "n") return [e.id];
    var k = e.k === "mul" ? e.a : e.k === "add" ? e.a.map(function (x) { return x.e; }) : e.k === "div" ? [e.n, e.d] : [e.e];
    var out = e.k === "sq" || e.k === "rt" ? [e.id] : [];
    k.forEach(function (c) { out = out.concat(leaves(c)); });
    return out;
  }
  /* ---------- combining: every rule that applies anywhere ---------- */
  function kids(e, p) {
    return e.k === "mul" ? e.a.map(function (f, i) { return [f, p.concat(i)]; }) : e.k === "add" ? e.a.map(function (x, i) { return [x.e, p.concat(i)]; }) :
      e.k === "div" ? [[e.n, p.concat("n")], [e.d, p.concat("d")]] : e.k === "sq" || e.k === "rt" ? [[e.e, p.concat("e")]] : [];
  }
  function options(st) {
    var out = [];
    ["L", "R"].forEach(function (sd) {
      (function walk(e, p) {
        [G.cancelAt, G.workAt].forEach(function (f) {
          var r = f(e, p); if (!r) return;
          var ids = [];
          r.hit.forEach(function (hp) { if (hp && hp.h) ids.push(at(st[sd], hp.h).id); else ids = ids.concat(leaves(at(st[sd], hp))); });
          out.push({ side: sd, at: p, e: r.e, ids: ids, say: r.say, cancel: f === G.cancelAt });
        });
        kids(e, p).forEach(function (c) { walk(c[0], c[1]); });
      })(st[sd], []);
    });
    return out;
  }
  function doOption(st, op) { var n = { L: st.L, R: st.R }; n[op.side] = G.setAt(st[op.side], op.at, op.e); return normSt(n); }

  /* ---------- drawing ---------- */
  var NUM = function (v) { return v === 0.5 ? "½" : String(+(+v).toPrecision(10)).replace("-", "−"); };
  var LT = function (e) { return e.k === "s" ? e.v : NUM(e.v); };
  var ROOT = '<svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0.4 12.2 L2.6 10.9 L5.2 19.2 L9.4 0 L10 0"/></svg><i class="sr">√</i>';
  function tok(e) { return e.k === "s" || e.k === "n"; }
  function marks(id, o) { var c = ""; if (o.live) { if (o.src && o.src[id]) c += " src"; if (o.dst && o.dst[id]) c += " dst"; if (o.hide && o.hide[id]) c += " slot"; } return c; }
  function tile(id, text, o, q, h, side, extra) {
    return '<span class="t' + (o.live ? " can" : "") + (extra ? " " + extra : "") + marks(id, o) + '"' + (o.live ? ' tabindex="0" data-id="' + id + '" data-s="' + side + '" data-q="' + q.join(".") + '"' + (h ? ' data-h="1"' : "") : "") + ">" + text + "</span>";
  }
  function bit(cl, id, text, o) { return '<span class="' + cl + marks(id, o) + '"' + (o.live ? ' data-id="' + id + '"' : "") + ">" + text + "</span>"; }
  function br(e, inner, o) { return bit("o", "l" + e.id, "(", o) + inner + bit("o", "r" + e.id, ")", o); }
  function draw1(e, o, p, side) {
    switch (e.k) {
      case "s": case "n": return tile(e.id, LT(e), o, p, 0, side);
      case "mul": return e.a.map(function (f, i) {
        var x = draw1(f, o, p.concat(i), side);
        if (f.k === "add" || f.k === "mul" || (f.k === "n" && f.v < 0)) x = br(f, x, o);
        var tight = !o.open && i && e.a[i - 1].k === "n" && e.a[i - 1].v > 0 && f.k === "s";   // a number times a letter is written 4R (John, 30 Dec)
        if (tight) hasTight = true;
        if (tight) x = x.replace('class="t', 'class="t jn');
        return (i && !tight ? bit("o", "x" + f.id, "×", o) : "") + x;
      }).join("");
      case "div": return '<span class="fr"><span class="nu">' + draw1(e.n, o, p.concat("n"), side) + "</span>" + bit("fb", "b" + e.id, "", o) + '<span class="de">' + draw1(e.d, o, p.concat("d"), side) + "</span></span>";
      case "add": return e.a.map(function (x, i) {
        var q = p.concat(i), sg = i ? (x.s < 0 ? "− " : "+ ") : x.s < 0 ? "−" : "";
        if (tok(x.e)) return tile(x.e.id, sg + LT(x.e), o, q, 0, side);
        var inner = draw1(x.e, o, q, side);
        if (x.e.k === "add") inner = br(x.e, inner, o);
        return (sg ? bit("o", "g" + x.e.id, sg.trim(), o) : "") + inner;
      }).join("");
      case "sq": {
        var b = draw1(e.e, o, p.concat("e"), side);
        if (!tok(e.e)) b = br(e.e, b, o);
        return '<span class="pw">' + b + tile(e.id, "2", o, p, 1, side, "e") + "</span>";
      }
      case "rt": return '<span class="rt">' + tile(e.id, ROOT, o, p, 1, side, "rs") + '<span class="rad">' + bit("ol", "o" + e.id, "", o) + draw1(e.e, o, p.concat("e"), side) + "</span></span>";
    }
    return "";
  }
  var hasTight = false, shownTight = false;
  function line(s, o, extra) {
    extra = extra || {};
    return '<div class="eq' + (extra.cls ? " " + extra.cls : "") + '"><div class="L">' + draw1(s.L, o, [], "L") + '</div><div class="E">=</div><div class="R">' + draw1(s.R, o, [], "R") +
      (extra.ann ? '<span class="ann">' + extra.ann + " both sides</span>" : "") + "</div>" + (extra.why ? '<div class="why">' + extra.why + "</div>" : "") + "</div>";
  }
  function idsOf(s) { var m = {}; (line(s, { live: true }).match(/data-id="[^"]+"/g) || []).forEach(function (x) { m[x.slice(9, -1)] = 1; }); return m; }

  /* ---------- state ---------- */
  var st = { v: 6, e: 0, cur: null, hist: [] };   // hist: earlier states {L, R, next (what was done to it), ann}
  var stage = document.getElementById("stage"), work = document.getElementById("work"), msgEl = document.getElementById("msg");
  var MOVE = 340, MERGE = 300, busyTill = 0, chain = 0;
  function busy(ms) { busyTill = Math.max(busyTill, Date.now() + ms); }
  function stopChain() { clearTimeout(chain); chain = 0; busyTill = 0; }
  function say(t) { msgEl.textContent = t || ""; }

  function tight(c) {
    if (c.scrollWidth > c.clientWidth + 1) return true;
    var k = c.children; if (!k.length || c.classList.contains("E")) return false;
    var cr = c.getBoundingClientRect(), lo = 1e9, hi = -1e9;
    [].forEach.call(k, function (x) { var r = x.getBoundingClientRect(); lo = Math.min(lo, r.left); hi = Math.max(hi, r.right); });
    return hi - lo > cr.width - 22;
  }
  function fit() {
    [].slice.call(stage.querySelectorAll(".eq")).concat([].slice.call(work.querySelectorAll(".eq"))).forEach(function (q) {
      q.style.fontSize = "";
      var fs = parseFloat(getComputedStyle(q).fontSize), n = 0;
      while (n++ < 40 && fs > 14 && [].some.call(q.children, tight)) { fs -= 2; q.style.fontSize = fs + "px"; }
    });
  }
  function draw(state, o) {
    state = state || st.cur; o = o || { live: true };
    var h = "";
    if (st.v === 5) st.hist.forEach(function (s) { if (!s.joined) h += line(s, { live: false }, { cls: "old", ann: s.ann }); });
    stage.innerHTML = h + line(state, o);
    var w = "";
    if (st.v !== 5) st.hist.concat([st.cur]).forEach(function (s, j, all) { w += line(s, { live: false, open: o.open }, { why: j ? all[j - 1].next : "" }); });
    work.innerHTML = w;
    document.getElementById("undo").disabled = !st.hist.length;
    fit();
  }

  /* ---------- animation ---------- */
  function snap() {
    var m = {};
    stage.querySelectorAll("[data-id]").forEach(function (el) { if (!el.classList.contains("hid") && !el.classList.contains("slot")) m[el.dataset.id] = { r: el.getBoundingClientRect(), el: el }; });
    return m;
  }
  function ghost(el, r) {
    var g = el.cloneNode(true), cs = getComputedStyle(el), line = el.classList.contains("fb") || el.classList.contains("ol");
    g.classList.add("ghost"); g.classList.remove("can", "src", "dst");
    g.style.cssText = "left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px;height:" + r.height + "px;font-size:" + cs.fontSize + ";font-weight:" + cs.fontWeight + ";line-height:" + cs.lineHeight + ";color:" + cs.color + ";opacity:" + cs.opacity + ";background:" + (line ? cs.backgroundColor : "transparent") + ";box-sizing:border-box;display:flex;align-items:center;justify-content:center;border-color:transparent;box-shadow:none";
    document.body.appendChild(g);
    return g;
  }
  function avg(rs, k, w) { var s = 0; rs.forEach(function (r) { s += r[k] + r[w] / 2; }); return rs.length ? s / rs.length : 0; }
  /* go: redraw, then move every bit from where it was. opt.from = {id: rect}; opt.merge = {ids, into} pulls those bits together into the new one */
  function go(redraw, opt) {
    opt = opt || {};
    if (!drag) busy((opt.dur || MOVE) + (opt.merge ? 160 : 0));
    var before = snap(), from = opt.from || {};
    Object.keys(from).forEach(function (id) { before[id] = { r: from[id], el: before[id] ? before[id].el : null }; });
    var gs = {};
    Object.keys(before).forEach(function (id) { if (before[id].el) { var g = ghost(before[id].el, before[id].r); g.style.visibility = "hidden"; gs[id] = g; } });
    redraw();
    var after = snap(), merge = opt.merge, target = null;
    if (merge) {
      var tr = merge.into && after[merge.into] ? after[merge.into].r : null;
      if (!tr) { var rs = merge.ids.filter(function (id) { return before[id]; }).map(function (id) { return before[id].r; }); tr = { left: avg(rs, "left", "width"), top: avg(rs, "top", "height"), width: 0, height: 0 }; }
      target = { x: tr.left + tr.width / 2, y: tr.top + tr.height / 2 };
    }
    Object.keys(after).forEach(function (id) {
      var el = after[id].el, a = after[id].r;
      if (merge && id === merge.into) {
        el.animate([{ opacity: 0, transform: "scale(.5)" }, { opacity: 0, transform: "scale(.5)", offset: .45 }, { opacity: 1, transform: "scale(1.12)", offset: .8 }, { opacity: 1, transform: "none" }], { duration: MERGE + 160, easing: "ease-out" });
        return;
      }
      var b = before[id];
      if (b && !(merge && merge.ids.indexOf(id) >= 0)) {
        var dx = b.r.left - a.left, dy = b.r.top - a.top, sx = a.width ? b.r.width / a.width : 1, sy = a.height ? b.r.height / a.height : 1;
        if (Math.abs(dx) + Math.abs(dy) + Math.abs(sx - 1) + Math.abs(sy - 1) < 0.5) return;
        el.style.transformOrigin = "0 0";
        el.animate([{ transform: "translate(" + dx + "px," + dy + "px) scale(" + sx + "," + sy + ")" }, { transform: "none" }], { duration: opt.dur || MOVE, easing: "cubic-bezier(.25,.8,.25,1)" });
      } else if (!b) {
        el.animate([{ opacity: 0 }, { opacity: 0, offset: .35 }, { opacity: 1 }], { duration: (opt.dur || MOVE) + 60 });
      }
    });
    Object.keys(gs).forEach(function (id) {
      var g = gs[id], b = before[id], merging = merge && merge.ids.indexOf(id) >= 0;
      if (after[id] && !merging) { g.remove(); return; }
      g.style.visibility = "visible";
      var an;
      if (merging) {
        var dx = target.x - (b.r.left + b.r.width / 2), dy = target.y - (b.r.top + b.r.height / 2);
        an = g.animate([{ transform: "none", opacity: 1 }, { transform: "translate(" + dx + "px," + dy + "px) scale(.6)", opacity: .8, offset: .6 }, { transform: "translate(" + dx + "px," + dy + "px) scale(.3)", opacity: 0 }], { duration: MERGE, easing: "ease-in" });
      } else an = g.animate([{ opacity: g.style.opacity || 1 }, { opacity: 0 }], { duration: 140 });
      an.onfinish = function () { g.remove(); };
    });
  }

  /* ---------- doing things ---------- */
  function push(next, ann, joined) { st.hist.push({ L: st.cur.L, R: st.cur.R, next: next, ann: ann || "", joined: !!joined }); }
  function commitMove(m, rect, stamp, target) {
    var from = {}; if (target) from[target] = rect; else m.piece.forEach(function (id) { from[id] = rect; });
    push(m.why, ANN(m.pl));
    say("");
    if (stamp) {   // dropped on the =: both whole sides get the step; what is left over waits for the student
      var now = idsOf(m.both), was = idsOf(st.cur);
      Object.keys(now).forEach(function (id) { if (!was[id] && !from[id] && /^n/.test(id)) from[id] = rect; });
      st.cur = m.both;
      go(function () { draw(); }, { from: from });
      return;
    }
    st.cur = m.after;
    go(function () { draw(); }, { from: from });
    if (st.v === 0) {   // John's idea: it lands, then combines with the number there, in one movement
      var c = options(st.cur).filter(function (op) { return !op.cancel && op.side === m.o && op.ids.some(function (id) { return m.piece.indexOf(id) >= 0; }); })[0];
      if (c) { busy(MOVE + 60 + MERGE + 160); chain = setTimeout(function () { chain = 0; combine(c, null, true); }, MOVE + 40); }
    }
  }
  function combine(op, from, joined) {
    var was = idsOf(st.cur);
    push(op.say, "", joined);
    st.cur = doOption(st.cur, op);
    var now = idsOf(st.cur), fresh = Object.keys(now).filter(function (id) { return !was[id] && /^n/.test(id); });
    say("");
    go(function () { draw(); }, { from: from || {}, merge: { ids: op.ids, into: fresh.length === 1 ? fresh[0] : null } });
  }
  function undo() {
    if (!st.hist.length || drag) return;
    stopChain();
    var h = st.hist.pop();
    if (h.joined && st.hist.length) h = st.hist.pop();   // version 1 moved and combined in one go, so Undo takes back both
    st.cur = { L: h.L, R: h.R }; say("");
    go(function () { draw(); });
  }
  function reset() {
    stopChain(); dropDrag(); var q = EQS[st.e]; st.cur = normSt({ L: clone(q.L), R: clone(q.R) }); st.hist = []; say("");
    hasTight = false; draw();
    if (hasTight && !shownTight) {   // the first time 4R appears: it is shown as 4 × R, then the × closes up (John, 30 Dec)
      shownTight = true;
      draw(null, { live: true, open: true });
      busy(1500);
      chain = setTimeout(function () { chain = 0; go(function () { draw(); }, { dur: 520 }); say("4R means 4 × R."); }, 900);
    }
  }

  /* ---------- dragging ---------- */
  var drag = null;
  function eqEl() { return stage.querySelector(".eq:last-child .E"); }
  function eqX() { var e = eqEl().getBoundingClientRect(); return e.left + e.width / 2; }
  function onOther(x, from) { var c = eqX(); return from === "R" ? x < c : x > c; }
  function termRects(d) {   // where the other terms of its own side are when it is picked up (they stay the targets while things move)
    var i = d.info, sd = st.cur[i.side], out = [];
    if (sd.k !== "add" || i.q.length < 2 || i.h) return out;   // a factor inside a term: 4 in 4 × R + 6
    var own = String(i.q[0]);
    stage.querySelectorAll('.eq:last-child [data-s="' + i.side + '"][data-q]').forEach(function (el) {
      if (el.dataset.q.split(".")[0] !== own) out.push(el.getBoundingClientRect());
    });
    return out;
  }
  function overTerm(d, x, y) {   // the 4 in 4 × R + 6 dropped on the + 6 does the same as dropping it on the other side
    return (d.terms || []).some(function (r) { return x > r.left - 14 && x < r.right + 14 && y > r.top - 30 && y < r.bottom + 30; });
  }
  function there(d, x, y) { return onOther(x, d.info.side) || overTerm(d, x, y); }
  function overEquals(x, y) { var e = eqEl().getBoundingClientRect(); return x > e.left - 24 && x < e.right + 24 && y > e.top - 60 && y < e.bottom + 60; }
  function tileInfo(el) { return { side: el.dataset.s, q: el.dataset.q ? el.dataset.q.split(".").map(function (x) { return /^\d+$/.test(x) ? +x : x; }) : [], h: !!el.dataset.h }; }
  function ghostSets(m) {   // what fades out on the side it leaves, and what arrives
    var b = idsOf(m.both), a = idsOf(m.after), was = idsOf(st.cur), src = {}, dst = {};
    Object.keys(b).forEach(function (id) { if (!a[id]) src[id] = 1; else if (!was[id] || m.piece.indexOf(id) >= 0) dst[id] = 1; });
    return { src: src, dst: dst };
  }
  function half(m, across) { return across ? m.after : st.cur; }   // held over its own side: the equation as it was; over the other side: as it will be
  function hideOf(m) { var h = {}; m.piece.forEach(function (id) { h[id] = 1; h["o" + id] = 1; }); return h; }
  function aim(x, y) {   // the copy of the piece nearest the pointer is the one shown as an outline: it lands there (26/4 or 6/4)
    var m = drag.m, t0 = m.piece.length === 1 && stage.querySelector('.eq:last-child [data-id="' + m.piece[0] + '"]');
    if (!t0 || !drag.across) { drag.target = null; return; }
    var was = drag.was || (drag.was = idsOf(st.cur)), txt = t0.textContent, best = null, bd = 1e9;
    stage.querySelectorAll(".eq:last-child .t[data-id]").forEach(function (el) {
      var id = el.dataset.id; if (el.textContent !== txt || (was[id] && id !== m.piece[0])) return;
      var r = el.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y);
      if (d < bd) { bd = d; best = el; }
    });
    if (!best) return;
    stage.querySelectorAll(".eq:last-child .t.slot").forEach(function (el) { el.classList.remove("slot"); });
    best.classList.add("slot"); drag.target = best.dataset.id;
  }

  stage.addEventListener("pointerdown", function (ev) {
    var el = ev.target.closest(".eq:last-child .t[data-id]");
    if (!el || drag || Date.now() < busyTill) return;
    ev.preventDefault();
    drag = { el: el, id: el.dataset.id, info: tileInfo(el), x0: ev.clientX, y0: ev.clientY, r0: el.getBoundingClientRect(), on: false, across: false, pid: ev.pointerId };
    drag.terms = termRects(drag);
    try { stage.setPointerCapture(ev.pointerId); } catch (e) {}
  });
  stage.addEventListener("pointermove", function (ev) {
    if (!drag || ev.pointerId !== drag.pid) return;
    var dx = ev.clientX - drag.x0, dy = ev.clientY - drag.y0;
    if (!drag.on) { if (Math.abs(dx) + Math.abs(dy) < 7) return; startDrag(); }
    drag.fly.style.left = (drag.r0.left + dx) + "px";
    drag.fly.style.top = (drag.r0.top + dy) + "px";
    var m = drag.m; if (!m) return;
    if (st.v === 2) { var c = eqX(), p = (ev.clientX - drag.x0) / (c - drag.x0); stage.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(3)); }
    if (live4()) {
      var across = there(drag, ev.clientX, ev.clientY);
      if (across !== drag.across) {
        drag.across = across;
        go(function () { draw(half(m, across), { live: true, hide: hideOf(m) }); }, { dur: 220 });
        var t = m.piece[0] && stage.querySelector('.eq:last-child [data-id="' + m.piece[0] + '"]');
        if (t) { var tr = t.getBoundingClientRect(); drag.fly.innerHTML = t.innerHTML; drag.fly.style.fontSize = getComputedStyle(t).fontSize; drag.fly.style.minWidth = tr.width + "px"; drag.fly.style.height = tr.height + "px"; }
      }
      aim(ev.clientX, ev.clientY);
    }
  });
  function startDrag() {
    drag.on = true;
    var el = drag.el, cs = getComputedStyle(el), r = drag.r0, f = document.createElement("div");
    f.className = "fly" + (el.classList.contains("rs") ? " rs" : el.classList.contains("e") ? " e" : ""); f.innerHTML = el.innerHTML; drag.label = el.innerHTML; drag.fs0 = cs.fontSize;
    f.style.cssText = "left:" + r.left + "px;top:" + r.top + "px;min-width:" + r.width + "px;height:" + r.height + "px;font-size:" + cs.fontSize + ";font-weight:" + cs.fontWeight + ";padding:0 " + cs.paddingRight;
    document.body.appendChild(f);
    drag.fly = f;
    var i = drag.info, m = planMove(st.cur, i.side, i.q, i.h);
    drag.m = m.no ? null : m; drag.no = m.no;
    if (drag.m && st.v === 2) { stage.style.setProperty("--p", 0); var g = ghostSets(m); draw(m.both, { live: true, src: g.src, dst: g.dst }); }
    else if (drag.m && live4()) draw(half(m, false), { live: true, hide: hideOf(m) });
    else el.classList.add("hid");
  }
  function flyBack(d, done) {
    var f = d.fly, r = d.r0, fr = f.getBoundingClientRect();
    var a = f.animate([{ transform: "none" }, { transform: "translate(" + (r.left - fr.left) + "px," + (r.top - fr.top) + "px)" }], { duration: 200, easing: "ease-out" });
    a.onfinish = function () { f.remove(); done(); };
  }
  function partnerAt(d, x, y) {   // something it can combine with, under the point where it was let go
    var best = null;
    options(st.cur).filter(function (op) { return op.ids.indexOf(d.id) >= 0; }).forEach(function (op) {
      op.ids.forEach(function (id) {
        if (id === d.id || best) return;
        var e = stage.querySelector('.eq:last-child [data-id="' + id + '"]'); if (!e) return;
        var r = e.getBoundingClientRect();
        if (x > r.left - 24 && x < r.right + 24 && y > r.top - 24 && y < r.bottom + 24) best = op;
      });
    });
    return best;
  }
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", function () { if (drag) { var d = drag; drag = null; stage.style.setProperty("--p", 0); if (d.fly) flyBack(d, function () { draw(); }); } });
  function end(ev) {
    if (!drag || ev.pointerId !== drag.pid) return;
    var d = drag; drag = null;
    if (!d.on) {   // a tap combines it with something if it can be; it never moves it (John, 30 Dec: "it's better when we actually do drag it")
      var op = options(st.cur).filter(function (o) { return o.ids.indexOf(d.id) >= 0; })[0];
      if (op) combine(op);
      return;
    }
    var fr = d.fly.getBoundingClientRect(), cx = fr.left + fr.width / 2, cy = fr.top + fr.height / 2;
    var other = d.m && (live4() ? d.across : (st.v === 4 && overEquals(ev.clientX, ev.clientY)) || there(d, ev.clientX, ev.clientY));
    if (other) {
      d.fly.remove();
      if (st.v === 2) stage.style.setProperty("--p", 1);
      commitMove(d.m, fr, st.v === 4, live4() ? d.target : null);
      stage.style.setProperty("--p", 0);
      return;
    }
    if (d.no && onOther(ev.clientX, d.info.side)) say(d.no);
    var pt = st.v === 2 || (live4() && d.across) ? null : partnerAt(d, cx, cy);
    if (pt) { d.fly.remove(); var from = {}; from[d.id] = fr; combine(pt, from); return; }
    flyBack(d, function () { stage.style.setProperty("--p", 0); if (live4() && d.m) go(function () { draw(); }, { dur: 220 }); else draw(); });
  }
  function dropDrag() { if (drag) { if (drag.fly) drag.fly.remove(); drag = null; } stage.style.setProperty("--p", 0); }

  /* ---------- controls ---------- */
  function bar() {
    document.getElementById("vers").innerHTML = ORDER.map(function (k) { return '<button data-v="' + k + '" class="' + (k === st.v ? "on" : "") + '">' + VERS[k] + "</button>"; }).join("");
    document.getElementById("eqs").innerHTML = EQS.map(function (q, k) { return '<button data-e="' + k + '" class="' + (k === st.e ? "on" : "") + '">' + q.name + "</button>"; }).join("");
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("button"); if (!b) return;
    if (b.dataset.v) { st.v = +b.dataset.v; bar(); reset(); }
    else if (b.dataset.e) { st.e = +b.dataset.e; bar(); reset(); }
    else if (b.id === "undo") undo();
    else if (b.id === "reset") reset();
    else return;
    try { history.replaceState(null, "", "#v" + (st.v + 1) + "e" + (st.e + 1)); } catch (e) {}
  });
  document.addEventListener("keydown", function (ev) {
    var f = document.activeElement;
    if ((ev.key === "Enter" || ev.key === " ") && f && f.matches && f.matches(".eq:last-child .t[data-id]") && !drag && Date.now() >= busyTill) {   // keyboard: Enter carries the piece across (a click or tap can't)
      ev.preventDefault();
      var i = tileInfo(f), m = planMove(st.cur, i.side, i.q, i.h), id = f.dataset.id;
      if (m.no) { say(m.no); return; }
      commitMove(m, f.getBoundingClientRect(), st.v === 4);
      var nf = stage.querySelector('.eq:last-child [data-id="' + (m.piece[0] || id) + '"]'); if (nf) nf.focus();
      return;
    }
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "z") { ev.preventDefault(); undo(); }
    if (ev.key === "Escape" && drag && drag.on) { var d = drag; drag = null; stage.style.setProperty("--p", 0); flyBack(d, function () { draw(); }); }
  });
  function fromHash() {
    var m = /v(\d)e(\d)/.exec(location.hash);
    if (m) { st.v = Math.max(0, Math.min(6, m[1] - 1)); st.e = Math.max(0, Math.min(4, m[2] - 1)); }
    bar(); reset();
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();
  window.TRY = { st: st, EQS: EQS, options: options, planMove: planMove, txt: function (s) { return G.txt(s.L, "top") + " = " + G.txt(s.R, "top"); } };
})();
