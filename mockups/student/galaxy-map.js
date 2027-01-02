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
  function plate() { if (!PLATE.src) PLATE.src = HERE + '../lightkeeper/img/plate-lit.webp'; }     // fetched when the Map is opened, or once the page has been open a little while
  setTimeout(plate, 4000);
  var ARMS = window.LK_LAYOUT ? LK_LAYOUT.ARMS : [], XYC = {};
  var SHORT = { 1: 'Forces', 2: 'Electricity', 3: 'Waves', 4: 'Energy', 5: 'Matter', 6: 'Magnetism', 7: 'Radioactivity', 8: 'Astrophysics' }; /* the plinth plaques' names */
  /* the eight arm shapes (28 Dec, corrected 30 Dec): John drew them himself on arm-edit.html (his text: tools/galaxy/edit/john-2026-12-30.txt, before that john-2026-12-28.txt; the shapes before: img/arm-outlines-v6.webp). ONE file, img/arm-outlines.webp, R = arm number x 28, B = how much of the pixel is arm (soft edges).
     Pointing at an arm and lighting it both read it, so a correction to that file changes every use at once.
     HOV = how a pointed-at arm is lit, on trial: 1 others darker and greyer, 2 the same plus a soft edge glow, 3 only the arm brightens;
     0 = the radial dimming in use before; 4 = nothing dims or brightens, only the arm's border appears (John, 28 Dec: "maybe nothing happens on hover,
     just the border of the arm appears"), the live default. Phones keep their tap lighting whatever this is. */
  var EW = 2.2, HOV = +((location.search.match(/[?&]hover=([0-4])/) || [])[1] || 4), OUT = null, CUT = {};
  function outlines() { if (OUT) return OUT; OUT = { ready: false }; var im = new Image();
    im.onload = function () { var c = document.createElement('canvas'); c.width = IW; c.height = IH; var g = c.getContext('2d'); g.drawImage(im, 0, 0, IW, IH); var d = g.getImageData(0, 0, IW, IH).data, n = IW * IH;
      OUT.lab = new Uint8Array(n); OUT.a = new Uint8Array(n); for (var i = 0; i < n; i++) { OUT.lab[i] = Math.round(d[4 * i] / 28); OUT.a[i] = d[4 * i + 2]; } OUT.ready = true; CUT = {}; if (last) draw.apply(null, last); };
    im.src = HERE + '../lightkeeper/img/arm-outlines.webp?v=john2'; return OUT; }
  /* one arm's border, drawn as a light line with a dark rim either side so it shows by lightness on bright and dark parts alike (John is colourblind) */
  function armEdge(t) { var k = 'e' + t; if (CUT[k]) return CUT[k]; var m = document.createElement('canvas'); m.width = IW; m.height = IH; var mg = m.getContext('2d'), M = mg.createImageData(IW, IH), d = M.data;
    for (var i = 0, n = IW * IH; i < n; i++) { d[4 * i] = d[4 * i + 1] = d[4 * i + 2] = 255; d[4 * i + 3] = OUT.lab[i] === t ? OUT.a[i] : 0; } mg.putImageData(M, 0, 0);
    var b = document.createElement('canvas'); b.width = IW; b.height = IH; var g = b.getContext('2d'); try { g.filter = 'blur(' + EW + 'px)'; } catch (e) {} g.drawImage(m, 0, 0); g.filter = 'none';
    var B = g.getImageData(0, 0, IW, IH), q = B.data; for (var j = 0; j < IW * IH; j++) { var a = q[4 * j + 3], v = 1 - Math.abs(a - 128) / 76; q[4 * j] = q[4 * j + 1] = q[4 * j + 2] = 255; q[4 * j + 3] = v > 0 ? Math.min(255, v * 400) : 0; } g.putImageData(B, 0, 0); return (CUT[k] = b); }
  /* one arm cut out of the painting, with its soft edge */
  function armCut(t) { if (CUT[t]) return CUT[t]; var m = document.createElement('canvas'); m.width = IW; m.height = IH; var mg = m.getContext('2d'), M = mg.createImageData(IW, IH), d = M.data;
    for (var i = 0, n = IW * IH; i < n; i++) { d[4 * i] = d[4 * i + 1] = d[4 * i + 2] = 255; d[4 * i + 3] = OUT.lab[i] === t ? OUT.a[i] : 0; } mg.putImageData(M, 0, 0);
    /* the shape's own edge, softened a little more so no pixel steps show when the Map is drawn larger than the file; the painting inside stays sharp */
    var c = document.createElement('canvas'); c.width = IW; c.height = IH; var g = c.getContext('2d'); try { g.filter = 'blur(1.6px)'; } catch (e) {} g.drawImage(m, 0, 0); g.filter = 'none';
    g.globalCompositeOperation = 'source-in'; g.drawImage(PLATE, 0, 0, IW, IH); return (CUT[t] = c); }
  function armOf(r, x, y) { if (!OUT || !OUT.ready || !r._inv || !r._arms) return -1; var q = r._inv(x, y), ix = Math.round(q[0]), iy = Math.round(q[1]); if (ix < 0 || iy < 0 || ix >= IW || iy >= IH) return 0; var i = iy * IW + ix; return OUT.a[i] > 60 ? OUT.lab[i] : 0; }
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
  /* D = the gap between two core stars' centres on screen, so they stay apart at every size. The core is one tight spiral, a group after another with a small gap (John chose it, 25 Dec) */
  function coreSpots(groups, D, s) {
    var out = [], dir = turnSign();
    /* an even spiral (Archimedean): each turn one star-gap further out, stars one gap apart along it, groups 1.8 gaps apart */
    var b = 1.25 * D / (2 * Math.PI), th = 1.3 * Math.PI, A0 = -2.2, d = 0;
    groups.forEach(function (g, k) { g.ideas.forEach(function (x, j) { var want = (j || !k) ? D : 1.8 * D; if (out.length) { var moved = 0; while (moved < want) { var r = b * th, dt = .01; moved += Math.hypot(b, r) * dt; th += dt; } }
      var r = b * th, a = A0 + dir * (th - 1.3 * Math.PI); out.push({ g: g, x: x, px: CORE[0] + r * Math.cos(a) / s, py: CORE[1] + r * Math.sin(a) / s }); }); });
    return out;
  }

  /* --- the four point marks: the shape carries the meaning, colour only helps (filled, half-filled, outline; to review = a warm double ring) --- */
  /* ?focus=<topic 1-8 or s> starts with that part dimmed (for pictures) */
  var FOCUS = (location.search.match(/[?&]focus=(\w+)/) || [])[1] || '';
  function mark(ctx, x, y, R, state, due) {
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
    var w = story ? 'Main-sequence' : 'Strong'; /* the stage names with story on, Strong with it off (John, 22 Dec); the counts say the same */
    function k(st, due, t) { var c = document.createElement('canvas'), d = Math.min(2, devicePixelRatio || 1); c.width = c.height = 26 * d; c.style.width = c.style.height = '26px'; var g = c.getContext('2d'); g.scale(d, d); mark(g, 13, 13, 5.5, st, due); return '<span class="gm-k"><img src="' + c.toDataURL() + '" width="26" height="26" alt="">' + esc(t) + '</span>'; }
    return [['strong', false, w], ['started', false, 'Started'], ['none', false, 'Not started'], ['strong', true, 'To review']].map(function (r) { return k(r[0], r[1], r[2]); }).join('');
  }

  /** The same four marks as the stars', small, for a name. */
  function markSVG(x) { return '<svg class="gm-m" viewBox="0 0 20 20" aria-hidden="true">' + (x.due ? '<circle class="r" cx="10" cy="10" r="6.5"/><circle class="r" cx="10" cy="10" r="9"/>' : '') + '<circle class="o" cx="10" cy="10" r="4.500"/>' + (x.state === 'strong' ? '<circle class="f" cx="10" cy="10" r="4.500"/>' : x.state === 'started' ? '<path class="f" d="M10 5.500a4.500 4.500 0 0 0 0 9z"/>' : '') + '</svg>'; }
  function draw(box, view, data) { plate(); outlines();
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
    var HF = H - (W < 600 || H < 450 ? 108 : 0), s = Math.min(W / (bx1 - bx0), HF / (by1 - by0)), ox = W / 2 - (bx0 + bx1) / 2 * s, oy = HF / 2 - (by0 + by1) / 2 * s;
    var P = function (x, y) { return [ox + x * s, oy + y * s]; }, links = [];
    /* phones (under 600 px wide): the whole galaxy is turned a quarter so it fills the tall screen; names are the short topic names,
       and the arm tapped is named with its count in one bar at the bottom, with Open (28 Dec, on trial) */
    var PH = W < 600 || H < 450, TW = null; root.classList.toggle('ph', PH); root.classList.toggle('foc', !!view.topic);
    if (PH && !view.topic && H > W * 1.1) { var bcx = (bx0 + bx1) / 2, bcy = (by0 + by1) / 2, kw = Math.min(W / (by1 - by0), (H - 44 - 64) / (bx1 - bx0));
      TW = { cx: bcx, cy: bcy, th: Math.PI / 2, k: kw, wc: W / 2, hc: (H - 44 - 64) / 2 + 8, whole: 1 }; s = kw;
      P = function (x, y) { return [TW.wc - (y - bcy) * kw, TW.hc + (x - bcx) * kw]; }; }
    var R = Math.max(4.5, Math.min(6.5, s * 3.6));
    /* a chosen topic: the galaxy turns so its arm stands upright, first key idea at the top, and zooms in on it, room left either side for
       the names of its key ideas; the other arms stay in view, faded */
    var FT = /^[1-8]$/.test(String(view.topic || '')) ? String(view.topic) : '', TF = TW, sk = s;
    if (FT) { var fT = (data.topics || []).filter(function (T) { return String(T.t) === FT; })[0], fp = fT ? fT.ideas.map(function (x) { return XY[x.id]; }).filter(Boolean) : [];
      if (fp.length > 1) { fp.sort(function (a, b) { return a[2] - b[2]; });
        var fcx = 0, fcy = 0; fp.forEach(function (q) { fcx += q[0] / fp.length; fcy += q[1] / fp.length; });
        /* the arm runs down the page, first key idea at the top, as it is read (John, 25 Dec) */
        var th = Math.PI / 2 - Math.atan2(fp[fp.length - 1][1] - fp[0][1], fp[fp.length - 1][0] - fp[0][0]), co = Math.cos(th), si = Math.sin(th), rx0 = 1e9, rx1 = -1e9, ry0 = 1e9, ry1 = -1e9;
        fp.forEach(function (q) { var dx = q[0] - fcx, dy = q[1] - fcy, rx = dx * co - dy * si, ry = dx * si + dy * co; rx0 = Math.min(rx0, rx); rx1 = Math.max(rx1, rx); ry0 = Math.min(ry0, ry); ry1 = Math.max(ry1, ry); });
        /* the arm and the column of names to its right are centred together; on narrow (tablet) boxes the arm keeps a fair size */
        var mc = document.createElement('canvas').getContext('2d'); mc.font = '700 16px ' + (css('--font-body') || 'sans-serif'); var LW = 0; fT.ideas.forEach(function (x) { LW = Math.max(LW, mc.measureText(x.name).width + 20); }); LW = Math.min(LW, 300);
        var k = Math.min((H - 60 - 150) / Math.max(1, ry1 - ry0), Math.max(W - 2 * 270, W * .18) / Math.max(1, rx1 - rx0), Math.max(W * .12, W - 94 - LW) / Math.max(1, rx1 - rx0), s * 2.6), hc = (H - 60) / 2 + 18 - (ry0 + ry1) / 2 * k;
        var wc = Math.max(30, (W - ((rx1 - rx0) * k + 34 + LW)) / 2) - rx0 * k;
        TF = { cx: fcx, cy: fcy, th: th, k: k, wc: wc, hc: hc }; sk = k;
        P = function (x, y) { var dx = x - fcx, dy = y - fcy; return [wc + (dx * co - dy * si) * k, hc + (dx * si + dy * co) * k]; };
      } else FT = ''; }
    /* a chosen core skill group: the view zooms into the core, centred on that group, and names each of its stars */
    var FG = /^s[1-4]$/.test(String(view.topic || '')) ? String(view.topic) : '', FOC = FT || FG;
    if (FG) { var RCb = Math.max(4, R * .85), cg = coreSpots(data.skills || [], 2 * RCb + 7, s).filter(function (c) { return c.g.t === FG; });
      if (cg.length) { var gx = 0, gy = 0; cg.forEach(function (c) { gx += c.px / cg.length; gy += c.py / cg.length; });
        var kg = s * 4.2, wg = W / 2, hg = (H - 60) / 2 + 18;
        TF = { cx: gx, cy: gy, th: 0, k: kg, wc: wg, hc: hg };
        P = function (x, y) { return [wg + (x - gx) * kg, hg + (y - gy) * kg]; };
      } else FG = FOC = ''; }
    var MK = []; /* every mark, drawn by paint() over the picture */
    /* the topics' key ideas, each at its own spot in its painted arm */
    /* two arm stars that would touch on screen are eased apart, each half the shortfall, so both can be seen and pointed at; no other star moves */
    var SQ = {}, ids = Object.keys(XY); ids.forEach(function (k) { SQ[k] = P(XY[k][0], XY[k][1]); });
    for (var pass = 0; pass < 3; pass++) for (var i = 0; i < ids.length; i++) for (var j = i + 1; j < ids.length; j++) { var A = SQ[ids[i]], B = SQ[ids[j]], dx = B[0] - A[0], dy = B[1] - A[1], dd = Math.hypot(dx, dy) || .01, need = 2 * R + 6; if (dd < need) { var u = (need - dd) / 2 / dd; A[0] -= dx * u; A[1] -= dy * u; B[0] += dx * u; B[1] += dy * u; } }
    (data.topics || []).forEach(function (T) {
      T.ideas.forEach(function (x) { var p = XY[x.id]; if (!p) return; var q = SQ[x.id]; MK.push([q[0], q[1], R, x.state, x.due, String(T.t)]); links.push('<a class="gm-p' + (FOC && String(T.t) !== FT ? ' far' : '') + '" href="#map/' + T.t + '/' + x.id + '" data-id="' + x.id + '" style="left:' + q[0].toFixed(1) + 'px;top:' + q[1].toFixed(1) + 'px" tabindex="-1" aria-label="' + esc(x.name) + '"></a>'); });
    });
    /* the core's 15 stars, in a small spiral */
    var RC = Math.max(4, R * .85), DC = 2 * RC + 7, cs = coreSpots(data.skills || [], DC, sk), ext = 0; cs.forEach(function (c) { ext = Math.max(ext, Math.hypot(c.px - CORE[0], c.py - CORE[1]) * sk); });
    cs.forEach(function (c) { var q = P(c.px, c.py); c.sx = q[0]; c.sy = q[1]; MK.push([q[0], q[1], RC, c.x.state, c.x.due, 's', c.g.t]); links.push('<a class="gm-p' + (FOC && c.g.t !== FG ? ' far' : '') + '" href="#map/' + c.g.t + '/' + c.x.id + '" data-id="' + c.x.id + '" style="left:' + q[0].toFixed(1) + 'px;top:' + q[1].toFixed(1) + 'px" tabindex="-1" aria-label="' + esc(c.x.name) + '"></a>'); });
    /* names: each core group's next to its own stretch of the spiral, each topic's at the outer end of its own arm; every name takes the
       nearest spot that covers no point and no other name */
    var cc = P(CORE[0], CORE[1]), names = [];
    /* the core has one name with its count; each group's own name shows beside its stretch of the spiral when it is pointed at or chosen */
    var SW = view.story ? 'main-sequence' : 'strong', SK = data.skills || [], cst = 0, cof = 0, cdue = 0; SK.forEach(function (g) { cst += g.strong; cof += g.of; cdue += g.due || 0; });
    if (cs.length && PH && !FOC) names.push({ x: cc[0], y: cc[1], ux: -1, uy: 0, href: '#map/s1', T: { name: 'Core skills', t: 's' } });
    if (cs.length && !FT && !PH) { var far = 0; cs.forEach(function (c) { far = Math.max(far, Math.hypot(c.sx - cc[0], c.sy - cc[1])); }); names.push({ core: 1, x: cc[0], y: cc[1] + far, ux: 0, uy: 1, href: '#map/s1', T: { name: 'Core skills', strong: cst, of: cof, due: cdue } }); }
    var FAR = 0; cs.forEach(function (c) { FAR = Math.max(FAR, Math.hypot(c.sx - cc[0], c.sy - cc[1])); });
    var groups = SK.map(function (g) { var m = cs.filter(function (c) { return c.g === g; }), x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; m.forEach(function (c) { x0 = Math.min(x0, c.sx); y0 = Math.min(y0, c.sy); x1 = Math.max(x1, c.sx); y1 = Math.max(y1, c.sy); });
      var on = view.topic === g.t, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = mx - cc[0], dy = my - cc[1];
      return '<a class="gm-g' + (on ? ' on' : '') + (dx < 0 ? ' r' : '') + '" href="#map/' + g.t + '" style="left:' + (x0 - 10).toFixed(1) + 'px;top:' + (y0 - 10).toFixed(1) + 'px;width:' + (x1 - x0 + 20).toFixed(1) + 'px;height:' + (y1 - y0 + 20).toFixed(1) + 'px"' + (FOC && !on ? ' tabindex="-1"' : '') + ' aria-label="' + esc(g.name) + '" data-say="' + esc(g.name + ' · ' + g.strong + ' of ' + g.of + ' ' + SW + (g.due ? ' · ' + g.due + ' to review' : '')) + '"></a>'; }).join('');
    (data.topics || []).forEach(function (T) {
      if (FOC && String(T.t) !== FT) return;
      var ps = T.ideas.map(function (x) { return XY[x.id]; }).filter(Boolean); if (!ps.length) return;
      ps.sort(function (a, b) { return b[2] - a[2]; });
      var tip = ps[0], prev = ps[Math.min(2, ps.length - 1)], dx = tip[0] - prev[0], dy = tip[1] - prev[1], dl = Math.hypot(dx, dy) || 1, q = P(tip[0], tip[1]);
      names.push({ x: q[0], y: q[1], ux: dx / dl, uy: dy / dl, href: '#map/' + T.t, T: T });
    });
    var due = 0; (data.topics || []).concat(data.skills || []).forEach(function (T) { due += T.due || 0; });
    /* on a chosen arm every key idea is named beside its own point, so the arm reads like the list in the panel */
    var LB = FT ? fT.ideas.filter(function (x) { return SQ[x.id]; }).map(function (x) { return { x: x, q: SQ[x.id] }; }) : FG ? cs.filter(function (c) { return c.g.t === FG; }).map(function (c) { return { x: c.x, q: [c.sx, c.sy] }; }) : [];
    var lbl = LB.map(function (L) { return '<a class="gm-l' + (FT ? ' col' : '') + (L.x.id === view.idea ? ' on" aria-current="true' : '') + '" href="#map/' + FOC + '/' + L.x.id + '" data-id="' + L.x.id + '">' + (FT ? markSVG(L.x) : '') + esc(L.x.name) + '</a>'; }).join('');
    ov.innerHTML = links.join('') + names.map(function (n) { var T = n.T; if (PH && !FT) return '<a class="gm-n short" data-t="' + T.t + '" href="' + n.href + '"><b>' + esc(SHORT[T.t] || T.name) + '</b></a>'; return '<a class="gm-n' + (n.core ? ' gm-core' : '') + '" href="' + n.href + '"><b>' + esc(T.name) + '</b>' + (n.core ? ' ' : '') + '<span class="gm-cnt">' + T.strong + ' of ' + T.of + ' ' + SW + (T.due ? ' · <i>' + T.due + ' to review</i>' : '') + '</span><span class="gm-say"></span></a>'; }).join('') + groups + lbl +
      (due ? '<a class="gm-rev" href="#map/review"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="4" fill="currentColor"/><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>' + due + ' to review</a>' : '') + (PH && !FOC ? '<div class="gm-cap" hidden></div>' : '') + '<div class="gm-key">' + (PH || FOC || (data.topics || []).some(function (T) { return T.started || T.strong; }) ? '' : '<span class="gm-k">Each arm is a topic and each star a key idea</span>') + keyHTML(view.story) + '</div>';
    var b0 = root.getBoundingClientRect(), keyH = ov.querySelector('.gm-key').offsetHeight, rv = ov.querySelector('.gm-rev');
    var busy = []; if (rv) { var rr = rv.getBoundingClientRect(); busy.push([rr.left - b0.left - 6, rr.top - b0.top - 6, rr.width + 12, rr.height + 12]); }
    var DUE = {}; (data.topics || []).concat(data.skills || []).forEach(function (T) { T.ideas.forEach(function (x) { if (x.due) DUE[x.id] = 1; }); });
    var pts = []; [].forEach.call(ov.querySelectorAll('.gm-p'), function (a) { pts.push([parseFloat(a.style.left), parseFloat(a.style.top), DUE[a.dataset.id]]); });
    var hit = function (r) { var n = 0; pts.forEach(function (p) { var pad = R + (p[2] ? 11 : 3); if (p[0] > r[0] - pad && p[0] < r[0] + r[2] + pad && p[1] > r[1] - pad && p[1] < r[1] + r[3] + pad) n++; }); busy.forEach(function (q) { if (r[0] < q[0] + q[2] + 4 && q[0] < r[0] + r[2] + 4 && r[1] < q[1] + q[3] + 4 && q[1] < r[1] + r[3] + 4) n += 50; }); if (r[0] < 6 || r[1] < 6 || r[0] + r[2] > W - 6 || r[1] + r[3] > H - keyH - (PH && !FOC ? 66 : 0) - 6) n += 100; return n; };
    /* names are placed one by one; a name pushed far from its own arm (over 50 px) goes first on a second try, if that brings every name nearer */
    var NE = [].slice.call(ov.querySelectorAll('.gm-n')), busy0 = busy.slice(), gap = [];
    var place = function (order) { busy = busy0.slice(); gap = []; order.forEach(function (i) { var el = NE[i];
      if (names[i].core) { /* wide enough for any group's name, so it never grows when a group is pointed at; the room it may grow into
          when a core star is named ("group · star") is kept free of other names */
        var sy = el.querySelector('.gm-say'), mw = el.offsetWidth, mr; el.classList.add('says'); [].forEach.call(ov.querySelectorAll('.gm-g'), function (g) { sy.textContent = g.dataset.say; mw = Math.max(mw, el.offsetWidth); }); mr = mw; (data.skills || []).forEach(function (g) { g.ideas.forEach(function (x) { sy.textContent = g.name + ' · ' + x.name; mr = Math.max(mr, el.offsetWidth); }); }); el.classList.remove('says'); sy.textContent = ''; el.style.minWidth = mw + 'px'; el._rw = Math.ceil(mr); }

      var n = names[i], w = el.offsetWidth, h = el.offsetHeight, best = null, px = -n.uy, py = n.ux;
      /* the core's name: the nearest free spot all round the core */
      /* the core's name and count: too little room beside the small spiral, so it takes the top-left corner, opposite the review link */
      /* phones: the core's short name takes the top-left corner, as the laptop Map's core name does */
      if (PH && !FOC && n.T.t === 's') { el.style.left = '10px'; el.style.top = '10px'; busy.push([10, 10, w, h]); gap[i] = 0; return; }
      if (n.core) { el.style.left = '14px'; el.style.top = '14px'; busy.push([14, 14, Math.max(w, el._rw || 0), h]); gap[i] = 0; return; }
      /* every spot round the arm's outer end, nearest first: the name sits as close to its own tip as it can without covering a point or a name,
         and a little ahead of the tip (along the arm, outwards) beats behind it */
      var alt = null; el._lead = null;
      for (var rho = 0; rho <= 260; rho += 6) for (var th = 0; th < 32; th++) {
        var a = th / 32 * 2 * Math.PI, ux = Math.cos(a), uy = Math.sin(a), cx = n.x + ux * (rho + w / 2 * Math.abs(ux) + h / 2 * Math.abs(uy) + 10), cy = n.y + uy * (rho + w / 2 * Math.abs(ux) + h / 2 * Math.abs(uy) + 10);
        var r = [Math.max(6, Math.min(W - w - 6, cx - w / 2)), Math.max(6, Math.min(H - keyH - h - 6, cy - h / 2)), w, h];
        var gx = Math.max(r[0] - n.x, 0, n.x - r[0] - w), gy = Math.max(r[1] - n.y, 0, n.y - r[1] - h), sc = hit(r) * (PH ? 4000 : 1000) + Math.hypot(gx, gy) + (1 - (ux * n.ux + uy * n.uy)) * 12;
        /* phones: a name must sit nearer its own arm's stars than any other's, or it reads as the wrong arm's name */
        if (PH && !FOC) { var dO = 1e9, dX = 1e9, own = String(n.T.t); MK.forEach(function (m) { var ex = Math.max(r[0] - m[0], 0, m[0] - r[0] - w), ey = Math.max(r[1] - m[1], 0, m[1] - r[1] - h), d = Math.hypot(ex, ey); if (m[5] === own) dO = Math.min(dO, d); else dX = Math.min(dX, d); });
          /* where no spot by its own stars is free, the name may stand in clear sky away from every other arm, joined to its arm's end by a faint line */
          var s2 = hit(r) * 4000 + Math.hypot(gx, gy) + (dX < 24 ? 1500 : 0); if (!alt || s2 < alt[0]) alt = [s2, r, Math.hypot(gx, gy)];
          if (dX < dO + 2) sc += 1500 + (dO + 2 - dX) * 6; }
        if (!best || sc < best[0]) best = [sc, r, Math.hypot(gx, gy)];
      }
      if (alt && best[0] >= 1500 && alt[0] < 1500) { best = alt; el._lead = [n.x, n.y]; }
      el.style.left = best[1][0].toFixed(1) + 'px'; el.style.top = best[1][1].toFixed(1) + 'px'; busy.push(best[1]); gap[i] = best[2] + (best[0] >= 1000 ? 999 : 0);
    }); return gap.reduce(function (a, b) { return Math.max(a, b); }, 0); };
    var ord = NE.map(function (e, i) { return i; }), worst = place(ord);
    if (worst > 50) { var fr = ord.filter(function (i) { return gap[i] > 50; }), ord2 = fr.concat(ord.filter(function (i) { return gap[i] <= 50; })), w2 = place(ord2); if (w2 >= worst) place(ord); }
    NE.forEach(function (el) { if (!el._lead) return; var L = el._lead, x0 = el.offsetLeft, y0 = el.offsetTop, ex = Math.max(x0, Math.min(x0 + el.offsetWidth, L[0])), ey = Math.max(y0, Math.min(y0 + el.offsetHeight, L[1])), dx = L[0] - ex, dy = L[1] - ey, d = Math.hypot(dx, dy) - R - 3; if (d < 4) return;
      var ln = document.createElement('i'); ln.className = 'gm-lead'; ln.style.left = ex + 'px'; ln.style.top = ey + 'px'; ln.style.width = d + 'px'; ln.style.transform = 'rotate(' + Math.atan2(dy, dx) + 'rad)'; ov.insertBefore(ln, ov.firstChild); });
    /* the names on a chosen arm only keep clear of that arm's own points (the faded arms behind may sit under a name) */
    var own = LB.map(function (L) { return [L.q[0], L.q[1], L.x.due]; }).concat(FG ? [] : cs.map(function (c) { return [c.sx, c.sy, c.x.due]; }));
    var hitL = function (r) { var n = 0; own.forEach(function (p) { var pad = R + (p[2] ? 10 : 5); if (p[0] > r[0] - pad && p[0] < r[0] + r[2] + pad && p[1] > r[1] - pad && p[1] < r[1] + r[3] + pad) n++; }); busy.forEach(function (q) { if (r[0] < q[0] + q[2] + 3 && q[0] < r[0] + r[2] + 3 && r[1] < q[1] + q[3] + 3 && q[1] < r[1] + r[3] + 3) n += 50; }); if (r[0] < 6 || r[1] < 6 || r[0] + r[2] > W - 6 || r[1] + r[3] > H - keyH - (PH && !FOC ? 66 : 0) - 6) n += 100; return n; };
    /* each key idea's name: right of its point or left of it, nudged up or down, whichever covers nothing and sits nearest */
    /* a chosen topic: its name at the top, then every key idea's name in one column to the right of the arm, in order, each joined to its own point */
    if (FT) { var CX = 0; LB.forEach(function (L) { CX = Math.max(CX, L.q[0]); }); CX += R + 22;
      var EL = [].slice.call(ov.querySelectorAll('.gm-l')), TN = ov.querySelector('.gm-n:not(.gm-core)'), lim = H - keyH - 8;
      EL.forEach(function (el) { el.style.maxWidth = Math.max(140, W - CX - 12) + 'px'; });
      var HS = EL.map(function (el) { return el.offsetHeight; }), YS = LB.map(function (L, i) { return L.q[1] - HS[i] / 2; }), top0 = 8;
      if (TN) { TN.classList.add('gm-head'); var tw = TN.offsetWidth, th = TN.offsetHeight; if (rv) { var rb = rv.getBoundingClientRect(); if (CX + tw > rb.left - b0.left - 8) top0 = rb.bottom - b0.top + 8; } top0 += th + 12; }
      /* evenly spaced, centred on the arm's own stars (John, 2 Jan 2027: even spacing, and no lines across to the stars; each name carries its star's mark instead) */
      var sum = 0, fit = function () { sum = 0; HS.forEach(function (h) { sum += h; }); return YS.length > 1 ? (lim - top0 - sum) / (YS.length - 1) : 0; }, g = fit();
      if (g < 3) { EL.forEach(function (el) { el.classList.add('tight'); }); HS = EL.map(function (el) { return el.offsetHeight; }); g = fit(); } g = Math.min(g, 22);
      var mid = LB.length ? (LB[0].q[1] + LB[LB.length - 1].q[1]) / 2 : 0, all = sum + g * (YS.length - 1), y = Math.max(top0, Math.min(lim - all, mid - all / 2));
      EL.forEach(function (el, i) { YS[i] = y; el.style.left = CX.toFixed(1) + 'px'; el.style.top = y.toFixed(1) + 'px'; y += HS[i] + g; });
      if (TN) { TN.style.left = CX.toFixed(1) + 'px'; TN.style.top = Math.max(6, (YS.length ? Math.min(YS[0], top0) : top0) - TN.offsetHeight - 12).toFixed(1) + 'px'; }
    } else [].forEach.call(ov.querySelectorAll('.gm-l'), function (el, i) {
      var q = LB[i].q, w = el.offsetWidth, h = el.offsetHeight, best = null;
      [0, -1, 1, -2, 2].forEach(function (v) { [1, -1].forEach(function (side) { [0, 1].forEach(function (far) {
        var x = side > 0 ? q[0] + R + 7 + far * 10 : q[0] - R - 7 - far * 10 - w, y = q[1] - h / 2 + v * 8, r = [x, y, w, h];
        /* another point as near the name as its own would make it unclear which star it names */
        var amb = 0; own.forEach(function (p) { if (p[0] === q[0] && p[1] === q[1]) return; var dx = Math.max(r[0] - p[0], 0, p[0] - r[0] - r[2]), dy = Math.max(r[1] - p[1], 0, p[1] - r[1] - r[3]); if (Math.hypot(dx, dy) < R + 14) amb++; });
        var sc = hitL(r) * 1000 + amb * 400 + Math.abs(v) * 8 + far * 25 + (side < 0 ? 2 : 0); if (!best || sc < best[0]) best = [sc, r]; }); }); });
      el.style.left = best[1][0].toFixed(1) + 'px'; el.style.top = best[1][1].toFixed(1) + 'px'; busy.push(best[1]);
    });
    /* the picture, then every mark. Pointing at an arm (or the core) dims the painting softly under that arm's stars only, so they show
       clearly on the bright picture while the rest of the galaxy keeps its colour (John's idea, 25 Dec); a chosen topic stays dimmed */
    var dim = css('--map-dim') || '#03050d', CR = ext + 3 * DC;
    /* the picture (or one arm cut from it) where the view puts it: straight, or turned */
    /* phones: the core, cut from the painting with a soft round edge, to light it as an arm is lit */
    function coreCut() { var rr = (CR * 1.5) / s; if (CUT.core && CUT.core.rr === rr) return CUT.core; var c = document.createElement('canvas'); c.width = IW; c.height = IH; var g = c.getContext('2d');
      var gr = g.createRadialGradient(CORE[0], CORE[1], 0, CORE[0], CORE[1], rr); gr.addColorStop(0, '#fff'); gr.addColorStop(.7, '#fff'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, IW, IH);
      g.globalCompositeOperation = 'source-in'; g.drawImage(PLATE, 0, 0, IW, IH); c.rr = rr; return (CUT.core = c); }
    function pic(img) { if (TF) { ctx.save(); ctx.translate(TF.wc, TF.hc); ctx.scale(TF.k, TF.k); ctx.rotate(TF.th); ctx.translate(-TF.cx, -TF.cy); ctx.drawImage(img, 0, 0, IW, IH); ctx.restore(); } else ctx.drawImage(img, ox, oy, IW * s, IH * s); }
    function paint(f) {
      ctx.fillStyle = '#03050d'; ctx.fillRect(0, 0, W, H);
      if (ready) {
        /* story on, before the shutters open: the galaxy is a colourless chart; its colour is kept for the moment they open */
        var BW = view.story && !view.shutters;
        var LIT = ((HOV && HOV < 4) || PH) && f && (f !== 's' || (PH && !FOC)) && (!TF || TF.whole) && OUT && OUT.ready ? (f === 's' ? 's' : +f) : 0, HV = HOV && HOV < 4 ? HOV : 1, base = BW ? 'grayscale(1) brightness(.55) contrast(1.15)' : !view.story ? 'saturate(.34) brightness(.74)' : '';
        ctx.save(); try { ctx.filter = LIT && HV < 3 ? (BW ? 'grayscale(1) brightness(.3)' : 'saturate(.25) brightness(.42)') : base || 'none'; } catch (e) {}
        /* behind a turned picture: the same picture, blurred and darker, filling the whole box, so no straight edge or black corner shows */
        if (TF && !TF.whole) { ctx.save(); try { ctx.filter = 'blur(14px) brightness(.5) ' + (BW ? 'grayscale(1)' : 'saturate(.7)'); } catch (e) {} var bk = Math.hypot(W, H) / Math.min(IW, IH) * 1.1; ctx.translate(W / 2, H / 2); ctx.scale(bk, bk); ctx.rotate(TF.th); ctx.translate(-IW / 2, -IH / 2); ctx.drawImage(PLATE, 0, 0, IW, IH); ctx.restore(); }
        pic(TF && !TF.whole ? soft() : PLATE); ctx.restore();
        if (!view.story && !LIT) { ctx.globalAlpha = .14; ctx.fillStyle = dim; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
        /* the pointed-at arm, lit by brightness (John is colourblind): full colour and a little brighter, over the darkened rest (1, 2) or the usual picture (3) */
        if (LIT) { ctx.save(); try { ctx.filter = BW ? 'grayscale(1) brightness(' + (HV < 3 ? '.85' : '1') + ')' : 'brightness(' + (HV < 3 ? (view.story ? 1.12 : 1.05) : 1.15) + ')' + (HV === 3 && !view.story ? ' saturate(.6)' : ''); } catch (e) {}
          if (HV === 2) { ctx.shadowColor = 'rgba(235,240,255,.75)'; ctx.shadowBlur = 32 * s; pic(LIT === 's' ? coreCut() : armCut(LIT)); ctx.shadowBlur = 0; ctx.shadowColor = 'transparent'; }
          pic(LIT === 's' ? coreCut() : armCut(LIT));
          if (HV === 3) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .45; pic(LIT === 's' ? coreCut() : armCut(LIT)); }
          ctx.restore(); }
      }
      /* story on: the painting's white centre would swallow the core's pale stars, so it is softened a little there, fading out
         long before the arms (no edge, nothing that reads as a shape) */
      if (view.story && ready && (!f || (HOV === 4 && !PH) || (HOV && HOV < 4 && f !== 's'))) { var rg = ctx.createRadialGradient(cc[0], cc[1], 0, cc[0], cc[1], CR * 1.6); rg.addColorStop(0, hexA(dim, .38)); rg.addColorStop(.5, hexA(dim, .22)); rg.addColorStop(1, hexA(dim, 0)); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(cc[0], cc[1], CR * 1.6, 0, 7); ctx.fill(); }
      /* the border only (4): drawn over the untouched picture, under the stars */
      if (HOV === 4 && !PH && f && ready && !FOC && (!TF || TF.whole) && OUT && OUT.ready) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.95)'; ctx.shadowBlur = 5;
        if (f === 's') { ctx.beginPath(); ctx.arc(cc[0], cc[1], CR * .95, 0, 7); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.stroke(); }
        else { pic(armEdge(+f)); ctx.shadowBlur = 0; pic(armEdge(+f)); } ctx.restore(); }
      if (f && ready && !(HOV && HOV < 4 && f !== 's') && !(HOV === 4 && !PH && !FOC) && !(PH && !FOC)) {
        /* a chosen core group: no shape behind its stars (it read as halos); story on, the bright centre is evenly dimmed instead */
        if (f === 's' && FG && view.story) { ctx.globalAlpha = .35; ctx.fillStyle = dim; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
        var fx = f === 's' && FG ? [] : f === 's' ? [[cc[0], cc[1], CR, .62]] : MK.filter(function (m) { return m[5] === f; }).map(function (m) { return [m[0], m[1], 58 * s, .55]; });
        fx.forEach(function (d) { var g = ctx.createRadialGradient(d[0], d[1], 0, d[0], d[1], d[2]); g.addColorStop(0, hexA(dim, d[3])); g.addColorStop(.6, hexA(dim, d[3] * .76)); g.addColorStop(1, hexA(dim, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(d[0], d[1], d[2], 0, 7); ctx.fill(); });
      }
      /* where the painting doesn't fill the box (a phone held sideways), its edges fade into the sky, so no straight edge shows */
      if (ready && !TF) { var x0 = ox, y0 = oy, x1 = ox + IW * s, y1 = oy + IH * s, fw = Math.min(56, IW * s * .12);
        [[x0 > 1, x0, 0, x0 + fw, 0], [x1 < W - 1, x1, 0, x1 - fw, 0], [y0 > 1, 0, y0, 0, y0 + fw], [y1 < H - 1, 0, y1, 0, y1 - fw]].forEach(function (e) { if (!e[0]) return; var g = ctx.createLinearGradient(e[1], e[2], e[3], e[4]); g.addColorStop(0, '#03050d'); g.addColorStop(1, 'rgba(3,5,13,0)'); ctx.fillStyle = g;
          ctx.fillRect(Math.min(e[1], e[3]) - (e[2] === e[4] ? 0 : 0), e[2] === e[4] ? Math.max(0, y0) : Math.min(e[2], e[4]), e[2] === e[4] ? fw : W, e[2] === e[4] ? Math.min(H, y1) - Math.max(0, y0) : fw); }); }
      /* a chosen topic fades the other arms' points; the review list fades every point not owed a review */
      MK.forEach(function (m) { ctx.globalAlpha = (FOC && m[5] !== FOC && m[6] !== FOC) || (view.review && !m[4]) ? .32 : 1; mark(ctx, m[0], m[1], m[2], m[3], m[4]); }); ctx.globalAlpha = 1;
    }
    root._arms = FOC ? null : (data.topics || []).map(function (T) { return { t: T.t, p: (ARMS[T.t - 1] || []).map(function (q) { return P(q[0], q[1]); }).concat(T.ideas.map(function (x) { return SQ[x.id]; }).filter(Boolean)), n: (ARMS[T.t - 1] || []).length }; }); root._core = [cc[0], cc[1], FAR + 14]; root._near = Math.max(22, 34 * s); root._hov = HOV || PH;
    root._inv = TF ? function (x, y) { var co = Math.cos(TF.th), si = Math.sin(TF.th), rx = (x - TF.wc) / TF.k, ry = (y - TF.hc) / TF.k; return [TF.cx + rx * co + ry * si, TF.cy - rx * si + ry * co]; } : function (x, y) { return [(x - ox) / s, (y - oy) / s]; };
    root._tf = TF ? null : { ox: ox, oy: oy, s: s };
    /* phones: the bar naming the tapped arm */
    var CAP = {}; (data.topics || []).forEach(function (T) { CAP[T.t] = T; }); CAP.s = { name: 'Core skills', strong: cst, of: cof, due: cdue, t: 's1' };
    root._cap = function (f) { [].forEach.call(ov.querySelectorAll('.gm-n.short'), function (n) { n.classList.toggle('lit', n.dataset.t === String(f)); }); root.classList.toggle('has-lit', !!CAP[f]);
      var c = ov.querySelector('.gm-cap'); if (!c) return; var T = CAP[f]; if (!T) { c.hidden = true; return; } c.hidden = false;
      c.innerHTML = '<span><b>' + esc(T.name) + '</b><span>' + T.strong + ' of ' + T.of + ' ' + SW + (T.due ? ' · <i>' + T.due + ' to review</i>' : '') + '</span></span><a class="gm-open" href="#map/' + T.t + '">Open</a>'; };
    var chosen = FOCUS || (view.topic ? (/^s/.test(String(view.topic)) ? 's' : String(view.topic)) : '');
    root._paint = function (f) { f = f || root._lock || chosen; if (f !== root._f) { root._f = f; paint(f); if (root._cap) root._cap(f); } }; root._f = null; root._paint('');
    say();
    if (root._kf) { var kh = '[href="' + root._kf + '"]', kf = ov.querySelector('.gm-l' + kh) || ov.querySelector('.gm-g' + kh) || ov.querySelector('.gm-n' + kh) || ov.querySelector(kh); root._kf = ''; if (kf) kf.focus({ preventScroll: true }); }
  }
  /* keyboard: Tab reaches the names; arrows move between names of the same kind (topics, key ideas, core groups); Esc steps back one level */
  function keys(e) {
    var r = e.target.closest && e.target.closest('.gm'), pg = !r && e.key === 'Escape' && e.target.closest && e.target.closest('.m-pg') && !e.target.matches('input,textarea,select'); if (pg) r = document.querySelector('.m-pg .gm'); if (!r || document.querySelector('.veil,.menu')) return;
    var h = location.hash, m = h.match(/^#map\/(\w+)(?:\/(\w+))?/);
    if (e.key === 'Escape' && m) { e.preventDefault(); e.stopPropagation(); var up = m[2] ? '#map/' + m[1] : '#map'; r._kf = m[2] ? h : '#map/' + m[1]; location.hash = up; return; }
    var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], a = e.target.closest('.gm-n,.gm-l,.gm-g,.gm-p'); if (!d || !a) return;
    var kind = a.classList.contains('gm-n') ? '.gm-n' : a.classList.contains('gm-l') ? '.gm-l' : a.classList.contains('gm-g') ? '.gm-g' : '.gm-p', all = [].slice.call(r.querySelectorAll(kind));
    if (kind === '.gm-p') { var t = (a.getAttribute('href').match(/#map\/(\w+)/) || [])[1]; all = all.filter(function (x) { return x.getAttribute('href').indexOf('#map/' + t + '/') === 0; }); }
    var i = all.indexOf(a); if (i < 0 || all.length < 2) return; e.preventDefault(); all[(i + d + all.length) % all.length].focus({ preventScroll: true });
  }
  document.addEventListener('keydown', keys, true);
  /* clicking away from a chosen topic or core group (on the picture, not a star, a name or the key) goes back to the whole course */
  /* the whole view: which arm a point on the picture lies along (nearest arm ridge or star, if near enough), never inside the core */
  function armAt(r, e) { if (!r._arms) return 0; var b = r.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, c = r._core, best = 0, bd = r._near;
    if (c && Math.hypot(x - c[0], y - c[1]) < c[2]) return 0;
    var o = armOf(r, x, y); if (o >= 0) return o;
    r._arms.forEach(function (A) { var p = A.p; for (var i = 0; i < p.length; i++) { var d; if (i && i < A.n) { var ax = p[i - 1][0], ay = p[i - 1][1], dx = p[i][0] - ax, dy = p[i][1] - ay, u = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))); d = Math.hypot(x - ax - u * dx, y - ay - u * dy); } else d = Math.hypot(x - p[i][0], y - p[i][1]); if (d < bd) { bd = d; best = A.t; } } });
    return best; }
  document.addEventListener('pointermove', function (e) { var r = e.target.closest && e.target.closest('.gm'); if (!r || !r._arms || e.target.closest('a,button,.gm-key')) { if (r) r.style.cursor = ''; return; } var t = armAt(r, e); r.style.cursor = t ? 'pointer' : ''; if (r._paint) r._paint(t ? String(t) : ''); });
  var down = null; document.addEventListener('pointerdown', function (e) { down = [e.clientX, e.clientY, e.target, e.pointerType]; }, true);
  document.addEventListener('click', function (e) { var r = e.target.closest && e.target.closest('.gm'); if (!r || e.target.closest('a,button,.gm-key')) return;
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6 || !(down[2].closest && down[2].closest('.gm')) || down[2].closest('a,button,.gm-key')) return;
    var t = armAt(r, e);
    /* touch has no pointing: the first tap on an arm lights it, a second tap on the same arm opens it */
    if (r._hov && r.classList.contains('ph') && !t && r._core) { var bb = r.getBoundingClientRect(); if (Math.hypot(e.clientX - bb.left - r._core[0], e.clientY - bb.top - r._core[1]) < r._core[2]) t = 's'; }
    if (r._hov && down[3] === 'touch') { if (t && r._tap !== t) { r._tap = t; r._lock = String(t); r._paint(String(t)); return; } r._tap = 0; r._lock = ''; if (!t) { r._paint(''); if (!/^#map\/(\d|s\d|review)/.test(location.hash)) return; } }
    if (t) { location.hash = '#map/' + (t === 's' ? 's1' : t); return; }
    if (/^#map\/(\d|s\d|review)/.test(location.hash)) location.hash = '#map'; });
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('.gm a[href^="#map"]'); if (a && e.detail === 0) { var r = a.closest('.gm'); r._kf = a.getAttribute('href'); } }, true);
  /* the picture with its edges fading to clear, for turned views: its straight edges never show over the blurred copy behind it */
  var SOFT = null;
  function soft() { if (SOFT) return SOFT; var c = document.createElement('canvas'); c.width = IW; c.height = IH; var g = c.getContext('2d'); g.drawImage(PLATE, 0, 0, IW, IH); g.globalCompositeOperation = 'destination-out'; var F = 240;
    [[0, 0, F, 0, 0, 0, F, IH], [IW, 0, IW - F, 0, IW - F, 0, F, IH], [0, 0, 0, F, 0, 0, IW, F], [0, IH, 0, IH - F, 0, IH - F, IW, F]].forEach(function (e) { var l = g.createLinearGradient(e[0], e[1], e[2], e[3]); l.addColorStop(0, '#000'); l.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = l; g.fillRect(e[4], e[5], e[6], e[7]); });
    return (SOFT = c); }
  function hexA(h, a) { return h.slice(0, 7) + ('0' + Math.round(a * 255).toString(16)).slice(-2); }
  /* which part of the Map the pointer is on: a topic's number, 's' for the core, '' for none */
  function partOf(el) { var a = el && el.closest && el.closest('.gm-p,.gm-n,.gm-g,.gm-l'); if (!a) return ''; var m = (a.getAttribute('href') || '').match(/#map\/(\w+)/); return m ? (/^s/.test(m[1]) ? 's' : m[1]) : ''; }
  function dimFor(e) { var r = e.target && e.target.closest && e.target.closest('.gm'); if (r && r._paint) r._paint(partOf(e.target)); else [].forEach.call(document.querySelectorAll('.gm'), function (g) { if (g._paint) g._paint(''); }); }
  /* pointing at a core group (or one of its stars) shows that group's name and count in the core's own name, alongside it, never in a box over the map */
  /* pointing at a star names it in its own label: a topic's name shows the key idea in place of its count; the core's shows the group and the star */
  function star(el) { var p = el && el.closest && el.closest('.gm-p,.gm-l'), m = p && (p.getAttribute('href') || '').match(/^#map\/(\w+)\/(\w+)/);
    [].forEach.call(document.querySelectorAll('.gm-n.says:not(.gm-core)'), function (n) { n.classList.remove('says', 'wrap'); n.style.transform = ''; n.style.width = ''; var y = n.querySelector('.gm-say'); if (y) y.classList.remove('sm'); });
    if (!m) return null; var nm = (p.matches('.gm-l') ? p.textContent : p.getAttribute('aria-label')) || '';
    if (/^s/.test(m[1])) { var g = document.querySelector('.gm-g[href="#map/' + m[1] + '"]'); return g ? (g.getAttribute('aria-label') || '') + ' · ' + nm : nm; }
    if (p.closest('.gm').querySelector('.gm-l')) return null; /* an opened topic already names its key ideas beside their points */
    var n = document.querySelector('.gm-n[href="#map/' + m[1] + '"]'); if (n) { var R0 = n.getBoundingClientRect(); n.dataset.w0 = R0.width; n.dataset.h0 = R0.height; n.querySelector('.gm-say').textContent = nm; n.classList.add('says'); fit(n, p); } return null; }
  /* a topic's name that names a long key idea grows sideways: it keeps whichever edge (left, right or centre) leaves every star, name and the key
     uncovered; if none does, the key idea's name is set a little smaller, and failing that the name grows the way that covers least */
  function fit(n, p) { var box = n.closest('.gm'), B = box.getBoundingClientRect(), kb = box.querySelector('.gm-key'), lim = kb ? kb.getBoundingClientRect().top : B.bottom;
    var near = [].filter.call(box.querySelectorAll('.gm-n,.gm-rev,.gm-p'), function (o) { return o !== n; }).map(function (o) { var q = o.getBoundingClientRect(); if (o.matches('.gm-p')) { var x = q.left + q.width / 2, y = q.top + q.height / 2, own = o.getAttribute('href').split('/')[1] === n.getAttribute('href').split('/')[1]; return [x - 6, y - 6, x + 6, y + 6, o === p ? 100 : own ? 30 : 1]; } return [q.left - 2, q.top - 2, q.right + 2, q.bottom + 2, 100]; });
    var cost = function (R, dx) { var l = R.left + dx, r = R.right + dx, c = 0; if (l < B.left + 4 || r > B.right - 4 || R.bottom > lim - 2 || R.top < B.top + 4) c += 100; near.forEach(function (q) { if (l < q[2] && q[0] < r && R.top < q[3] && q[1] < R.bottom) c += q[4]; }); return c; };
    var sy = n.querySelector('.gm-say'), w0 = parseFloat(n.dataset.w0) || 0, h0 = parseFloat(n.dataset.h0) || 0, best = null;
    var set = function (m) { sy.classList.toggle('sm', m > 0); n.classList.toggle('wrap', m > 1); n.style.width = ''; if (m > 1) n.style.width = Math.ceil(Math.max(w0, n.getBoundingClientRect().width / 2 + 24)) + 'px'; };
    /* one line, one line a little smaller, then two lines; each tried in place first, then moved as little as it takes */
    [0, 1, 2].some(function (m) { set(m); var R = n.getBoundingClientRect(), dw = Math.max(0, R.width - w0), dh = Math.max(0, R.height - h0);
      for (var dy = -dh - 108; dy <= 108; dy += 6) for (var dx = -dw - 144; dx <= 144; dx += 6) {
        var c = cost({ left: R.left, right: R.right, top: R.top + dy, bottom: R.bottom + dy }, dx), d = Math.hypot(Math.max(0, -dx - dw, dx), Math.max(0, -dy - dh, dy)), sc = c * 1000 + d + m * 30;
        if (!best || sc < best[0]) best = [sc, dx, dy, m]; }
      return best[0] < 1000; });
    set(best[3]); n.style.transform = best[1] || best[2] ? 'translate(' + best[1].toFixed(1) + 'px,' + best[2].toFixed(1) + 'px)' : ''; }
  function say(g, line) { var c = document.querySelector('.gm-core'); if (!c) return; var d = c.querySelector('.gm-say'), on = document.querySelector('.gm-g.on'); g = g || on; if (d) d.textContent = line || (g ? g.dataset.say : ''); c.classList.toggle('says', !!(line || g)); [].forEach.call(document.querySelectorAll('.gm-g'), function (x) { x.classList.toggle('hot', x === g); }); }
  function groupOf(el) { var g = el && el.closest && el.closest('.gm-g'); if (g) return g; var p = el && el.closest && el.closest('.gm-p'); if (!p || !/^K/.test(p.dataset.id)) return null; var t = (p.getAttribute('href').match(/#map\/(s\d)/) || [])[1]; return t ? document.querySelector('.gm-g[href="#map/' + t + '"]') : null; }
  document.addEventListener('pointerover', function (e) { say(groupOf(e.target), star(e.target)); dimFor(e); });
  document.addEventListener('pointerout', function (e) { if (!e.relatedTarget) say(null, star(null)); });
  document.addEventListener('focusin', function (e) { say(groupOf(e.target), star(e.target)); dimFor(e); });
  return { draw: draw, coreSpots: coreSpots };
})();
