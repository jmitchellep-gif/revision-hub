/* Rearranging, hands-on (John, 30 Dec: "Overall, I think this is a really nice approach. Actually, I really like this.").
   The way of moving he chose on the try-out page (rearrange-try.html, the button "Changes as you drag, working below"):
   any number, letter or little ² can be picked up, in any order, wrong moves too ("the chance to get things wrong");
   while it is held over the other side, the equation shows what would be true if it were let go there; held over its own side,
   the equation as it was. Dropping the 4 of 4R + 6 on the + 6 does the same as dropping it on the other side. A tap only puts two
   numbers together; it never moves a piece. Enter or Space moves a focused piece for keyboard users. Every step is written underneath.
   4R means 4 × R: it is shown once, opened up, at the start, and then written 4R everywhere. The move rules are the lesson's own (rearrange.js). */
(function () {
  "use strict";
  var G = window.COSMOS_REARRANGE.engine;
  var RQ = window.COSMOS_REARRANGE;
  var S = G.S, N = G.N, MUL = G.MUL, DIV = G.DIV, ADD = G.ADD, SQ = G.SQ;

  var EQS = [   // Explore
    { name: "12 = 4R", L: N(12), R: MUL(N(4), S("R")), unk: "R", ans: 3 },
    { name: "R ÷ 4 = 2", L: DIV(S("R"), N(4)), R: N(2), unk: "R", ans: 8 },
    { name: "20 = u + 8", L: N(20), R: ADD(S("u"), N(8)), unk: "u", ans: 12 },
    { name: "v² = 49", L: SQ(S("v")), R: N(49), unk: "v", ans: 7 },
    { name: "26 = 4R + 6", L: N(26), R: ADD(MUL(N(4), S("R")), N(6)), unk: "R", ans: 5 }
  ];
  EQS.forEach(function (q, k) { q.id = "rx" + k; q.val = {}; G.EQS.push(q); });   // the lesson's rules judge a move on the true values (no square root of a side below zero)
  function live4() { return true; }   // the equation is always what is true for where the piece is held (John, 30 Dec)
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
    RQ.eq = CURID;
    var sqm = !h && q.length && q[q.length - 1] === "e" && at(st[side], q.slice(0, -1)).k === "sq" && tok(at(st[side], q)) && sqMove(st, side, q);
    if (sqm) return sqm;
    var n = G.next(st, side, q, h), pl = n.pl;
    if (pl.no) return { no: pl.no };
    if ((pl.op === "÷" || pl.op === "×") && pl.part && pl.part.k === "n" && pl.part.v === 1) return { no: pl.op === "÷" ? "Dividing by 1 changes nothing." : "Multiplying by 1 changes nothing." };
    var o = side === "L" ? "R" : "L", node = at(st[side], q), part = pl.part;
    var mine = !h && part === node;   // the piece itself travels; otherwise (½, −1, √, ²) a new piece arrives
    var dst = G.apply(st[o], pl.op, mine ? clone(part, true) : part ? clone(part) : null);
    if (pl.op === "×" && dst.k === "mul" && part && part.k === "n") dst = Object.assign({}, dst, { a: dst.a.filter(function (f) { return f.k === "n"; }).concat(dst.a.filter(function (f) { return f.k !== "n"; })) });   // numbers go first: dragging the 4 back gives 4R again (John, 30 Dec)
    if (pl.op === "×" && mine && part.k === "s" && st[o].k === "s" && st[o].v === part.v) dst = { k: "sq", e: st[o], id: part.id };   // v × v lands as v²: the moved v becomes the ²
    if (h) dst = Object.assign({}, dst, { id: node.id });   // the ² is the √ that lands over the other side
    var src0 = mine || h ? strip(st[side], q, !!h) : st[side];
    var src = G.apply(src0, pl.op, part ? clone(part) : null);
    if (pl.op === "÷") { src = spread(src); }   // the side it left: every term is divided (John, 30 Dec); the side it lands on stays one fraction, (26 − 6)/4 (John, 31 Dec)
    var both = {}; both[side] = src; both[o] = dst; both = normSt(both);
    var after = both;
    if (pl.op === "÷" && both[side].k === "add" && st[side].k === "add" && q.length > 1) {   // the term the piece came from: it cancels there
      var ti = q[0], te = both[side].a[ti].e, rc = G.cancelAt(te, []);
      if (rc) { after = {}; after[side] = G.setAt(both[side], [ti], rc.e); after[o] = both[o]; after = normSt(after); }
    }
    if (pl.op === "×" && !pl.cancel && q.length >= 2 && q[q.length - 1] === "d" && both[side].k === "mul") {   // the 2 of ½ × R carried back: it cancels with the ½ there
      var rc2 = G.cancelAt(both[side], []);
      if (rc2) { var e2 = rc2.e, w1 = G.workAt(e2, []); if (w1 && /× 1 changes/.test(w1.say)) e2 = w1.e; after = {}; after[side] = e2; after[o] = both[o]; after = normSt(after); }
    }
    if (!q.length && !h && pl.op === "−") pl = Object.assign({}, pl, { cancel: true });   // a whole side carried across leaves 0 behind, as a term does
    if (pl.cancel) {   // the piece and its undoing step meet where it was, and cancel
      var r = pl.op === "neg" ? G.workAt(both[side], []) : G.cancelAt(both[side], []);
      if (r) { after = {}; after[side] = r.e; after[o] = both[o]; after = normSt(after); }
    }
    if (long(after) || long(both)) return { no: "That would make the equation too long to show." };
    var m = { pl: pl, side: side, o: o, both: both, after: after, piece: h ? [node.id] : mine ? leaves(node) : [], why: SAY[pl.op](part ? G.txt(part, "top") : "") };
    m.alt = beside(m);
    return m;
  }
  /* dropped beside the other side instead of under it, the 2 gives ½ × R rather than R/2 (John, 31 Dec); both are right */
  function beside(m) {
    var o = m.o, dv = m.both[o];
    if (m.pl.op !== "÷" || !dv || dv.k !== "div") return null;
    var d2 = { k: "mul", a: [{ k: "div", n: { k: "n", v: 1 }, d: dv.d }].concat(dv.n.k === "mul" ? dv.n.a : [dv.n]) };
    var b2 = {}; b2[m.side] = m.both[m.side]; b2[o] = d2; b2 = normSt(b2);
    var a2 = {}; a2[m.side] = m.after[m.side]; a2[o] = b2[o]; a2 = normSt(a2);
    if (long(a2) || long(b2)) return null;
    return Object.assign({}, m, { both: b2, after: a2, alt: null });
  }
  /* the v in v² (John, 30 Dec): v² is v × v, so dragging the v divides both sides by v and one v stays (v = 49 ÷ v); the ² is the square root move */
  function sqMove(st, side, q) {
    var o = side === "L" ? "R" : "L", sqp = q.slice(0, -1), sq = at(st[side], sqp), v = sq.e;
    for (var k = 0; k < sqp.length; k++) { var nk = at(st[side], sqp.slice(0, k)).k; if (!(nk === "mul" || (k === 0 && nk === "add"))) return null; }   // only a v² standing in a product, or in a term of a sum
    if (v.k === "n" && v.v === 0) return { no: "That is worth zero, and you can’t divide by zero." };   // the 0 of 0²
    var pl = { op: "÷", part: v, cancel: false };
    var dst = G.apply(st[o], "÷", clone(v, true));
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
  /* about how many characters wide a side is drawn (a fraction is as wide as its wider part); past ROOM it can't be read on the board */
  function wide(e) {
    switch (e.k) {
      case "s": return e.v.length;
      case "n": return NUM(e.v).length;
      case "mul": return e.a.reduce(function (t, f, i) { var tight = i && e.a[i - 1].k === "n" && e.a[i - 1].v > 0 && f.k === "s"; return t + wide(f) + (f.k === "add" || f.k === "mul" ? 2 : 0) + (i && !tight ? 1.5 : 0); }, 0);
      case "div": return Math.max(wide(e.n), wide(e.d)) + 0.6;
      case "add": return e.a.reduce(function (t, x, i) { return t + wide(x.e) + (x.e.k === "add" ? 2 : 0) + (i || x.s < 0 ? 1.5 : 0); }, 0);
      case "sq": return wide(e.e) + (tok(e.e) ? 0.6 : 2.6);
      case "rt": return wide(e.e) + 1.6;
    }
    return 0;
  }
  function phone() { return innerWidth <= 760; }
  function deep(e) { return e.k === "div" ? 1 + Math.max(deep(e.n), deep(e.d)) : e.k === "s" || e.k === "n" ? 0 : e.k === "mul" ? Math.max.apply(null, e.a.map(deep)) : e.k === "add" ? Math.max.apply(null, e.a.map(function (x) { return deep(x.e); })) : deep(e.e); }
  function long(s) {   // too deep, or wider than the board can draw at a readable size (judged on the board's real width)
    if (Math.max(deep(s.L), deep(s.R)) > 3) return true;
    var bw = stage ? stage.clientWidth : 900, shared = phone() || matchMedia("(min-width:761px) and (max-height:1000px)").matches;
    return shared ? wide(s.L) + wide(s.R) > Math.max(22, bw / 20) : Math.max(wide(s.L), wide(s.R)) > 20;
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
          var grab = /changes nothing|is just/.test(r.say) ? ids.concat(leaves(at(st[sd], p)).filter(function (id) { return ids.indexOf(id) < 0; })) : ids;   // 0 + 4, R × 1, R ÷ 1: either piece can be dragged onto the other (John, 31 Dec)
          out.push({ side: sd, at: p, e: r.e, ids: ids, grab: grab, say: r.say, cancel: f === G.cancelAt });
        });
        if (e.k === "mul") e.a.forEach(function (f, i) {   // ½ × R written as R/2 (Simplify, or putting the 1 and the R together)
          if (f.k !== "div" || f.n.k !== "n" || f.n.v !== 1 || out.some(function (op) { return op.side === sd && op.at.join() === p.join(); })) return;
          var rest = e.a.filter(function (_, j) { return j !== i; }), top = rest.length === 1 ? rest[0] : { k: "mul", a: rest }, ne = { k: "div", n: top, d: f.d };
          out.push({ side: sd, at: p, e: ne, ids: [f.n.id], grab: leaves(e), say: G.txt(e, "top") + " = " + G.txt(ne, "top"), cancel: false });
        });
        kids(e, p).forEach(function (c) { walk(c[0], c[1]); });
      })(st[sd], []);
    });
    return out;
  }
  function optFor(id) {   // what a piece can be put together with: its own sums first, then a 0 or 1 next to it
    var all = options(st.cur);
    return all.filter(function (o) { return o.ids.indexOf(id) >= 0; }).concat(all.filter(function (o) { return o.ids.indexOf(id) < 0 && o.grab.indexOf(id) >= 0; }));
  }
  function doOption(st, op) { var n = { L: st.L, R: st.R }; n[op.side] = G.setAt(st[op.side], op.at, op.e); return normSt(n); }

  /* ---------- drawing ---------- */
  var NUM = function (v) { return v === 0.5 ? "½" : String(+(+v).toPrecision(10)).replace("-", "−"); };
  var LT = function (e) { return e.k === "s" ? e.v : NUM(e.v); };
  var ROOT = '<svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0.4 12.2 L2.6 10.9 L5.2 19.2 L9.4 0 L10 0"/></svg><i class="sr">√</i>';
  function tok(e) { return e.k === "s" || e.k === "n"; }
  function marks(id, o) { var c = ""; if (o.live) { if (o.src && o.src[id]) c += " src"; if (o.dst && o.dst[id]) c += " dst"; if (o.hide && o.hide[id]) c += " rq2slot"; } return c; }
  function tile(id, text, o, q, h, side, extra) {
    return '<span class="t' + (o.live ? " can" : "") + (extra ? " " + extra : "") + marks(id, o) + '"' + (o.live ? ' tabindex="0" data-id="' + id + '" data-s="' + side + '" data-q="' + q.join(".") + '"' + (h ? ' data-h="1"' : "") : "") + ">" + text + "</span>";
  }
  function bit(cl, id, text, o) { return '<span class="' + cl + marks(id, o) + '"' + (o.live ? ' data-id="' + id + '"' : "") + ">" + text + "</span>"; }
  function br(e, inner, o) { return bit("o ob", "l" + e.id, "(", o) + inner + bit("o cb", "r" + e.id, ")", o); }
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
      case "div": return '<span class="fr"><span class="nu">' + draw1(e.n, o, p.concat("n"), side) + "</span>" + bit("fbar", "b" + e.id, "", o) + '<span class="de">' + draw1(e.d, o, p.concat("d"), side) + "</span></span>";
      case "add": return e.a.map(function (x, i) {
        var q = p.concat(i), sg = i ? (x.s < 0 ? "− " : "+ ") : x.s < 0 ? "−" : "";
        if (tok(x.e)) return tile(x.e.id, sg + LT(x.e), o, q, 0, side);
        var inner = draw1(x.e, o, q, side);
        if (x.e.k === "add" || (o.sheet && x.e.k === "mul")) inner = br(x.e, inner, o);   // the equation sheet brackets a product in a sum: v² = u² + (2 × a × s)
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
    return '<div class="eq' + (extra.cls ? " " + extra.cls : "") + '"><div class="L">' + draw1(s.L, o, [], "L") + '</div><div class="E"' + (o.live ? ' data-id="eqs"' : "") + '>=</div><div class="R">' + draw1(s.R, o, [], "R") +
      (extra.ann ? '<span class="ann">' + extra.ann + " both sides</span>" : "") + "</div>" + (extra.why ? '<div class="rwhy">' + extra.why + "</div>" : "") + "</div>";
  }
  function idsOf(s) { var m = {}; (line(s, { live: true }).match(/data-id="[^"]+"/g) || []).forEach(function (x) { m[x.slice(9, -1)] = 1; }); return m; }

  /* ---------- state ---------- */
  var st = { v: 6, cur: null, hist: [], redo: [], moves: 0 };   // hist: earlier states {L, R, next (what was done to it), ann}
  var stage = null, work = null, msgEl = null, CURID = null;
  var MOVE = 340, MERGE = 300, busyTill = 0, chain = 0;
  function busy(ms) { busyTill = Math.max(busyTill, Date.now() + ms); }
  function stopChain() { clearTimeout(chain); chain = 0; busyTill = 0; }
  var SAID = "";
  function say(t) { SAID = t || ""; showMsg(); }

  function tight(c) {
    var ph = c.closest(".rq2stage") && (phone() || c.parentNode.style.gridTemplateColumns === "auto auto auto");   // sides sized to what they hold are measured exactly; on phones the bigger touch areas round the pieces stick out on purpose
    if (!(ph && phone()) && c.scrollWidth > c.clientWidth + 1) return true;
    var k = c.children; if (!k.length || c.classList.contains("E")) return false;
    var cr = c.getBoundingClientRect(), lo = 1e9, hi = -1e9;
    [].forEach.call(k, function (x) { var r = x.getBoundingClientRect(); lo = Math.min(lo, r.left); hi = Math.max(hi, r.right); });
    if (ph) { var cs = getComputedStyle(c); return hi - lo > cr.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) + 1.5 || lo < cr.left - 1.5 || hi > cr.right + 1.5; }
    return hi - lo > cr.width - 22;
  }
  function tall(q) {   // how tall the drawn pieces are, top of the highest to bottom of the lowest
    var lo = 1e9, hi = -1e9;
    [].forEach.call(q.querySelectorAll(".t,.fbar,.o"), function (x) { var r = x.getBoundingClientRect(); if (r.height) { lo = Math.min(lo, r.top); hi = Math.max(hi, r.bottom); } });
    return hi > lo ? hi - lo : 0;
  }
  function side() { return root && getComputedStyle(root).display === "grid"; }   // short laptop screens: the working is a column beside the board
  function fit() {
    if (root) root.style.gridTemplateColumns = "";
    fitWork();
    if (side() && work.scrollWidth > work.clientWidth + 1) {   // a long line: the working column takes what it needs (up to half the box) rather than cut it off or go tiny
      var cs = getComputedStyle(work), need = work.scrollWidth + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 2;
      root.style.gridTemplateColumns = "minmax(0,1fr) " + Math.min(need, root.clientWidth * 0.45) + "px";
      fitWork();
    }
    var room = stage.clientHeight - parseFloat(getComputedStyle(stage).paddingTop) - parseFloat(getComputedStyle(stage).paddingBottom);
    [].forEach.call(stage.querySelectorAll(".eq"), function (q) {
      fitW(q); fitH(q, room);
      if (q.style.gridTemplateColumns !== "auto auto auto" && parseFloat(getComputedStyle(q).fontSize) < (drag && drag.on ? (phone() ? 26 : 26) : (phone() ? 30 : 32))) { q.style.gridTemplateColumns = "auto auto auto"; fitW(q); fitH(q, room); }   // the = stays in the middle (and still while a piece is held) unless that would make the pieces too small; then each side takes the room it needs
    });
  }
  function fitWork() {   // the whole working shrinks together, so its = signs stay in one column
    work.style.fontSize = "";
    var fs = parseFloat(getComputedStyle(work).fontSize), n = 0;
    while (n++ < 20 && fs > 16 && work.scrollWidth > work.clientWidth + 1) { fs -= 1; work.style.fontSize = fs + "px"; }
  }
  function rowBox(q) { var lo = 1e9, hi = -1e9; [].forEach.call(q.children, function (c) { var r = c.getBoundingClientRect(); if (r.height) { lo = Math.min(lo, r.top); hi = Math.max(hi, r.bottom); } }); return hi > lo ? hi - lo : 0; }
  function MINF(q) { return stage.contains(q) ? (phone() ? 20 : 16) : 16; }
  function fitW(q) {
    q.style.fontSize = "";
    var fs = parseFloat(getComputedStyle(q).fontSize), n = 0;
    while (n++ < 40 && fs > MINF(q) && (q.scrollWidth > q.clientWidth + 1 || [].some.call(q.children, tight))) { fs -= 2; q.style.fontSize = fs + "px"; }
    if (stage.contains(q)) BIG = q.scrollWidth > q.clientWidth + 1 || [].some.call(q.children, tight);   // still doesn't fit at the smallest readable size
  }
  var BIG = false;
  function fitH(q, room) {   // a fraction inside a fraction is tall: it shrinks to fit the board's height too
    var fs = parseFloat(getComputedStyle(q).fontSize), n = 0;
    while (n++ < 40 && fs > MINF(q) && tall(q) > room - 6) { fs -= 2; q.style.fontSize = fs + "px"; }
  }

  function draw(state, o) {
    state = state || st.cur; o = o || { live: true };
    var h = "";
    if (st.v === 5) st.hist.forEach(function (s) { if (!s.joined) h += line(s, { live: false }, { cls: "old", ann: s.ann }); });
    stage.innerHTML = h + line(state, o);
    { var q0 = stage.querySelector(".eq"); q0.style.gridTemplateColumns = drag && drag.on && drag.auto ? "auto auto auto" : "minmax(0,1fr) auto minmax(0,1fr)"; q0.style.justifyContent = "center"; }
    stage.classList.toggle("solved", solved());
    var w = "";
    var forms = pre();
    forms.forEach(function (s) { w += line(s, { live: false, open: true, sheet: true }, { cls: "form" }); });   // the formula as the equation sheet writes it
    st.hist.concat([st.cur]).forEach(function (s, j, all) { var asSheet = forms.length && !j;   // the numbers go in as the sheet writes it: 13² = 5² + (2 × 4 × s), as in the Star check
      w += line(s, { live: false, open: o.open || asSheet, sheet: asSheet }, { why: j ? all[j - 1].next : "", cls: j === all.length - 1 ? "now" : "" }); });
    w += answerLine();
    work.innerHTML = w;
    fit();
    afterDraw();
  }

  /* ---------- animation ---------- */
  function snap() {
    var m = {};
    stage.querySelectorAll("[data-id]").forEach(function (el) { if (!el.classList.contains("hid") && !el.classList.contains("rq2slot")) m[el.dataset.id] = { r: el.getBoundingClientRect(), el: el }; });
    return m;
  }
  function ghost(el, r) {
    var g = el.cloneNode(true), cs = getComputedStyle(el), line = el.classList.contains("fbar") || el.classList.contains("ol");
    g.classList.add("rq2ghost"); g.classList.remove("can", "src", "dst");
    g.style.cssText = "left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px;height:" + r.height + "px;font-size:" + cs.fontSize + ";font-weight:" + cs.fontWeight + ";line-height:" + cs.lineHeight + ";color:" + cs.color + ";opacity:" + cs.opacity + ";background:" + (line ? cs.backgroundColor : "transparent") + ";box-sizing:border-box;display:flex;align-items:center;justify-content:center;border-color:transparent;box-shadow:none";
    layer().appendChild(g);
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
  function push(next, ann, joined) { st.redo = []; st.prev = null; st.hist.push({ L: st.cur.L, R: st.cur.R, next: next, ann: ann || "", joined: !!joined }); }
  function commitMove(m, rect, stamp, target) {
    var from = {}; if (target) from[target] = rect; else m.piece.forEach(function (id) { from[id] = rect; });
    var redoKeep = st.redo;
    push(m.why, ANN(m.pl));
    st.moves++;
    say("");
    if (stamp) {   // dropped on the =: both whole sides get the step; what is left over waits for the student
      var now = idsOf(m.both), was = idsOf(st.cur);
      Object.keys(now).forEach(function (id) { if (!was[id] && !from[id] && /^n/.test(id)) from[id] = rect; });
      st.cur = m.both;
      go(function () { draw(); }, { from: from });
      return;
    }
    var before = st.cur, redo0 = redoKeep;
    st.cur = m.after;
    go(function () { draw(); }, { from: from });
    if (BIG) {   // it can't be drawn big enough to read here after all: it goes back as it was
      st.hist.pop(); st.moves--; st.cur = before; st.redo = redo0;
      go(function () { draw(); }, { dur: 220 });
      say("That would make the equation too long to show.");
      return;
    }
    checked();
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
    checked();
  }
  function simplify() {   // one piece tidied per press: cancelling first, then zeros, ones and numbers; never a rearranging move (John, 31 Dec)
    if (drag || Date.now() < busyTill || solved()) return;
    closeIntro(true); stopChain();
    var ops = options(st.cur), op = ops.filter(function (o) { return o.cancel; })[0] || ops[0];
    if (op) combine(op);
  }
  function undo() {
    if (drag) return;
    if (!st.hist.length) { if (st.prev) { var pv = st.prev; st.prev = null; st.cur = pv.cur; st.hist = pv.hist; st.redo = pv.redo; st.moves = pv.moves; say(""); go(function () { draw(); }); } return; }   // Start again can be undone
    stopChain();
    var h = st.hist.pop();
    st.redo.push({ L: st.cur.L, R: st.cur.R, next: h.next, ann: h.ann, mv: !!h.ann });
    if (h.ann) st.moves--;
    st.cur = { L: h.L, R: h.R }; say("");
    go(function () { draw(); });
  }
  function redo() {
    if (!st.redo.length || drag) return;
    stopChain();
    var r = st.redo.pop();
    st.hist.push({ L: st.cur.L, R: st.cur.R, next: r.next, ann: r.ann });
    if (r.mv) st.moves++;
    st.cur = { L: r.L, R: r.R }; say("");
    go(function () { draw(); });
    checked();
  }
  function begin(item, keepPrev) {   // a fresh board for an equation (Explore) or a question (Practise)
    stopChain(); dropDrag();
    st.prev = keepPrev && st.cur && st.hist.length ? { cur: st.cur, hist: st.hist, redo: st.redo, moves: st.moves } : null;
    st.cur = normSt({ L: clone(item.L), R: clone(item.R) }); st.hist = []; st.redo = []; st.moves = 0; say("");
    hasTight = false; draw();
    if (hasTight && !shownTight) {   // the first time 4R appears: it is shown as 4 × R, then the × closes up (John, 30 Dec)
      shownTight = true;
      draw(null, { live: true, open: true }); say("4R means 4 × R.");
      chain = setTimeout(closeIntro, 4000);   // it closes up by itself, or as soon as a piece is touched
    }
  }

  function closeIntro(now) {
    if (!chain) return; clearTimeout(chain); chain = 0;
    if (!stage || !document.body.contains(stage)) return;
    if (now) draw(); else go(function () { draw(); }, { dur: 520 });
  }
  /* ---------- dragging ---------- */
  var drag = null, ON = {};
  function eqEl() { return stage.querySelector(".eq:last-child .E"); }
  function eqX() { var e = eqEl().getBoundingClientRect(); return e.left + e.width / 2; }
  function onOther(x, from) { var c = drag && drag.cx != null ? drag.cx : eqX(); return from === "R" ? x < c : x > c; }   // c: where the = was when the piece was picked up, so the line doesn't move under the finger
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
  function besideAt(x, y, was) {   // level with the other side and past its far end (not the gap by the =): beside it, not under it; a little slack so it doesn't flick
    var b = drag.oBox; if (!b) return false;
    var h = b.bottom - b.top, mid = (b.top + b.bottom) / 2, k = was ? 8 : 0;
    var far = drag.info.side === "L" ? x > b.right + 2 - k : x < b.left - 2 + k;
    return far && y < mid + h * 0.25 + k && y > b.top - h * 0.8 - k;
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
    stage.querySelectorAll(".eq:last-child .t.rq2slot").forEach(function (el) { el.classList.remove("rq2slot"); });
    best.classList.add("rq2slot"); drag.target = best.dataset.id;
  }

  ON.pointerdown = function (ev) {
    var el = ev.target.closest(".eq:last-child .t[data-id]");
    if (!el && ev.pointerType !== "touch" && stage.contains(ev.target)) {   // a near miss picks up the closest piece (within 24 px); not for touch, where the page must still scroll
      var best = 24;
      stage.querySelectorAll(".eq:last-child .t[data-id]").forEach(function (t) {
        var r = t.getBoundingClientRect(), d = Math.hypot(Math.max(r.left - ev.clientX, 0, ev.clientX - r.right), Math.max(r.top - ev.clientY, 0, ev.clientY - r.bottom));
        if (d < best) { best = d; el = t; }
      });
    }
    if (el && chain) { var keep = el.dataset.id; closeIntro(true); el = stage.querySelector('.eq:last-child .t[data-id="' + keep + '"]'); }
    if (!el || drag || Date.now() < busyTill) return;
    ev.preventDefault();
    drag = { el: el, id: el.dataset.id, info: tileInfo(el), x0: ev.clientX, y0: ev.clientY, r0: el.getBoundingClientRect(), on: false, across: false, pid: ev.pointerId };
    drag.terms = termRects(drag); drag.cx = eqX();
    try { stage.setPointerCapture(ev.pointerId); } catch (e) {}
  };
  ON.pointermove = function (ev) {
    if (!drag || ev.pointerId !== drag.pid) return;
    var dx = ev.clientX - drag.x0, dy = ev.clientY - drag.y0;
    if (!drag.on) { if (Math.abs(dx) + Math.abs(dy) < 7) return; startDrag(); }
    drag.fly.style.left = (drag.r0.left + dx) + "px";
    drag.fly.style.top = (drag.r0.top + dy) + "px";
    var m = drag.m; if (!m) return;
    if (st.v === 2) { var c = eqX(), p = (ev.clientX - drag.x0) / (c - drag.x0); stage.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(3)); }
    if (live4()) {
      var across = there(drag, ev.clientX, ev.clientY), mode = across && drag.m1.alt && onOther(ev.clientX, drag.info.side) && besideAt(ev.clientX, ev.clientY, drag.mode === "b") ? "b" : "f";
      if (across !== drag.across || mode !== drag.mode) {
        drag.across = across; drag.mode = mode; m = drag.m = mode === "b" ? drag.m1.alt : drag.m1;
        go(function () { draw(half(m, across), { live: true, hide: hideOf(m) }); }, { dur: 220 });
        var t = m.piece[0] && stage.querySelector('.eq:last-child [data-id="' + m.piece[0] + '"]');
        if (t) { var tr = t.getBoundingClientRect(); drag.fly.innerHTML = t.innerHTML; drag.fly.style.fontSize = getComputedStyle(t).fontSize; drag.fly.style.minWidth = tr.width + "px"; drag.fly.style.height = tr.height + "px"; }
      }
      aim(ev.clientX, ev.clientY);
      drag.big = across && BIG;
    }
  };
  function startDrag() {
    drag.on = true;
    drag.auto = stage.querySelector(".eq:last-child").style.gridTemplateColumns === "auto auto auto";   // the layout it was picked up in is kept while it is held
    var el = drag.el, cs = getComputedStyle(el), r = drag.r0, f = document.createElement("div");
    f.className = "rq2fly" + (el.classList.contains("rs") ? " rs" : el.classList.contains("e") ? " e" : ""); f.innerHTML = el.innerHTML; drag.label = el.innerHTML; drag.fs0 = cs.fontSize;
    f.style.cssText = "left:" + r.left + "px;top:" + r.top + "px;min-width:" + r.width + "px;height:" + r.height + "px;font-size:" + cs.fontSize + ";font-weight:" + cs.fontWeight + ";padding:0 " + cs.paddingRight;
    layer().appendChild(f);
    drag.fly = f;
    var i = drag.info, m = planMove(st.cur, i.side, i.q, i.h);
    drag.m = drag.m1 = m.no ? null : m; drag.no = m.no; drag.mode = "f";
    if (drag.m && m.alt) {   // where the other side's pieces are when it is picked up: beside them gives ½ × R, under them R/2
      var bx = null; stage.querySelectorAll(".eq:last-child ." + m.o + " .t").forEach(function (t) { var r = t.getBoundingClientRect(); bx = bx ? { left: Math.min(bx.left, r.left), right: Math.max(bx.right, r.right), top: Math.min(bx.top, r.top), bottom: Math.max(bx.bottom, r.bottom) } : { left: r.left, right: r.right, top: r.top, bottom: r.bottom }; });
      drag.oBox = bx;
    }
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
    optFor(d.id).forEach(function (op) {
      op.grab.forEach(function (id) {
        if (id === d.id || best) return;
        var e = stage.querySelector('.eq:last-child [data-id="' + id + '"]'); if (!e) return;
        var r = e.getBoundingClientRect();
        if (x > r.left - 24 && x < r.right + 24 && y > r.top - 24 && y < r.bottom + 24) best = op;
      });
    });
    return best;
  }
  ON.pointerup = function (ev) { end(ev); };
  ON.pointercancel = function () { if (drag) { var d = drag; drag = null; stage.style.setProperty("--p", 0); if (d.fly) flyBack(d, function () { draw(); }); } };
  function end(ev) {
    if (!drag || ev.pointerId !== drag.pid) return;
    var d = drag; drag = null;
    if (!d.on) {   // a tap combines it with something if it can be; it never moves it (John, 30 Dec: "it's better when we actually do drag it")
      var op = optFor(d.id)[0];
      if (op) combine(op);
      return;
    }
    var fr = d.fly.getBoundingClientRect(), cx = fr.left + fr.width / 2, cy = fr.top + fr.height / 2;
    var other = d.m && (live4() ? d.across : (st.v === 4 && overEquals(ev.clientX, ev.clientY)) || there(d, ev.clientX, ev.clientY));
    if (other && d.big) {   // what it would make can't be drawn big enough to read here
      say("That would make the equation too long to show.");
      flyBack(d, function () { go(function () { draw(); }, { dur: 220 }); });
      return;
    }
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


  /* ---------- the lesson: Explore and Practise ---------- */
  var GOALS = G.GOALS;
  var UI = { tab: "explore", e: 0, g: 0 }, KEPT = {}, H = null, root = null, LAYER = null;
  var GOAL_EQ = GOALS.map(function (g) { return { L: G.start(g.id, false).L, R: G.start(g.id, false).R }; });
  function layer() {   // pieces being carried and ghosts float above the page, drawn with the lesson's own styles
    if (!LAYER || !document.body.contains(LAYER)) { LAYER = document.createElement("div"); LAYER.className = "rq2 rq2layer"; document.body.appendChild(LAYER); }
    return LAYER;
  }
  function itemId() { return UI.tab === "explore" ? EQS[UI.e].id : GOALS[UI.g].id; }
  function item() { return UI.tab === "explore" ? EQS[UI.e] : GOAL_EQ[UI.g]; }
  function goal() { return UI.tab === "learn" ? GOALS[UI.g] : null; }
  function unk() { return UI.tab === "explore" ? EQS[UI.e].unk : GOALS[UI.g].unk; }
  function solved() { return !!st.cur && G.isDone(st.cur, unk()); }
  function pre() { var g = goal(); return g ? [normSt({ L: clone(g.L), R: clone(g.R) })] : []; }   // Practise: the formula first, then the numbers in, as on paper
  function answer() { var c = st.cur, v = unk(), o = c.L.k === "s" && c.L.v === v ? c.R : c.L; return o.k === "n" ? NUM(o.v) : G.txt(o, "top"); }
  function answerLine() {
    var g = goal(); if (!g || !solved()) return "";
    return '<div class="eq ans"><div class="L"><span class="t">' + esc(g.unk) + '</span></div><div class="E">=</div><div class="R"><span class="t">' + answer() + "</span>" + (g.unit ? '<span class="u">' + esc(g.unit) + "</span>" : "") + "</div></div>";
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fewest() { return G.fewest(itemId(), false); }
  function goalDone(id) { try { return !!((H.prog(H.key) || {}).goals || {})[id]; } catch (e) { return false; } }
  function checked() {   // Practise: the first time a question comes out, it is saved; all eight finish the lesson
    var g = goal(); if (!g || !solved() || !H || !H.setProg || goalDone(g.id)) return;
    H.setProg(H.key, function (p) { p = p || {}; p.goals = Object.assign(p.goals || {}, (function () { var o = {}; o[g.id] = H.today(); return o; })()); return p; });
    if (GOALS.every(function (x) { return goalDone(x.id); }) && H.recordLearned) H.recordLearned();
    top();
  }
  function stat(e, open) { return '<span class="rq2x">' + draw1(norm(clone(e), {}), { live: false, open: !!open, sheet: !!open }, [], "") + "</span>"; }
  var OK = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
  var UNDO = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>';
  var REDO = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/></svg>';
  var AGAIN = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';
  var MOD = /Mac|iPhone|iPad/.test(navigator.platform) ? "Cmd" : "Ctrl";
  function tabs() { return '<span class="seg rqtabs" role="tablist"><button type="button" role="tab" class="' + (UI.tab === "explore" ? "on" : "") + '" data-rq2-tab="explore">Explore</button><button type="button" role="tab" class="' + (UI.tab === "learn" ? "on" : "") + '" data-rq2-tab="learn">Practise</button></span>'; }
  function top() {
    var el = root && root.querySelector(".rq2top"); if (!el) return;
    var h = '<div class="rqtop">' + tabs() + "</div>";
    if (UI.tab === "explore") h += '<div class="rqpick" role="group" aria-label="Equation">' + EQS.map(function (q, k) { return '<button type="button" class="rqp' + (k === UI.e ? " on" : "") + '" data-rq2-e="' + k + '">' + stat(q.L) + '<span class="rq2q">=</span>' + stat(q.R) + "</button>"; }).join("") + "</div>";
    else {
      var g = GOALS[UI.g];
      h += '<div class="rqpick rqgoals" role="group" aria-label="Question">' + GOALS.map(function (x, i) { var d = goalDone(x.id); return '<button type="button" class="rqg' + (i === UI.g ? " on" : "") + (d ? " done" : "") + '" data-rq2-g="' + i + '" aria-label="Question ' + (i + 1) + (d ? ", done" : "") + '">' + (d ? OK : "") + "<span>" + (i + 1) + "</span></button>"; }).join("") +
        '<h3 class="rqfind">Find ' + esc(g.unk) + '<span class="rqform">' + stat(g.L, true) + '<span class="rq2q">=</span>' + stat(g.R, true) + "</span></h3></div>";
    }
    el.innerHTML = h;
  }
  function showMsg() {
    if (!msgEl) return;
    var g = goal(), ok = st.cur && solved(), h = "";
    if (ok) {
      var f = fewest(), more = f && st.moves > f;
      h = OK + "<span><b>" + esc(unk()) + " = " + answer() + (g && g.unit ? " " + esc(g.unit) : "") + "</b>" + (more ? '<span class="rqfew">' + st.moves + " moves. Can you do it in " + f + "?</span>" : "") + "</span>";
    } else if (SAID) h = "<span>" + esc(SAID) + "</span>";
    else if (g && st.cur) { var f2 = fewest(); if (f2 && st.moves >= f2 + 2) h = '<span class="rqq">' + esc(G.hintQ({ L: st.cur.L, R: st.cur.R, hint: 1 }, g.unk)) + "</span>"; }
    msgEl.className = "rqmsg" + (ok ? " ok" : "");
    msgEl.innerHTML = h;
  }
  function afterDraw() {
    if (!root) return;
    var u = root.querySelector('[data-rq2="undo"]'), r = root.querySelector('[data-rq2="redo"]'), nx = root.querySelector(".rq2nx");
    if (u) u.disabled = !st.hist.length && !st.prev;
    if (r) r.disabled = !st.redo.length;
    var sp = root.querySelector('[data-rq2="simp"]'); if (sp) sp.disabled = solved() || !options(st.cur).length;
    if (nx) { nx.style.display = goal() ? "" : "none"; nx.style.visibility = solved() && UI.g < GOALS.length - 1 ? "" : "hidden"; }   // Next keeps its place in Practise, so Start again never moves
    showMsg();
    var w = work; if (w) {
      if (phone()) w.style.maxHeight = "none";
      else {   // laptops: the working fills what is left of the window, so the page doesn't scroll, and shows only whole lines
        w.style.maxHeight = "none";
        var room = Math.max(60, innerHeight - (w.getBoundingClientRect().top + scrollY) - 34), rows = [].slice.call(w.children), pad = parseFloat(getComputedStyle(w).paddingTop) || 0, wt = w.getBoundingClientRect().top, bot = 0, hgt = 0;
        var top = function (q) { var t = 1e9; [].forEach.call(q.children, function (c) { var r = c.getBoundingClientRect(); if (r.height) t = Math.min(t, r.top); }); return t - wt; }, btm = function (q) { var b = 0; [].forEach.call(q.children, function (c) { var r = c.getBoundingClientRect(); if (r.height) b = Math.max(b, r.bottom); }); return b - wt; };
        if (rows.length) bot = btm(rows[rows.length - 1]);
        for (var i = rows.length - 1; i >= 0; i--) { var h2 = bot - top(rows[i]) + pad + 2; if (h2 > room && i < rows.length - 1) break; hgt = h2; }   // whole lines only: measured from where they really are

        w.style.maxHeight = Math.ceil(hgt) + "px";
      }
      w.scrollTop = w.scrollHeight;
      w.classList.toggle("more", w.scrollTop > 2);
    }
  }
  function open() {   // each equation and question keeps its own work while the page is open
    var id = itemId();
    CURID = id; RQ.eq = id;
    if (!KEPT[id]) { KEPT[id] = { v: 6, cur: null, hist: [], redo: [], moves: 0, prev: null }; st = KEPT[id]; begin(item()); }
    else { st = KEPT[id]; SAID = ""; draw(); }
  }
  function mount() {
    root = document.getElementById("rq2"); if (!root) return;
    root.innerHTML = '<div class="rq2top"></div><div class="rq2stage" data-check="equation"></div><div class="rqmsg" role="status"></div>' +
      '<div class="rqbar"><div class="rqtools"><button type="button" class="btn ico" data-rq2="undo" title="Undo (' + MOD + '+Z)" aria-label="Undo">' + UNDO + '</button><button type="button" class="btn ico" data-rq2="redo" title="Redo (' + MOD + '+Shift+Z)" aria-label="Redo">' + REDO + '</button><button type="button" class="btn rqsimp" data-rq2="simp">Simplify</button></div>' +
      '<div class="rqnext"><button type="button" class="btn rqagain" data-rq2="reset" title="Start again">' + AGAIN + '<span>Start again</span></button><button type="button" class="btn main rq2nx" data-rq2="next">Next</button></div></div>' +
      '<div class="rq2work" data-check="working"></div>';
    stage = root.querySelector(".rq2stage"); work = root.querySelector(".rq2work"); msgEl = root.querySelector(".rqmsg");
    Object.keys(ON).forEach(function (k) { stage.addEventListener(k, ON[k]); });
    top(); open();
  }
  function onClick(ev) {
    if (!root || !root.contains(ev.target)) return;
    var b = ev.target.closest("button"); if (!b || b.disabled || drag) return;
    if (b.dataset.rq2Tab) { if (b.dataset.rq2Tab !== UI.tab) { stopChain(); UI.tab = b.dataset.rq2Tab; top(); open(); } }
    else if (b.dataset.rq2E) { UI.e = +b.dataset.rq2E; top(); open(); }
    else if (b.dataset.rq2G) { UI.g = +b.dataset.rq2G; top(); open(); }
    else if (b.dataset.rq2 === "undo") undo();
    else if (b.dataset.rq2 === "redo") redo();
    else if (b.dataset.rq2 === "simp") simplify();
    else if (b.dataset.rq2 === "reset") { if (st.hist.length) begin(item(), true); }
    else if (b.dataset.rq2 === "next") { UI.g = Math.min(GOALS.length - 1, UI.g + 1); top(); open(); }
  }
  function onKey(ev) {
    if (!stage || !document.body.contains(stage)) return;
    var f = document.activeElement;
    if ((ev.key === "Enter" || ev.key === " ") && f && f.matches && stage.contains(f) && f.matches(".eq:last-child .t[data-id]") && !drag && Date.now() >= busyTill) {   // keyboard: Enter carries the piece across (a click or tap can't); Space puts it together with its neighbour, as a tap does
      ev.preventDefault();
      if (ev.key === " ") {   // Space only ever puts numbers together
        var op = optFor(f.dataset.id)[0];
        if (op) { var was = idsOf(st.cur); combine(op); var nw = Object.keys(idsOf(st.cur)).filter(function (k) { return !was[k] && /^n/.test(k); })[0], ne = nw && stage.querySelector('.eq:last-child [data-id="' + nw + '"]'); if (ne) ne.focus(); return; }
        return;
      }
      var i = tileInfo(f), m = planMove(st.cur, i.side, i.q, i.h), id = f.dataset.id;
      if (m.no) { say(m.no); return; }
      commitMove(m, f.getBoundingClientRect(), false);
      var nf = stage.querySelector('.eq:last-child [data-id="' + (m.piece[0] || id) + '"]'); if (nf) nf.focus();
      return;
    }
    var t = ev.target, typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    if (!typing && (ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "z") { ev.preventDefault(); if (ev.shiftKey) redo(); else undo(); }
    else if (!typing && (ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "y") { ev.preventDefault(); redo(); }
    if (ev.key === "Escape" && drag && drag.on) { var d = drag; drag = null; stage.style.setProperty("--p", 0); flyBack(d, function () { draw(); }); }
  }
  document.addEventListener("click", onClick);
  document.addEventListener("keydown", onKey);
  addEventListener("resize", function () { if (stage && document.body.contains(stage)) { fit(); afterDraw(); } });

  /** skills.js calls this each time it draws the page: the lesson keeps its own state and draws itself into the box */
  function view(h) { H = h; requestAnimationFrame(mount); return '<div class="rq rq2" id="rq2"></div>'; }
  window.COSMOS_RQ2 = { view: view, doOption: doOption, redraw: function () { st.cur = normSt(st.cur); draw(); },   // redraw is for the test scripts
    st: function () { return st; }, ui: UI, EQS: EQS, options: function (s) { return options(s || st.cur); }, planMove: planMove, txt: function (s) { s = s || st.cur; return G.txt(s.L, "top") + " = " + G.txt(s.R, "top"); }, solved: solved };
})();
