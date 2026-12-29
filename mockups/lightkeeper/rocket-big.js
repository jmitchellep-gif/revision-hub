/* The rocket opened up large (29 Dec, PREVIEW: rocket.html?big=1). Ship and booster side by side, every part in its place and named.
   Not earned = the blueprint (thin broken lines). The next one = blueprint with scaffold hatching. Earned = the finished part, solid.
   The booster's tanks fill with fuel from the bottom, one lit star at a time. When every part is built and the tanks are full,
   the steel hull closes over them and the ship stands on the booster, ready to launch; "Inside" opens it up again.
   PICTURES ARE STAND-INS, preview only: cut from ChatGPT's review board by tools/rocket/cut-board.py. John has not approved them.
   Frame = blueprint with the steel skin only an outline (the hull goes on last); parts = the finished parts.
   The corrected pictures replace the files in img/rocket/big/ (same names and sizes), or give each part its own layer in ART.layer[id]. */
window.RocketBig = (function () {
  'use strict';
  var IMG = 'img/rocket/big/';
  /* each stage's pictures (same size, lined up) and each part's place in them, in that picture's pixels: [x0, y0, x1, y1] */
  var ART = {
    ship: { w: 428, h: 1715, plan: 'ship-frame.webp', built: 'ship-parts.webp', out: 'ship-out.webp', ow: 423, oh: 1707,
      parts: {
        '7': [[190, 48, 236, 94]],
        '11': [[172, 133, 252, 393]],
        '15': [[134, 228, 164, 302], [262, 228, 292, 302]],
        '14': [[127, 398, 297, 485]],
        '10': [[127, 485, 211, 575]], '13': [[213, 485, 298, 575]],
        '8': [[127, 577, 211, 670]], '9': [[213, 577, 298, 670]],
        '12': [[111, 392, 126, 672], [298, 392, 314, 672]],
        '6': [[111, 672, 314, 1586]],
        '5': [[111, 1586, 314, 1702]]
      } },
    booster: { w: 487, h: 1968, plan: 'booster-frame.webp', built: 'booster-parts.webp', out: 'booster-out.webp', ow: 475, oh: 1953,
      parts: {
        '4': [[130, 3, 359, 72]],
        '3': [[5, 146, 141, 180], [346, 146, 486, 180]],
        '2': [[141, 72, 347, 1830]],
        '1': [[133, 1830, 361, 1966]]
      },
      /* the empty space in each tank (booster-fuel.png is white there): methane above, liquid oxygen below the dome */
      fuel: 'booster-fuel.png', tanks: [[88, 819], [806, 1799]] },
    layer: {}
  };
  var STAGE = { '7': 'ship', '11': 'ship', '15': 'ship', '14': 'ship', '10': 'ship', '13': 'ship', '8': 'ship', '9': 'ship', '12': 'ship', '6': 'ship', '5': 'ship', '4': 'booster', '3': 'booster', '2': 'booster', '1': 'booster' };
  var view = null; /* when ready: 'out' (hull closed, stacked) or 'in' */
  var wasReady = null;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function bounds(rs) { return [Math.min.apply(0, rs.map(function (r) { return r[0]; })), Math.min.apply(0, rs.map(function (r) { return r[1]; })), Math.max.apply(0, rs.map(function (r) { return r[2]; })), Math.max.apply(0, rs.map(function (r) { return r[3]; }))]; }
  /* one stage drawn as svg: the blueprint, then each built part cut from the finished picture, then hatching on the next part */
  function stageSVG(name, st, viewBox, opt) {
    var A = ART[name], o = [], k = 'rb' + name + (opt.uid || '');
    o.push('<svg class="rb-svg" viewBox="' + viewBox.join(' ') + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs>');
    o.push('<pattern id="' + k + 'h" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="14" fill="var(--scaf)"/></pattern>');
    Object.keys(A.parts).forEach(function (id) {
      o.push('<clipPath id="' + k + 'c' + id + '">' + A.parts[id].map(function (r) { return '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + (r[2] - r[0]) + '" height="' + (r[3] - r[1]) + '"/>'; }).join('') + '</clipPath>');
    });
    if (A.fuel) o.push('<mask id="' + k + 'f" maskUnits="userSpaceOnUse" x="0" y="0" width="' + A.w + '" height="' + A.h + '"><image href="' + IMG + A.fuel + '" width="' + A.w + '" height="' + A.h + '"/></mask>');
    o.push('<clipPath id="' + k + 'v"><rect x="' + viewBox[0] + '" y="' + viewBox[1] + '" width="' + viewBox[2] + '" height="' + viewBox[3] + '"/></clipPath>');
    o.push('</defs><g clip-path="url(#' + k + 'v)"><image href="' + IMG + A.plan + '" width="' + A.w + '" height="' + A.h + '"/>');
    Object.keys(A.parts).forEach(function (id) {
      var s = st(id); if (s !== 'built') return;
      o.push(ART.layer[id] ? '<image href="' + ART.layer[id] + '" width="' + A.w + '" height="' + A.h + '"/>' : '<image href="' + IMG + A.built + '" width="' + A.w + '" height="' + A.h + '" clip-path="url(#' + k + 'c' + id + ')"/>');
    });
    /* fuel: the same share of each tank, filled from its bottom, with a bright level line on top */
    if (A.fuel && st('2') === 'built' && opt.fuel > 0) {
      o.push('<g mask="url(#' + k + 'f)" class="rb-fuel">');
      A.tanks.forEach(function (t) { var y = t[0] + (t[1] - t[0]) * (1 - opt.fuel); o.push('<rect x="0" y="' + y.toFixed(1) + '" width="' + A.w + '" height="' + (t[1] - y + 2).toFixed(1) + '"/><rect class="lvl" x="0" y="' + y.toFixed(1) + '" width="' + A.w + '" height="6"/>'); });
      o.push('</g>');
    }
    Object.keys(A.parts).forEach(function (id) {
      if (st(id) === 'wip') A.parts[id].forEach(function (r) { o.push('<rect class="rb-wip" x="' + r[0] + '" y="' + r[1] + '" width="' + (r[2] - r[0]) + '" height="' + (r[3] - r[1]) + '" fill="url(#' + k + 'h)"/>'); });
    });
    if (opt.hits) Object.keys(A.parts).forEach(function (id) {
      o.push('<g class="rb-hit" data-t="' + id + '">' + A.parts[id].map(function (r) { return '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + (r[2] - r[0]) + '" height="' + (r[3] - r[1]) + '" rx="6"/>'; }).join('') + '</g>');
    });
    o.push('</g></svg>');
    return o.join('');
  }
  /* the part on its own, for its pop-up: built or as blueprint, with a little of what's round it */
  function pic(id, built) {
    var name = STAGE[id], A = ART[name], b = bounds(A.parts[id]), pad = Math.max(10, .08 * Math.max(b[2] - b[0], b[3] - b[1]));
    var vb = [Math.max(0, b[0] - pad), Math.max(0, b[1] - pad)]; vb.push(Math.min(A.w, b[2] + pad) - vb[0], Math.min(A.h, b[3] + pad) - vb[1]);
    return stageSVG(name, function (k) { return k === id && built ? 'built' : 'plan'; }, vb, { uid: 'p', fuel: 0 });
  }
  /* draw into box. T = the parts, state(t) = built, wip or plan; fuel 0 to 1; ready = every part built and the tanks full */
  function draw(box, T, state, fuel, ready) {
    var W = box.clientWidth, H = box.clientHeight, PH = innerWidth <= 600;
    var closeNow = false;
    if (wasReady !== ready) { closeNow = ready && wasReady === false; view = ready && !closeNow ? 'out' : ready ? 'in' : null; wasReady = ready; }
    var st = function (id) { return T[id] ? state(T[id]) : 'plan'; };
    var S = ART.ship, Bo = ART.booster, o = [];
    var LW = PH ? 128 : 168, RW = PH ? 0 : 140, GAP = PH ? 0 : 140, M = 14, s, sx, sy, bx, by;
    if (PH) { s = Math.min((W - LW - 2 * M) / Bo.w, .36); sx = LW + M + (Bo.w - S.w) * s / 2; bx = LW + M; sy = 8; by = sy + (S.h - 8) * s; H = by + Bo.h * s + 10; box.style.height = H + 'px'; }
    else {
      s = Math.min((H - 2 * M) / Bo.h, (W - LW - RW - GAP - 4 * M) / (S.w + Bo.w));
      var used = LW + RW + GAP + 2 * M + (S.w + Bo.w) * s, x = Math.max(0, (W - used) / 2);
      sx = x + LW + M; bx = sx + S.w * s + GAP; by = (H - Bo.h * s) / 2; sy = by + (Bo.h - S.h) * s;
    }
    var outV = ready && view === 'out';
    o.push('<div class="rb' + (outV ? ' out' : '') + '" style="width:' + W + 'px;height:' + H + 'px">');
    /* ready: the hull closes over the parts, then the ship moves onto the booster */
    var ss = S.w * s, sb = Bo.w * s;
    o.push('<div class="rb-st rb-ship" style="left:' + sx + 'px;top:' + sy + 'px;width:' + ss + 'px;height:' + S.h * s + 'px">' + stageSVG('ship', st, [0, 0, S.w, S.h], { hits: !outV }) + '</div>');
    o.push('<div class="rb-st rb-boost" style="left:' + bx + 'px;top:' + by + 'px;width:' + sb + 'px;height:' + Bo.h * s + 'px">' + stageSVG('booster', st, [0, 0, Bo.w, Bo.h], { hits: !outV, fuel: fuel }) + '</div>');
    if (ready) {
      /* the closed rocket, stacked: ship on top of the booster's staging ring, filling the height */
      var k2 = Math.min((H - 2 * M) / (S.oh + Bo.oh - 6), (W - 2 * M) / Bo.ow), cx = PH ? W / 2 : W / 2, top = (H - (S.oh + Bo.oh - 6) * k2) / 2;
      var shipOut = 'left:' + (cx - S.ow * k2 / 2) + 'px;top:' + top + 'px;width:' + S.ow * k2 + 'px', boostOut = 'left:' + (cx - Bo.ow * k2 / 2) + 'px;top:' + (top + (S.oh - 6) * k2) + 'px;width:' + Bo.ow * k2 + 'px';
      var shipIn = 'left:' + (sx + (S.w - S.ow) * s / 2) + 'px;top:' + (sy + 6 * s) + 'px;width:' + S.ow * s + 'px', boostIn = 'left:' + (bx + (Bo.w - Bo.ow) * s / 2) + 'px;top:' + (by + 10 * s) + 'px;width:' + Bo.ow * s + 'px';
      o.push('<img class="rb-out" alt=""" src="' + IMG + S.out + '" style="' + (outV ? shipOut : shipIn) + '" data-in="' + shipIn + '" data-out="' + shipOut + '">');
      o.push('<img class="rb-out" alt=""" src="' + IMG + Bo.out + '" style="' + (outV ? boostOut : boostIn) + '" data-in="' + boostIn + '" data-out="' + boostOut + '">');
      o.push('<div class="seg rb-view" role="group" aria-label="View"><button aria-pressed="' + outV + '" data-rbv="out">Outside</button><button aria-pressed="' + !outV + '" data-rbv="in">Inside</button></div>');
    }
    /* names: ship's on its left, booster's on its right (on a phone, all on the left), each joined to its part by a thin line */
    if (!outV) {
      o.push('<svg class="rb-lines" width="' + W + '" height="' + H + '" aria-hidden="true"></svg>');
      Object.keys(STAGE).forEach(function (id) {
        var t = T[id]; if (!t) return; var k = st(id), name = STAGE[id], left = PH || (name === 'ship' && id !== '13' && id !== '9');
        o.push('<button class="rb-l ' + k + (left ? ' L' : ' R') + '" data-t="' + id + '" aria-label="' + esc(t.part) + ', ' + (k === 'built' ? 'built' : k === 'wip' ? 'next to build' : 'not built yet') + '">' + ICON(k) + '<span>' + (k === 'wip' ? '<em>Next</em>' : '') + esc(t.part) + (k === 'wip' ? '<small>' + esc(t.n) + '</small>' : '') + '</span></button>');
      });
    }
    o.push('</div>');
    box.innerHTML = o.join('');
    if (!outV) place(box, T, st, s, sx, sy, bx, by, PH, W, H, M);
    /* the moment it becomes ready (the last part built, or the tanks filled), the hull closes over */
    if (closeNow) setTimeout(function () { setView(box, 'out', function () { draw(box, T, state, fuel, ready); }); }, 600);
  }
  function ICON(k) { return window.RB_ICON ? RB_ICON[k] : ''; }
  /* put each name level with its part, nudged apart so none overlap, then draw its line */
  function place(box, T, st, s, sx, sy, bx, by, PH, W, H, M) {
    var Ls = [].slice.call(box.querySelectorAll('.rb-l')), lines = box.querySelector('.rb-lines'), g = [];
    Ls.forEach(function (el) {
      var id = el.dataset.t, name = STAGE[id], A = ART[name], ox = name === 'ship' ? sx : bx, oy = name === 'ship' ? sy : by, rs = A.parts[id];
      var r = id === '3' ? rs[1] : id === '15' || id === '12' ? rs[0] : bounds(rs);
      if (PH && id === '3') r = rs[0];
      var L = el.classList.contains('L'), ax = ox + (L ? r[0] + Math.min(18, (r[2] - r[0]) / 2) : r[2] - Math.min(18, (r[2] - r[0]) / 2)) * s, ay = oy + (r[1] + r[3]) / 2 * s;
      if (id === '2' || id === '6') ay = oy + (r[1] + (r[3] - r[1]) * .3) * s;
      var h = el.offsetHeight;
      g.push({ el: el, L: L, ax: ax, ay: ay, h: h, y: ay - h / 2, y0: oy + r[1] * s + 2, y1: oy + r[3] * s - 2 });
    });
    ['L', 'S', 'R'].forEach(function (side) {
      var L = g.filter(function (a) { return side === 'L' ? a.L : !a.L && (STAGE[a.el.dataset.t] === 'ship') === (side === 'S'); }).sort(function (a, b) { return a.ay - b.ay; });
      var y = M - 6; L.forEach(function (a) { a.y = Math.max(a.y, y); y = a.y + a.h + 4; });
      var over = y - 4 - (H - M + 6); if (over > 0) { y = H - M + 6; L.slice().reverse().forEach(function (a) { a.y = Math.min(a.y, y - a.h); y = a.y - 4; }); }
    });
    var edgeL = sx - 8, edgeR = bx + ART.booster.w * s + 8, edgeS = sx + ART.ship.w * s + 8, d = '';
    if (PH) edgeL = bx - 8;
    g.forEach(function (a) {
      var ex = a.L ? edgeL : STAGE[a.el.dataset.t] === 'ship' ? edgeS : edgeR, cy = a.y + a.h / 2;
      a.el.style.top = a.y + 'px';
      /* where the name sits level with its part, the line runs straight across */
      if (cy >= a.y0 && cy <= a.y1) a.ay = cy;
      if (a.L) a.el.style.right = (W - ex + 4) + 'px'; else a.el.style.left = (ex + 4) + 'px';
      d += 'M' + (a.L ? ex : ex) + ' ' + cy.toFixed(1) + 'L' + (a.L ? ex + 6 : ex - 6) + ' ' + cy.toFixed(1) + 'L' + a.ax.toFixed(1) + ' ' + a.ay.toFixed(1);
      a.el.dataset.line = [ex, cy, a.ax, a.ay].map(function (v) { return v.toFixed(1); }).join(',');
    });
    lines.innerHTML = g.map(function (a) { var p = a.el.dataset.line.split(','), L = a.L; return '<path data-t="' + a.el.dataset.t + '" class="' + [].slice.call(a.el.classList).filter(function (c) { return c === 'built' || c === 'wip' || c === 'plan'; }).join(' ') + '" d="M' + p[0] + ' ' + p[1] + 'L' + (+p[0] + (L ? 6 : -6)) + ' ' + p[1] + 'L' + p[2] + ' ' + p[3] + '"/><circle cx="' + p[2] + '" cy="' + p[3] + '" r="2.5"/>'; }).join('');
  }
  /* Outside / Inside, once the rocket is ready: the hull slides over the parts, or comes away */
  function setView(box, v, redraw) {
    if (v === view) return; view = v;
    var imgs = [].slice.call(box.querySelectorAll('.rb-out'));
    if (v === 'out' && !matchMedia('(prefers-reduced-motion: reduce)').matches) { box.querySelector('.rb').classList.add('closing'); imgs.forEach(function (im) { im.style.cssText = im.dataset.in; }); requestAnimationFrame(function () { box.querySelector('.rb').classList.add('shut'); setTimeout(function () { imgs.forEach(function (im) { im.style.cssText = im.dataset.out; }); }, 700); setTimeout(redraw, 1500); }); }
    else redraw();
  }
  return { draw: draw, pic: pic, setView: setView, ART: ART };
})();
