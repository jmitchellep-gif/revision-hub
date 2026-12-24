/* The one galaxy Map (John, 24 Dec: ChatGPT's look with our changes, design-collaboration/reviews/2026-12-24-map-look-review-claude.md).
   GalaxyMap.draw(box, view, data) draws into box (the Map page's left box, .m-l):
     view = {topic: 0 | 1-8 | "s1"-"s4", idea: "" | "S55" | "K3", review: bool, story: bool, launched: bool}
     data = {topics: [{t, name, of, strong, started, none, due, ideas: [{id, name, state: "strong"|"started"|"none", due}]}], skills: [same, t "s1"-"s4", ideas K1-K15]}
   The painted galaxy is one picture; every point, name and count is drawn live on top. With the story off the picture is muted, so the points read
   more clearly; with the story on it is the richer one (John, 24 Dec). The 15 core stars sit in a small spiral at the centre, in their four groups
   (John, 24 Dec). Points and names are plain links (#map/2/S17, #map/s1/K3), so the keyboard and Back work; each point carries data-id. */
window.GalaxyMap = (function () {
  'use strict';
  var HERE = (document.currentScript && document.currentScript.src || location.href).replace(/[?#].*$/, '').replace(/[^/]*$/, '');
  var IW = 1344, IH = 756, CORE = [672, 368];
  var PLATE = new Image(), ready = false, last = null;
  PLATE.onload = function () { ready = true; if (last) draw.apply(null, last); };
  PLATE.src = HERE + '../lightkeeper/img/plate-lit.jpg';
  var ARMS = window.LK_LAYOUT ? LK_LAYOUT.ARMS : [], XYC = {};
  /* every key idea's spot in its own painted arm (galaxy-layout.js, the same spots as the other galaxy views; Physics-only ideas are fitted in
     between). The arms' innermost ideas then step a little further out from the centre, so the core's 15 stars have room for their own small
     spiral; beyond 150 image pixels nothing moves. */
  function arm(pts) { var L = [0]; for (var i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts: pts, L: L, len: L[L.length - 1] }; }
  function at(a, d) { d = Math.max(0, Math.min(a.len, d)); var i = 1; while (i < a.L.length - 1 && a.L[i] < d) i++; var u = (d - a.L[i - 1]) / (a.L[i] - a.L[i - 1] || 1), p = a.pts[i - 1], q = a.pts[i]; return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, Math.atan2(q[1] - p[1], q[0] - p[0])]; }
  function spots(topics) {
    var key = topics.map(function (T) { return T.ideas.map(function (x) { return x.id; }).join(','); }).join('|'); if (XYC.key === key) return XYC.xy;
    var xy = {}, TOP = topics.map(function (T) { var A = arm(ARMS[T.t - 1] || []); return { arm: A, nodes: T.ideas.map(function (x, j) { return { s: { id: x.id }, j: j, x: 0, y: 0, d: 0 }; }) }; });
    if (window.LK_LAYOUT) LK_LAYOUT.place(TOP, at);
    TOP.forEach(function (T) { T.nodes.forEach(function (n) {
      var dx = n.x - CORE[0], dy = n.y - CORE[1], r = Math.hypot(dx, dy) || 1, r2 = r + Math.max(0, 150 - r) * .45; xy[n.s.id] = [CORE[0] + dx / r * r2, CORE[1] + dy / r * r2, n.d / (T.arm.len || 1)]; }); });
    XYC = { key: key, xy: xy }; return xy;
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function css(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }

  /* --- the core: 15 stars on a small spiral that turns the same way as the arms, one group after another with a gap between groups --- */
  function turnSign() { var s = 0; ARMS.forEach(function (a) { var p = a[0], q = a[Math.min(4, a.length - 1)], ax = p[0] - CORE[0], ay = p[1] - CORE[1], bx = q[0] - CORE[0], by = q[1] - CORE[1]; s += ax * by - ay * bx; }); return s >= 0 ? 1 : -1; }
  /* D = the gap between two core stars' centres on screen, so they stay apart at every size. Two arrangements for John (24 Dec):
     'spiral': one tight spiral, a group after another with a small gap; 'four': each group its own small cluster, one in each quarter */
  var CORE_MODE = (location.search.match(/[?&]core=(spiral|four)/) || [])[1] || 'spiral';
  function coreSpots(groups, D, s) {
    var out = [], dir = turnSign();
    if (CORE_MODE === 'four') {
      var c = 1.7 * D, ring = function (n) { return n < 2 ? 0 : D / (2 * Math.sin(Math.PI / n)); };
      groups.forEach(function (g, k) { var a0 = (-.75 + k * .5) * Math.PI * dir, cx = CORE[0] + Math.cos(a0) * c * Math.SQRT2 / s, cy = CORE[1] + Math.sin(a0) * c * Math.SQRT2 / s, n = g.ideas.length, rr = ring(n);
        g.ideas.forEach(function (x, j) { var a = a0 + Math.PI + dir * j / n * 2 * Math.PI; out.push({ g: g, x: x, px: cx + Math.cos(a) * rr / s, py: cy + Math.sin(a) * rr / s, cx: cx, cy: cy, rr: rr }); }); });
      return out;
    }
    /* an even spiral (Archimedean): each turn one star-gap further out, stars one gap apart along it, groups 1.8 gaps apart */
    var b = 1.25 * D / (2 * Math.PI), th = 1.3 * Math.PI, A0 = -2.2, d = 0;
    groups.forEach(function (g, k) { g.ideas.forEach(function (x, j) { var want = (j || !k) ? D : 1.8 * D; if (out.length) { var moved = 0; while (moved < want) { var r = b * th, dt = .01; moved += Math.hypot(b, r) * dt; th += dt; } }
      var r = b * th, a = A0 + dir * (th - 1.3 * Math.PI); out.push({ g: g, x: x, px: CORE[0] + r * Math.cos(a) / s, py: CORE[1] + r * Math.sin(a) / s }); }); });
    return out;
  }

  /* --- the four point marks: the shape carries the meaning, colour only helps (filled, half-filled, outline; to review = a warm double ring) --- */
  /* ways to keep the points clear on the bright (story on) picture, for John to compare (25 Dec, mock only): ?look=glow|dim|glowdim, ?focus=<topic 1-8 or s> */
  var LOOK = (location.search.match(/[?&]look=(\w+)/) || [])[1] || '', FOCUS = (location.search.match(/[?&]focus=(\w+)/) || [])[1] || '';
  function mark(ctx, x, y, R, state, due) {
    if (/glow/.test(LOOK)) { var gl = ctx.createRadialGradient(x, y, 0, x, y, R * 3.2), gc = css('--map-glow'); gl.addColorStop(0, gc + 'CC'); gl.addColorStop(.35, gc + '55'); gl.addColorStop(1, gc + '00'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y, R * 3.2, 0, 7); ctx.fill(); }
    var on = css('--map-point'), none = css('--map-none'), warm = css('--map-due');
    ctx.save();
    ctx.lineWidth = 1.8;
    if (state === 'strong') { ctx.fillStyle = on; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); }
    else if (state === 'started') { ctx.strokeStyle = on; ctx.beginPath(); ctx.arc(x, y, R - .9, 0, 7); ctx.stroke(); ctx.fillStyle = on; ctx.beginPath(); ctx.moveTo(x, y - R); ctx.arc(x, y, R, -Math.PI / 2, Math.PI / 2, true); ctx.closePath(); ctx.fill(); }
    else { ctx.strokeStyle = none; ctx.beginPath(); ctx.arc(x, y, R - .9, 0, 7); ctx.stroke(); }
    if (due) { ctx.strokeStyle = warm; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, R + 3.5, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, R + 6.5, 0, 7); ctx.stroke(); }
    ctx.restore();
  }
  function keyHTML(story) {
    var w = story ? 'Main-sequence' : 'Strong';
    function k(st, due, t) { var c = document.createElement('canvas'), d = Math.min(2, devicePixelRatio || 1); c.width = c.height = 26 * d; c.style.width = c.style.height = '26px'; var g = c.getContext('2d'); g.scale(d, d); mark(g, 13, 13, 5.5, st, due); return '<span class="gm-k"><img src="' + c.toDataURL() + '" width="26" height="26" alt="">' + esc(t) + '</span>'; }
    return [['strong', false, w], ['started', false, 'Started'], ['none', false, 'Not started'], ['strong', true, 'To review']].map(function (r) { return k(r[0], r[1], r[2]); }).join('');
  }

  function draw(box, view, data) {
    last = [box, view, data];
    var W = box.clientWidth, H = box.clientHeight; if (!W || !H) return;
    var root = box.querySelector('.gm'); if (!root) { root = document.createElement('div'); root.className = 'gm'; root.innerHTML = '<canvas></canvas><div class="gm-o"></div>'; box.appendChild(root); }
    var cv = root.querySelector('canvas'), ov = root.querySelector('.gm-o'), dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    var ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    root.classList.toggle('story', !!view.story); root.classList.toggle('sm', W < 1000);
    /* the whole galaxy fits the box, centred on its stars */
    var XY = spots(data.topics || []), xs = [], ys = []; Object.keys(XY).forEach(function (k) { xs.push(XY[k][0]); ys.push(XY[k][1]); });
    var bx0 = Math.min.apply(null, xs) - 70, bx1 = Math.max.apply(null, xs) + 70, by0 = Math.min.apply(null, ys) - 50, by1 = Math.max.apply(null, ys) + 50;
    var s = Math.min(W / (bx1 - bx0), H / (by1 - by0)), ox = W / 2 - (bx0 + bx1) / 2 * s, oy = H / 2 - (by0 + by1) / 2 * s;
    var P = function (x, y) { return [ox + x * s, oy + y * s]; };
    ctx.fillStyle = '#03050d'; ctx.fillRect(0, 0, W, H);
    if (ready) {
      ctx.save(); if (!view.story) { try { ctx.filter = 'saturate(.3) brightness(.62)'; } catch (e) {} } else if (/dim/.test(LOOK)) { try { ctx.filter = 'brightness(.72)'; } catch (e) {} }
      ctx.drawImage(PLATE, ox, oy, IW * s, IH * s); ctx.restore();
      if (!view.story) { ctx.fillStyle = 'rgba(3,5,13,.22)'; ctx.fillRect(0, 0, W, H); }
    }
    var R = Math.max(4.5, Math.min(6.5, s * 3.6)), links = [];
    if (FOCUS && ready) { /* the pointed-at arm (or the centre) dims softly under its own stars */
      var fx = [], XY0 = spots(data.topics || []);
      if (FOCUS === 's') fx.push([CORE[0], CORE[1], 70]); else (data.topics || []).forEach(function (T) { if (String(T.t) === FOCUS) T.ideas.forEach(function (x) { var p = XY0[x.id]; if (p) fx.push([p[0], p[1], 46]); }); });
      fx.forEach(function (f) { var q = P(f[0], f[1]), rr = f[2] * s, g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], rr); g.addColorStop(0, 'rgba(3,5,13,.5)'); g.addColorStop(.6, 'rgba(3,5,13,.38)'); g.addColorStop(1, 'rgba(3,5,13,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q[0], q[1], rr, 0, 7); ctx.fill(); });
    }
    /* the topics' key ideas, each at its own spot in its painted arm */
    /* two arm stars that would touch on screen are eased apart, each half the shortfall, so both can be seen and pointed at; no other star moves */
    var SQ = {}, ids = Object.keys(XY); ids.forEach(function (k) { SQ[k] = P(XY[k][0], XY[k][1]); });
    for (var pass = 0; pass < 3; pass++) for (var i = 0; i < ids.length; i++) for (var j = i + 1; j < ids.length; j++) { var A = SQ[ids[i]], B = SQ[ids[j]], dx = B[0] - A[0], dy = B[1] - A[1], dd = Math.hypot(dx, dy) || .01, need = 2 * R + 6; if (dd < need) { var u = (need - dd) / 2 / dd; A[0] -= dx * u; A[1] -= dy * u; B[0] += dx * u; B[1] += dy * u; } }
    (data.topics || []).forEach(function (T) {
      T.ideas.forEach(function (x) { var p = XY[x.id]; if (!p) return; var q = SQ[x.id]; mark(ctx, q[0], q[1], R, x.state, x.due); links.push('<a class="gm-p" href="#map/' + T.t + '/' + x.id + '" data-id="' + x.id + '" style="left:' + q[0].toFixed(1) + 'px;top:' + q[1].toFixed(1) + 'px" aria-label="' + esc(x.name) + '"></a>'); });
    });
    /* the core's 15 stars, in a small spiral */
    var RC = Math.max(4, R * .85), DC = 2 * RC + 7, cs = coreSpots(data.skills || [], DC, s), ext = 0; cs.forEach(function (c) { ext = Math.max(ext, Math.hypot(c.px - CORE[0], c.py - CORE[1]) * s); });
    /* nothing is drawn behind the core's stars (John, 25 Dec): the spiral sits straight on the galaxy, groups told apart by small gaps */
    /* a soft band of light along the core's spiral, like a small galaxy of its own; each group is its own stretch of the band */
    (data.skills || []).forEach(function (g) { var m = cs.filter(function (c) { return c.g === g; }); if (!m.length) return;
      if (CORE_MODE === 'four') { ctx.fillStyle = 'rgba(232,236,255,.16)'; var q0 = P(m[0].cx, m[0].cy); ctx.beginPath(); ctx.arc(q0[0], q0[1], m[0].rr + RC + 5, 0, 7); ctx.fill(); return; }
      [].forEach(function (b) { /* no band round the groups (John, 25 Dec: no outlines) */ ctx.strokeStyle = 'rgba(232,236,255,' + b[1] + ')'; ctx.lineWidth = b[0]; ctx.lineCap = 'round'; ctx.beginPath(); m.forEach(function (c, i) { var q = P(c.px, c.py); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); if (m.length === 1) { var q = P(m[0].px, m[0].py); ctx.lineTo(q[0] + .1, q[1]); } ctx.stroke(); }); });
    cs.forEach(function (c) { var q = P(c.px, c.py); c.sx = q[0]; c.sy = q[1]; mark(ctx, q[0], q[1], RC, c.x.state, c.x.due); links.push('<a class="gm-p" href="#map/' + c.g.t + '/' + c.x.id + '" data-id="' + c.x.id + '" style="left:' + q[0].toFixed(1) + 'px;top:' + q[1].toFixed(1) + 'px" aria-label="' + esc(c.x.name) + '"></a>'); });
    /* names: each core group's next to its own stretch of the spiral, each topic's at the outer end of its own arm; every name takes the
       nearest spot that covers no point and no other name */
    var cc = P(CORE[0], CORE[1]), names = [];
    /* the core has one name with its count; each group's own name shows beside its stretch of the spiral when it is pointed at or chosen */
    var SK = data.skills || [], cst = 0, cof = 0, cdue = 0; SK.forEach(function (g) { cst += g.strong; cof += g.of; cdue += g.due || 0; });
    if (cs.length) { var far = 0; cs.forEach(function (c) { far = Math.max(far, Math.hypot(c.sx - cc[0], c.sy - cc[1])); }); names.push({ core: 1, x: cc[0], y: cc[1] + far, ux: 0, uy: 1, href: '#map/s1', T: { name: 'Core skills', strong: cst, of: cof, due: cdue } }); }
    var FAR = 0; cs.forEach(function (c) { FAR = Math.max(FAR, Math.hypot(c.sx - cc[0], c.sy - cc[1])); });
    var groups = SK.map(function (g) { var m = cs.filter(function (c) { return c.g === g; }), x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; m.forEach(function (c) { x0 = Math.min(x0, c.sx); y0 = Math.min(y0, c.sy); x1 = Math.max(x1, c.sx); y1 = Math.max(y1, c.sy); });
      var on = view.topic === g.t, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = mx - cc[0], dy = my - cc[1];
      return '<a class="gm-g' + (on ? ' on' : '') + (dx < 0 ? ' r' : '') + '" href="#map/' + g.t + '" style="left:' + (x0 - 10).toFixed(1) + 'px;top:' + (y0 - 10).toFixed(1) + 'px;width:' + (x1 - x0 + 20).toFixed(1) + 'px;height:' + (y1 - y0 + 20).toFixed(1) + 'px" aria-label="' + esc(g.name) + '" data-say="' + esc(g.name + ' · ' + g.strong + ' of ' + g.of + ' strong' + (g.due ? ' · ' + g.due + ' to review' : '')) + '"></a>'; }).join('');
    (data.topics || []).forEach(function (T) {
      var ps = T.ideas.map(function (x) { return XY[x.id]; }).filter(Boolean); if (!ps.length) return;
      ps.sort(function (a, b) { return b[2] - a[2]; });
      var tip = ps[0], prev = ps[Math.min(2, ps.length - 1)], dx = tip[0] - prev[0], dy = tip[1] - prev[1], dl = Math.hypot(dx, dy) || 1, q = P(tip[0], tip[1]);
      names.push({ x: q[0], y: q[1], ux: dx / dl, uy: dy / dl, href: '#map/' + T.t, T: T });
    });
    var due = 0; (data.topics || []).concat(data.skills || []).forEach(function (T) { due += T.due || 0; });
    ov.innerHTML = groups + links.join('') + names.map(function (n) { var T = n.T; return '<a class="gm-n' + (n.core ? ' gm-core' : '') + '" href="' + n.href + '"><b>' + esc(T.name) + '</b>' + (n.core ? ' ' : '') + '<span class="gm-cnt">' + T.strong + ' of ' + T.of + ' strong' + (T.due ? ' · <i>' + T.due + ' to review</i>' : '') + '</span>' + (n.core ? '<span class="gm-say"></span>' : '') + '</a>'; }).join('') +
      (due ? '<a class="gm-rev" href="#map/review"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="4" fill="currentColor"/><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>' + due + ' to review</a>' : '') + '<div class="gm-key">' + keyHTML(view.story) + '</div>';
    var b0 = root.getBoundingClientRect(), keyH = ov.querySelector('.gm-key').offsetHeight, rv = ov.querySelector('.gm-rev');
    var busy = []; if (rv) { var rr = rv.getBoundingClientRect(); busy.push([rr.left - b0.left - 6, rr.top - b0.top - 6, rr.width + 12, rr.height + 12]); }
    var DUE = {}; (data.topics || []).concat(data.skills || []).forEach(function (T) { T.ideas.forEach(function (x) { if (x.due) DUE[x.id] = 1; }); });
    var pts = []; [].forEach.call(ov.querySelectorAll('.gm-p'), function (a) { pts.push([parseFloat(a.style.left), parseFloat(a.style.top), DUE[a.dataset.id]]); });
    var hit = function (r) { var n = 0; pts.forEach(function (p) { var pad = R + (p[2] ? 11 : 7); if (p[0] > r[0] - pad && p[0] < r[0] + r[2] + pad && p[1] > r[1] - pad && p[1] < r[1] + r[3] + pad) n++; }); busy.forEach(function (q) { if (r[0] < q[0] + q[2] + 4 && q[0] < r[0] + r[2] + 4 && r[1] < q[1] + q[3] + 4 && q[1] < r[1] + r[3] + 4) n += 50; }); if (r[0] < 6 || r[1] < 6 || r[0] + r[2] > W - 6 || r[1] + r[3] > H - keyH - 6) n += 100; return n; };
    [].forEach.call(ov.querySelectorAll('.gm-n'), function (el, i) {
      if (names[i].core) { /* wide enough for any group's name, so it never grows over its neighbours when a group is pointed at */
        var sy = el.querySelector('.gm-say'), mw = el.offsetWidth; el.classList.add('says'); [].forEach.call(ov.querySelectorAll('.gm-g'), function (g) { sy.textContent = g.dataset.say; mw = Math.max(mw, el.offsetWidth); }); el.classList.remove('says'); sy.textContent = ''; el.style.width = mw + 'px'; }
      var n = names[i], w = el.offsetWidth, h = el.offsetHeight, best = null, px = -n.uy, py = n.ux;
      /* the core's name: the nearest free spot all round the core */
      /* the core's name and count: too little room beside the small spiral, so it takes the top-left corner, opposite the review link */
      if (n.core) { el.style.left = '14px'; el.style.top = '14px'; busy.push([14, 14, w, h]); return; }
      /* every spot round the arm's outer end, nearest first: the name sits as close to its own tip as it can without covering a point or a name,
         and a little ahead of the tip (along the arm, outwards) beats behind it */
      for (var rho = 0; rho <= 260; rho += 6) for (var th = 0; th < 32; th++) {
        var a = th / 32 * 2 * Math.PI, ux = Math.cos(a), uy = Math.sin(a), cx = n.x + ux * (rho + w / 2 * Math.abs(ux) + h / 2 * Math.abs(uy) + 10), cy = n.y + uy * (rho + w / 2 * Math.abs(ux) + h / 2 * Math.abs(uy) + 10);
        var r = [Math.max(6, Math.min(W - w - 6, cx - w / 2)), Math.max(6, Math.min(H - keyH - h - 6, cy - h / 2)), w, h];
        var gx = Math.max(r[0] - n.x, 0, n.x - r[0] - w), gy = Math.max(r[1] - n.y, 0, n.y - r[1] - h), sc = hit(r) * 1000 + Math.hypot(gx, gy) + (1 - (ux * n.ux + uy * n.uy)) * 12;
        if (!best || sc < best[0]) best = [sc, r];
      }
      el.style.left = best[1][0].toFixed(1) + 'px'; el.style.top = best[1][1].toFixed(1) + 'px'; busy.push(best[1]);
    });
    say();
  }
  /* pointing at a core group (or one of its stars) shows that group's name and count in the core's own name, alongside it, never in a box over the map */
  function say(g) { var c = document.querySelector('.gm-core'); if (!c) return; var d = c.querySelector('.gm-say'), on = document.querySelector('.gm-g.on'); g = g || on; if (d) d.textContent = g ? g.dataset.say : ''; c.classList.toggle('says', !!g); [].forEach.call(document.querySelectorAll('.gm-g'), function (x) { x.classList.toggle('hot', x === g); }); }
  function groupOf(el) { var g = el && el.closest && el.closest('.gm-g'); if (g) return g; var p = el && el.closest && el.closest('.gm-p'); if (!p || !/^K/.test(p.dataset.id)) return null; var t = (p.getAttribute('href').match(/#map\/(s\d)/) || [])[1]; return t ? document.querySelector('.gm-g[href="#map/' + t + '"]') : null; }
  document.addEventListener('pointerover', function (e) { say(groupOf(e.target)); });
  document.addEventListener('focusin', function (e) { say(groupOf(e.target)); });
  return { draw: draw, coreSpots: coreSpots };
})();
