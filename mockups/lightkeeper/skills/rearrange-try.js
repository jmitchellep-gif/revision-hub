/* Rearranging: six ways to move a number across the equals sign (try-out page for John, 29 Dec).
   Every visible bit (number, sign, fraction line, root line) is a leaf with data-id, so a move
   can be animated from where each bit was to where it ends up. Nothing waits on a timer. */
(function () {
  "use strict";
  var T = function (x, id) { return { t: "n", x: x, id: id }; };
  var O = function (x, id) { return { t: "o", x: x, id: id }; };
  var F = function (n, d, id) { return { t: "f", n: n, d: d, id: id }; };
  var RT = function (leaf, items, id) { return { t: "r", leaf: leaf, items: items, id: id }; };
  var PW = function (base, e) { return { t: "p", base: base, e: e }; };

  var EQS = [
    { name: "12 = 4 × R", s: [
        { L: [T("12", "k")], R: [T("4", "p"), O("×", "x"), T("R", "r")] },
        { L: [F([T("12", "k")], [T("4", "p")], "f")], R: [T("R", "r")] },
        { L: [T("3", "m")], R: [T("R", "r")] }],
      steps: [
        { k: "move", piece: "p", tied: ["x"], from: "R", op: "÷ 4", why: "Divide both sides by 4.", pair: ["ps", "q"],
          both: { L: [F([T("12", "k")], [T("4", "p")], "f")], R: [F([T("4", "ps"), O("×", "x"), T("R", "r")], [T("4", "q")], "f2")] } },
        { k: "comb", pair: ["k", "p"], res: "m", why: "12 ÷ 4 = 3" }] },
    { name: "R ÷ 4 = 2", s: [
        { L: [F([T("R", "r")], [T("4", "p")], "f")], R: [T("2", "k")] },
        { L: [T("R", "r")], R: [T("2", "k"), O("×", "xo"), T("4", "p")] },
        { L: [T("R", "r")], R: [T("8", "m")] }],
      steps: [
        { k: "move", piece: "p", tied: [], from: "L", op: "× 4", why: "Multiply both sides by 4.", pair: ["ps", "q"],
          both: { L: [F([T("R", "r")], [T("4", "ps")], "f"), O("×", "xq"), T("4", "q")], R: [T("2", "k"), O("×", "xo"), T("4", "p")] } },
        { k: "comb", pair: ["k", "p"], res: "m", why: "2 × 4 = 8" }] },
    { name: "20 = u + 8", s: [
        { L: [T("20", "k")], R: [T("u", "r"), T("+ 8", "p")] },
        { L: [T("20", "k"), T("− 8", "p")], R: [T("u", "r")] },
        { L: [T("12", "m")], R: [T("u", "r")] }],
      steps: [
        { k: "move", piece: "p", tied: [], from: "R", op: "− 8", why: "Take 8 from both sides.", pair: ["ps", "q"],
          both: { L: [T("20", "k"), T("− 8", "p")], R: [T("u", "r"), T("+ 8", "ps"), T("− 8", "q")] } },
        { k: "comb", pair: ["k", "p"], res: "m", why: "20 − 8 = 12" }] },
    { name: "v² = 49", s: [
        { L: [PW([T("v", "r")], T("2", "p"))], R: [T("49", "k")] },
        { L: [T("v", "r")], R: [RT("p", [T("49", "k")], "rc")] },
        { L: [T("v", "r")], R: [T("7", "m")] }],
      steps: [
        { k: "move", piece: "p", tied: [], from: "L", op: "√", why: "Square root both sides.", pair: ["ps", "q"],
          both: { L: [RT("q", [PW([T("v", "r")], T("2", "ps"))], "rq")], R: [RT("p", [T("49", "k")], "rc")] } },
        { k: "comb", pair: ["p", "k"], res: "m", why: "√49 = 7" }] },
    { name: "26 = 4 × R + 6", s: [
        { L: [T("26", "k")], R: [T("4", "a"), O("×", "x"), T("R", "r"), T("+ 6", "p")] },
        { L: [T("26", "k"), T("− 6", "p")], R: [T("4", "a"), O("×", "x"), T("R", "r")] },
        { L: [T("20", "m")], R: [T("4", "a"), O("×", "x"), T("R", "r")] },
        { L: [F([T("20", "m")], [T("4", "a")], "f")], R: [T("R", "r")] },
        { L: [T("5", "n")], R: [T("R", "r")] }],
      steps: [
        { k: "move", piece: "p", tied: [], from: "R", op: "− 6", why: "Take 6 from both sides.", pair: ["ps", "q"],
          both: { L: [T("26", "k"), T("− 6", "p")], R: [T("4", "a"), O("×", "x"), T("R", "r"), T("+ 6", "ps"), T("− 6", "q")] } },
        { k: "comb", pair: ["k", "p"], res: "m", why: "26 − 6 = 20" },
        { k: "move", piece: "a", tied: ["x"], from: "R", op: "÷ 4", why: "Divide both sides by 4.", pair: ["as", "q"],
          both: { L: [F([T("20", "m")], [T("4", "a")], "f")], R: [F([T("4", "as"), O("×", "x"), T("R", "r")], [T("4", "q")], "f2")] } },
        { k: "comb", pair: ["m", "a"], res: "n", why: "20 ÷ 4 = 5" }] }
  ];
  var VERS = [
    "1 Moves, then combines",
    "2 Moves, you combine",
    "3 Both sides as you drag",
    "4 Changes as you drag",
    "5 Drop on the =",
    "6 New line each move"
  ];

  var st = { v: 0, e: 0, i: 0, rest: null, hist: [] };
  var stage = document.getElementById("stage"), work = document.getElementById("work");
  var MOVE = 340, MERGE = 300, busyTill = 0, chain = 0;
  function busy(ms) { busyTill = Math.max(busyTill, Date.now() + ms); }
  function stopChain() { clearTimeout(chain); chain = 0; busyTill = 0; }

  /* ---------- drawing ---------- */
  function html(items, o) { return items.map(function (it) { return one(it, o); }).join(""); }
  function cls(id, o) {
    var c = [];
    if (!o.live) return "";
    if (o.can && o.can.indexOf(id) >= 0) c.push("can");
    if (o.pair && o.pair.indexOf(id) >= 0) c.push("pair");
    if (o.src && o.src.indexOf(id) >= 0) c.push("src");
    if (o.dst && o.dst.indexOf(id) >= 0) c.push("dst");
    if (o.hide && o.hide.indexOf(id) >= 0) c.push("hid");
    return c.length ? " " + c.join(" ") : "";
  }
  function attr(id, o) { return o.live ? ' data-id="' + id + '"' : ""; }
  function one(it, o) {
    if (it.t === "n") return '<span class="t' + cls(it.id, o) + '"' + attr(it.id, o) + ">" + it.x + "</span>";
    if (it.t === "o") return '<span class="o' + cls(it.id, o) + '"' + attr(it.id, o) + ">" + it.x + "</span>";
    if (it.t === "f") return '<span class="fr"><span class="nu">' + html(it.n, o) + '</span><span class="fb' + cls("b" + it.id, o) + '"' + attr("b" + it.id, o) + '></span><span class="de">' + html(it.d, o) + "</span></span>";
    if (it.t === "r") return '<span class="rt"><span class="t rs' + cls(it.leaf, o) + '"' + attr(it.leaf, o) + '>√</span><span class="rad"><span class="ol' + cls("o" + it.id, o) + '"' + attr("o" + it.id, o) + "></span>" + html(it.items, o) + "</span></span>";
    if (it.t === "p") return '<span class="pw">' + html(it.base, o) + '<span class="t e' + cls(it.e.id, o) + '"' + attr(it.e.id, o) + ">" + it.e.x + "</span></span>";
    return "";
  }
  function line(s, o, extra) {
    extra = extra || {};
    return '<div class="eq' + (extra.cls ? " " + extra.cls : "") + '"><div class="L">' + html(s.L, o) + '</div><div class="E">=</div><div class="R">' + html(s.R, o) + (extra.ann ? '<span class="ann">' + extra.ann + " both sides</span>" : "") + "</div>" + (extra.why ? '<div class="why">' + extra.why + "</div>" : "") + "</div>";
  }
  function strip(items, ids) {
    var out = [];
    items.forEach(function (it) {
      if ((it.t === "n" || it.t === "o") && ids.indexOf(it.id) >= 0) return;
      if (it.t === "f") { var n = strip(it.n, ids), d = strip(it.d, ids); if (!d.length) out.push.apply(out, n); else out.push(F(n, d, it.id)); return; }
      if (it.t === "p" && ids.indexOf(it.e.id) >= 0) { out.push.apply(out, it.base); return; }
      out.push(it);
    });
    return out;
  }
  function find(items, id) {
    for (var k = 0; k < items.length; k++) {
      var it = items[k];
      if ((it.t === "n" || it.t === "o") && it.id === id) return it.x;
      if (it.t === "r" && it.leaf === id) return "√";
      if (it.t === "p" && it.e.id === id) return it.e.x;
      var sub = it.t === "f" ? it.n.concat(it.d) : it.t === "r" ? it.items : it.t === "p" ? it.base : [];
      var r = find(sub, id); if (r) return r;
    }
    return null;
  }

  function E() { return EQS[st.e]; }
  function step() { return E().steps[st.i]; }
  function liveOpts(extra) {
    var s = step(), o = { live: true, can: [], pair: [] };
    if (s && st.rest === "both") o.pair = s.pair.slice();
    else if (s && s.k === "move") o.can = [s.piece];
    else if (s && s.k === "comb") o.pair = s.pair.slice();
    for (var k in extra) o[k] = extra[k];
    return o;
  }
  function draw(state, o) {
    state = state || (st.rest === "both" ? step().both : E().s[st.i]);
    o = o || liveOpts();
    var h = "";
    if (st.v === 5) {
      for (var k = 0; k < st.i; k++) {
        var sk = E().steps[k];
        h += line(E().s[k], { live: false }, { cls: "old", ann: sk.k === "move" ? sk.op : "" });
      }
    }
    stage.innerHTML = h + line(state, o);
    var w = "";
    if (st.v !== 5) for (var j = 0; j <= st.i; j++) w += line(E().s[j], { live: false }, { why: j ? E().steps[j - 1].why : "" });
    work.innerHTML = w;
    fit();
    document.getElementById("undo").disabled = !st.hist.length;
  }

  function tight(c) {
    if (c.scrollWidth > c.clientWidth + 1) return true;
    var k = c.children; if (!k.length || c.classList.contains("E")) return false;
    var cr = c.getBoundingClientRect(), lo = 1e9, hi = -1e9;
    [].forEach.call(k, function (x) { var r = x.getBoundingClientRect(); lo = Math.min(lo, r.left); hi = Math.max(hi, r.right); });
    return hi - lo > cr.width - 22;
  }
  function fit() {
    stage.querySelectorAll(".eq").forEach(function (q) {
      q.style.fontSize = "";
      var fs = parseFloat(getComputedStyle(q).fontSize), n = 0;
      while (n++ < 30 && fs > 16 && [].some.call(q.children, tight)) { fs -= 2; q.style.fontSize = fs + "px"; }
    });
  }
  /* ---------- animation ---------- */
  function snap() {
    var m = {};
    stage.querySelectorAll("[data-id]").forEach(function (el) {
      if (el.classList.contains("hid")) return;
      m[el.dataset.id] = { r: el.getBoundingClientRect(), el: el };
    });
    return m;
  }
  function ghost(el, r) {
    var g = el.cloneNode(true);
    g.classList.add("ghost"); g.classList.remove("can", "pair", "src", "dst");
    var cs = getComputedStyle(el);
    g.style.cssText = "left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px;height:" + r.height + "px;font-size:" + cs.fontSize + ";font-weight:" + cs.fontWeight + ";line-height:" + cs.lineHeight + ";color:" + cs.color + ";opacity:" + cs.opacity + ";background:transparent;box-sizing:border-box;display:flex;align-items:center;justify-content:center";
    document.body.appendChild(g);
    return g;
  }
  /* go: redraw, then move every bit from where it was. opt.from = {id: rect} overrides;
     opt.merge = {ids:[..], into:id|null} pulls those bits together and lets the result grow out of them. */
  function go(redraw, opt) {
    opt = opt || {};
    if (!drag) busy((opt.dur || MOVE) + (opt.merge ? 160 : 0));
    var before = snap(), from = opt.from || {};
    Object.keys(from).forEach(function (id) { before[id] = { r: from[id], el: before[id] ? before[id].el : null }; });
    var ghosts = {};
    Object.keys(before).forEach(function (id) { if (before[id].el) ghosts[id] = { el: before[id].el.cloneNode(true), cs: getComputedStyle(before[id].el) }; });
    var gs = {};
    Object.keys(before).forEach(function (id) {
      if (before[id].el) { var g = ghost(before[id].el, before[id].r); g.style.visibility = "hidden"; gs[id] = g; }
    });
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
        var dx = b.r.left - a.left, dy = b.r.top - a.top;
        var sx = a.width ? b.r.width / a.width : 1, sy = a.height ? b.r.height / a.height : 1;
        if (Math.abs(dx) + Math.abs(dy) + Math.abs(sx - 1) + Math.abs(sy - 1) < 0.5) return;
        el.style.transformOrigin = "0 0";
        el.animate([{ transform: "translate(" + dx + "px," + dy + "px) scale(" + sx + "," + sy + ")" }, { transform: "none" }], { duration: opt.dur || MOVE, easing: "cubic-bezier(.25,.8,.25,1)" });
      } else if (!b) {
        el.animate([{ opacity: 0 }, { opacity: 0, offset: .35 }, { opacity: 1 }], { duration: (opt.dur || MOVE) + 60 });
      }
    });
    Object.keys(gs).forEach(function (id) {
      var g = gs[id], b = before[id];
      var leaving = !after[id] || (merge && merge.ids.indexOf(id) >= 0);
      if (!leaving) { g.remove(); return; }
      g.style.visibility = "visible";
      var an;
      if (merge && merge.ids.indexOf(id) >= 0) {
        var dx = target.x - (b.r.left + b.r.width / 2), dy = target.y - (b.r.top + b.r.height / 2);
        an = g.animate([{ transform: "none", opacity: 1 }, { transform: "translate(" + dx + "px," + dy + "px) scale(.6)", opacity: .8, offset: .6 }, { transform: "translate(" + dx + "px," + dy + "px) scale(.3)", opacity: 0 }], { duration: MERGE, easing: "ease-in" });
      } else {
        an = g.animate([{ opacity: g.style.opacity || 1 }, { opacity: 0 }], { duration: 140 });
      }
      an.onfinish = function () { g.remove(); };
    });
  }
  function avg(rs, k, w) { var s = 0; rs.forEach(function (r) { s += r[k] + r[w] / 2; }); return rs.length ? s / rs.length : 0; }

  /* ---------- moves ---------- */
  function push() { st.hist.push({ i: st.i, rest: st.rest }); }
  function commitMove(rect) {
    var s = step(), from = {}; from[s.piece] = rect;
    push();
    if (st.v === 4) { // drop on the =: both sides get it, the student clears the pair
      var orig = stage.querySelector('[data-id="' + s.piece + '"]');
      var or = orig ? orig.getBoundingClientRect() : rect;
      from[s.pair[0]] = or; from[s.pair[1]] = rect;
      st.rest = "both";
      go(function () { draw(); }, { from: from });
      return;
    }
    st.i++; st.rest = null;
    go(function () { draw(); }, { from: from });
    if (st.v === 0 && step() && step().k === "comb") { // John's idea: lands, then combines in one movement
      var c = step();
      busy(MOVE + 60 + MERGE + 160);
      chain = setTimeout(function () { chain = 0; st.i++; go(function () { draw(); }, { merge: { ids: c.pair, into: c.res } }); }, MOVE + 40);
    }
  }
  function combine() {
    var c = step(); push(); st.i++; st.rest = null;
    go(function () { draw(); }, { merge: { ids: c.pair, into: c.res } });
  }
  function cancelPair() {
    var s = step(); push(); st.i++; st.rest = null;
    go(function () { draw(); }, { merge: { ids: s.pair, into: null } });
  }
  function undo() {
    if (!st.hist.length || drag) return;
    if (chain) { stopChain(); }
    var h = st.hist.pop(); st.i = h.i; st.rest = h.rest;
    go(function () { draw(); });
  }
  function reset() { stopChain(); dropDrag(); st.i = 0; st.rest = null; st.hist = []; draw(); }

  /* ---------- dragging ---------- */
  var drag = null;
  function eqX() { var e = stage.querySelector(".eq:last-child .E").getBoundingClientRect(); return e.left + e.width / 2; }
  function onOther(x, from) { var c = eqX(); return from === "R" ? x < c : x > c; }
  function overEquals(x, y) { var e = stage.querySelector(".eq:last-child .E").getBoundingClientRect(); return x > e.left - 24 && x < e.right + 24 && y > e.top - 60 && y < e.bottom + 60; }

  stage.addEventListener("pointerdown", function (ev) {
    var el = ev.target.closest("[data-id]");
    if (!el || drag || Date.now() < busyTill) return;
    var id = el.dataset.id, s = step();
    if (!s) return;
    var kind = null;
    if (st.rest === "both") { if (s.pair.indexOf(id) >= 0) kind = "cancel"; }
    else if (s.k === "move" && id === s.piece) kind = "move";
    else if (s.k === "comb" && s.pair.indexOf(id) >= 0) kind = "comb";
    if (!kind) return;
    ev.preventDefault();
    drag = { kind: kind, id: id, el: el, x0: ev.clientX, y0: ev.clientY, r0: el.getBoundingClientRect(), on: false, across: false, pid: ev.pointerId };
    try { stage.setPointerCapture(ev.pointerId); } catch (e) {}
  });
  stage.addEventListener("pointermove", function (ev) {
    if (!drag || ev.pointerId !== drag.pid) return;
    var dx = ev.clientX - drag.x0, dy = ev.clientY - drag.y0;
    if (!drag.on) {
      if (Math.abs(dx) + Math.abs(dy) < 7 || drag.kind === "cancel") return;
      startDrag();
    }
    drag.fly.style.left = (drag.r0.left + dx) + "px";
    drag.fly.style.top = (drag.r0.top + dy) + "px";
    if (drag.kind !== "move") return;
    var s = step();
    if (st.v === 2) { // both sides as you drag
      var c = eqX(), sx = drag.x0, p = (ev.clientX - sx) / (c - sx);
      stage.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(3));
    }
    if (st.v === 3) { // changes as you drag
      var across = onOther(ev.clientX, s.from);
      if (across !== drag.across) {
        drag.across = across;
        var nx = across ? find(E().s[st.i + 1].L.concat(E().s[st.i + 1].R), s.piece) : drag.label;
        go(function () {
          if (across) draw(E().s[st.i + 1], liveOpts({ hide: [s.piece], can: [] }));
          else draw(liftState(), liveOpts({ can: [] }));
        }, { dur: 220 });
        drag.fly.textContent = nx;
        if (!drag.fs0) drag.fs0 = drag.fly.style.fontSize;
        drag.fly.style.fontSize = across ? getComputedStyle(stage.querySelector(".eq:last-child")).fontSize : drag.fs0;
      }
    }
  });
  function liftState() {
    var s = step(), cur = E().s[st.i], ids = [s.piece].concat(s.tied);
    return { L: strip(cur.L, ids), R: strip(cur.R, ids) };
  }
  function startDrag() {
    drag.on = true;
    var el = drag.el, cs = getComputedStyle(el), r = drag.r0;
    var f = document.createElement("div");
    f.className = "fly";
    f.textContent = el.textContent;
    drag.label = el.textContent;
    f.style.cssText = "left:" + r.left + "px;top:" + r.top + "px;min-width:" + r.width + "px;height:" + r.height + "px;font-size:" + cs.fontSize + ";font-weight:" + cs.fontWeight + ";padding:0 " + cs.paddingRight;
    document.body.appendChild(f);
    drag.fly = f;
    var s = step();
    if (drag.kind !== "move") { el.classList.add("hid"); return; }
    if (st.v === 2) { stage.style.setProperty("--p", 0); draw(s.both, liveOpts({ can: [], pair: [], src: s.pair, dst: [s.piece] })); }
    else if (st.v === 3) go(function () { draw(liftState(), liveOpts({ can: [] })); }, { dur: 220 });
    else el.classList.add("hid");
  }
  function flyBack(d, done) {
    var f = d.fly, r = d.r0, fr = f.getBoundingClientRect();
    var a = f.animate([{ transform: "none" }, { transform: "translate(" + (r.left - fr.left) + "px," + (r.top - fr.top) + "px)" }], { duration: 200, easing: "ease-out" });
    a.onfinish = function () { f.remove(); done(); };
  }
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", function () { if (drag) { var d = drag; if (d.fly) flyBack(d, function () { draw(); }); drag = null; } });
  function end(ev) {
    if (!drag || ev.pointerId !== drag.pid) return;
    var d = drag; drag = null;
    if (!d.on) { // a tap
      if (d.kind === "move") commitMove(d.r0);
      else if (d.kind === "comb") combine();
      else cancelPair();
      return;
    }
    var s = step(), fr = d.fly.getBoundingClientRect();
    if (d.kind === "move") {
      var ok = st.v === 4 ? (overEquals(ev.clientX, ev.clientY) || onOther(ev.clientX, s.from)) : onOther(ev.clientX, s.from);
      if (ok) { d.fly.remove(); if (st.v === 2) stage.style.setProperty("--p", 1); commitMove(fr); stage.style.setProperty("--p", 0); }
      else flyBack(d, function () { stage.style.setProperty("--p", 0); if (st.v === 3) go(function () { draw(); }, { dur: 220 }); else draw(); });
      return;
    }
    // combining: drop it on its partner
    var other = s.pair[0] === d.id ? s.pair[1] : s.pair[0];
    var oe = stage.querySelector('[data-id="' + other + '"]'), orr = oe && oe.getBoundingClientRect();
    var cx = fr.left + fr.width / 2, cy = fr.top + fr.height / 2;
    if (orr && cx > orr.left - 30 && cx < orr.right + 30 && cy > orr.top - 30 && cy < orr.bottom + 30) {
      d.fly.remove(); d.el.classList.remove("hid");
      var from = {}; from[d.id] = fr;
      push(); st.i++; st.rest = null;
      go(function () { draw(); }, { from: from, merge: { ids: s.pair, into: s.res } });
    } else flyBack(d, function () { draw(); });
  }

  function dropDrag() { if (drag) { if (drag.fly) drag.fly.remove(); drag = null; } stage.style.setProperty("--p", 0); }
  /* ---------- controls ---------- */
  function bar() {
    document.getElementById("vers").innerHTML = VERS.map(function (n, k) { return '<button data-v="' + k + '" class="' + (k === st.v ? "on" : "") + '">' + n + "</button>"; }).join("");
    document.getElementById("eqs").innerHTML = EQS.map(function (q, k) { return '<button data-e="' + k + '" class="' + (k === st.e ? "on" : "") + '">' + q.name + "</button>"; }).join("");
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("button"); if (!b) return;
    if (b.dataset.v) { st.v = +b.dataset.v; bar(); reset(); }
    else if (b.dataset.e) { st.e = +b.dataset.e; bar(); reset(); }
    else if (b.id === "undo") undo();
    else if (b.id === "reset") reset();
    try { history.replaceState(null, "", "#v" + (st.v + 1) + "e" + (st.e + 1)); } catch (e) {}
  });
  document.addEventListener("keydown", function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "z") { ev.preventDefault(); undo(); }
    if (ev.key === "Escape" && drag && drag.on) { var d = drag; drag = null; stage.style.setProperty("--p", 0); flyBack(d, function () { draw(); }); }
  });
  function fromHash() {
    var m = /v(\d)e(\d)/.exec(location.hash);
    if (m) { st.v = Math.max(0, Math.min(5, m[1] - 1)); st.e = Math.max(0, Math.min(4, m[2] - 1)); }
    bar(); reset();
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();
  window.TRY = { st: st, EQS: EQS };
})();
