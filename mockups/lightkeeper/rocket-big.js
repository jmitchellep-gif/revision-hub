/* The rocket opened up large (29 Dec, PREVIEW: rocket.html?big=1). Ship and booster side by side, every part in its place and named.
   The blueprint is drawn here as clean lines: the hull's outline, the space inside and every part (dashed until it is built).
   An earned part's blueprint goes and its finished picture takes its place. The next part is hatched. The booster's tanks fill
   from the bottom, one lit star at a time. When every part is built and the tanks are full, the steel hull closes over them and
   the ship stands on the booster on the launch pad; "Inside" opens it up again.
   FINISHED PARTS ARE STAND-INS, preview only: cut from ChatGPT's review board by tools/rocket/cut-board.py (not approved by John).
   To swap in the real pictures: put each part's layer (same size as the stage, lined up, any depth and shading) in ART.layer[id],
   or replace img/rocket/big/*-parts.webp. ship-out / booster-out are the approved outside pictures (25 Dec). */
window.RocketBig = (function () {
  'use strict';
  var IMG = 'img/rocket/big/';
  /* drawing helpers, in the stage picture's pixels */
  function R(x, y, w, h, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '"/>'; }
  function C(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; }
  function P(d) { return '<path d="' + d + '"/>'; }
  function bell(cx, y0, y1, w0, w1) { return P('M' + (cx - w0 / 2) + ' ' + y0 + 'H' + (cx + w0 / 2) + 'L' + (cx + w1 / 2) + ' ' + y1 + 'H' + (cx - w1 / 2) + 'Z'); }
  function seat(x) { return P('M' + x + ' 506L' + (x + 7) + ' 540H' + (x + 27) + 'M' + (x + 4) + ' 520L' + (x + 9) + ' 545H' + (x + 29) + 'M' + (x + 17) + ' 545V560M' + (x + 6) + ' 561H' + (x + 28)); }
  function zig(x0, x1, y0, y1, n) { var d = 'M' + x0 + ' ' + y1, w = (x1 - x0) / n; for (var i = 0; i < n; i++) d += 'L' + (x0 + w * (i + .5)) + ' ' + y0 + 'L' + (x0 + w * (i + 1)) + ' ' + y1; return P(d); }
  /* the tanks (corrected 29 Dec from John's diagrams, design-collaboration/reviews/2026-12-29-cutaway-review-claude.md, "The tanks"):
     methane above, liquid oxygen below, one shared dome curving DOWN; the methane goes down to the engines in pipes through the oxygen tank */
  var SHIPTANK = 'M118 732Q118 678 212 678Q306 678 306 732V1527Q306 1580 212 1580Q118 1580 118 1527Z', SHIPDOME = 'M118 1037Q212 1145 306 1037';
  var SHIPPIPES = R(200.5, 1091, 23, 489, 4) + P('M196 1100H208L160 1556H148Z') + P('M228 1100H216L264 1556H276Z');
  var BTANK = 'M150 136Q150 84 245 84Q340 84 340 136V1748Q340 1802 245 1802Q150 1802 150 1748Z', BDOME = 'M150 679Q245 785 340 679';
  var BMETH = 'M150 136Q150 84 245 84Q340 84 340 136V679Q245 785 150 679Z', BLOX = 'M150 679Q245 785 340 679V1748Q340 1802 245 1802Q150 1802 150 1748Z';
  /* the ship's nine engines hang from the oxygen tank's bottom dome: 3 small sea-level bells on a ring at its lowest point, 6 large
     vacuum bells round them. Side on, 4 large show (one each side, two behind) and the 3 small; all end at the same level */
  function domeY(x) { var u = (x - 212) / 94; return 1527 + (1 - u * u) * 53; }
  var SHIPENG = [[168, 12, 28], [256, 12, 28], [136, 14, 34], [288, 14, 34]].map(function (b) { var y = domeY(b[0]); return P('M' + (b[0] - 3) + ' ' + (y - 4) + 'V' + (y + 8) + 'M' + (b[0] + 3) + ' ' + (y - 4) + 'V' + (y + 8)) + bell(b[0], y + 8, 1702, b[1], b[2]); }).join('') +
    R(186, 1578, 52, 14, 3) + [196, 212, 228].map(function (x) { return bell(x, 1592, 1702, 7, 14); }).join('');
  /* the booster's engines: a thrust plate under the tank, held by struts from the bottom dome, with every bell bolted to the plate */
  var BENG = P('M170 1784V1832M208 1797V1832M282 1797V1832M320 1784V1832') + R(150, 1832, 190, 40, 6) + [161, 182, 203, 224, 245, 266, 287, 308, 329].map(function (x) { return bell(x, 1872, 1960, 9, 18); }).join('');
  var ART = {
    ship: { w: 428, h: 1715, built: 'ship-parts.webp', out: 'ship-out.webp', ow: 423, oh: 1707,
      /* the steel: nose, body and flaps (measured from the plan, made symmetrical about x 212) */
      hull: P('M212 4C236 12 262 70 282 145C300 215 318 300 323 402V1712H101V402C106 300 124 215 142 145C162 70 188 12 212 4Z') +
        P('M276 122L381 200L383 259L309 266') + P('M148 122L43 200L41 259L115 266') +
        P('M323 1312L410 1452L413 1460V1700L323 1706') + P('M101 1312L14 1452L11 1460V1700L101 1706'),
      inside: [[112, 392, 200, 1312]],
      lines: P('M112 485H312M112 577H312M212 485V672M112 672H312M112 1586H312'),
      bp: {
        '7': C(213, 71, 15) + C(213, 71, 6),
        '11': R(177, 137, 70, 64, 8) + R(174, 207, 76, 118, 10) + R(181, 214, 28, 104, 6) + R(215, 214, 28, 104, 6) + R(177, 330, 70, 56, 8),
        '15': R(137, 231, 25, 68, 5) + R(262, 231, 25, 68, 5),
        '14': R(142, 410, 110, 40, 7) + P('M160 410V450M234 410V450') + R(256, 417, 28, 26, 5) + P('M190 452H234L248 479H176Z'),
        '10': R(141, 496, 60, 72, 6) + R(148, 505, 46, 15, 3) + R(148, 525, 46, 15, 3) + R(148, 545, 46, 15, 3),
        '13': seat(228) + seat(262),
        '8': R(141, 594, 24, 64, 11) + R(171, 594, 24, 64, 11) + R(147, 587, 12, 7, 2) + R(177, 587, 12, 7, 2),
        '9': R(228, 601, 29, 57, 4) + R(260, 601, 29, 57, 4) + R(234, 594, 17, 7, 2) + R(266, 594, 17, 7, 2),
        '12': R(113, 395, 11, 275, 2) + R(300, 395, 11, 275, 2),
        '6': P(SHIPTANK) + P(SHIPDOME) + SHIPPIPES,
        '5': SHIPENG
      },
      /* built tanks and engines are drawn here (the stand-in pictures have the old layout): back goes behind the fuel, front in front */
      solid: {
        '6': { back: '<path class="sv-wall" d="' + SHIPTANK + '"/><path class="sv-line" d="' + SHIPDOME + '"/>', front: '<g class="sv-pipe">' + SHIPPIPES + '</g>' },
        '5': { back: '<g class="sv-eng">' + SHIPENG + '</g>', front: '' }
      },
      /* parts on the steel skin are cut to clean shapes (their blueprint's outline) rather than a box */
      clip: { '7': C(213, 71, 16), '11': R(177, 137, 70, 64, 8) + R(174, 207, 76, 118, 10) + R(177, 330, 70, 56, 8), '15': R(137, 231, 25, 68, 5) + R(262, 231, 25, 68, 5) },
      parts: {
        '7': [[190, 48, 236, 94]], '11': [[172, 133, 252, 393]], '15': [[134, 228, 164, 302], [260, 228, 290, 302]],
        '14': [[127, 398, 297, 485]], '10': [[127, 485, 211, 575]], '13': [[213, 485, 298, 575]],
        '8': [[127, 577, 211, 670]], '9': [[213, 577, 298, 670]],
        '12': [[111, 392, 126, 672], [298, 392, 314, 672]], '6': [[111, 672, 314, 1586]], '5': [[111, 1586, 314, 1706]]
      } },
    booster: { w: 487, h: 1968, built: 'booster-parts.webp', out: 'booster-out.webp', ow: 475, oh: 1953,
      hull: P('M134.5 72H355.5V1335L378.5 1420V1880L356 1904H134L111.5 1880V1420L134.5 1335Z'),
      inside: [[146, 76, 198, 1826]],
      lines: '',
      bp: {
        '4': R(135, 8, 220, 9, 2) + R(135, 58, 220, 9, 2) + zig(140, 350, 17, 58, 5),
        '3': R(8, 152, 126, 22, 4) + R(356, 152, 126, 22, 4) + P('M40 152V174M72 152V174M104 152V174M388 152V174M420 152V174M452 152V174'),
        '2': P(BTANK) + P(BDOME) + R(210, 732, 70, 1098, 4) + R(291, 1477, 37, 252, 18),
        '1': BENG
      },
      parts: {
        '4': [[130, 3, 359, 72]], '3': [[5, 146, 141, 180], [346, 146, 486, 180]],
        '2': [[141, 72, 347, 1830]], '1': [[133, 1830, 361, 1966]]
      },
      solid: {
        '1': { back: '<g class="sv-eng">' + BENG + '</g>', front: '' },
        '2': { back: '<path class="sv-dark" d="' + BTANK + '"/>', front: '<path class="sv-line" d="' + BDOME + '"/><g class="sv-pipe">' + R(210, 732, 70, 1098, 4) + R(291, 1477, 37, 252, 18) + '</g>' }
      },
      /* fuel: each tank fills from its own bottom (methane down into the dome) */
      fuel: [[BMETH, 84, 732], [BLOX, 679, 1802]] },
    layer: {}
  };
  var STAGE = { '7': 'ship', '11': 'ship', '15': 'ship', '14': 'ship', '10': 'ship', '13': 'ship', '8': 'ship', '9': 'ship', '12': 'ship', '6': 'ship', '5': 'ship', '4': 'booster', '3': 'booster', '2': 'booster', '1': 'booster' };
  var view = null, wasReady = null;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function bounds(rs) { return [Math.min.apply(0, rs.map(function (r) { return r[0]; })), Math.min.apply(0, rs.map(function (r) { return r[1]; })), Math.max.apply(0, rs.map(function (r) { return r[2]; })), Math.max.apply(0, rs.map(function (r) { return r[3]; }))]; }
  /* one stage as svg: hull outline and the space inside, each part's blueprint or its finished picture, hatching on the next part */
  function stageSVG(name, st, viewBox, opt) {
    var A = ART[name], o = [], k = 'rb' + name + (opt.uid || '');
    o.push('<svg class="rb-svg" viewBox="' + viewBox.join(' ') + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs>');
    o.push('<clipPath id="' + k + 'v">' + R(viewBox[0], viewBox[1], viewBox[2], viewBox[3]) + '</clipPath>');
    o.push('<pattern id="' + k + 'h" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="14" fill="var(--scaf)"/></pattern>');
    Object.keys(A.parts).forEach(function (id) { o.push('<clipPath id="' + k + 'c' + id + '">' + (A.clip && A.clip[id] ? A.clip[id] : A.parts[id].map(function (r) { return R(r[0], r[1], r[2] - r[0], r[3] - r[1]); }).join('')) + '</clipPath>'); });
    o.push('<linearGradient id="' + k + 'g1"><stop offset="0" style="stop-color:var(--rk-steel2)"/><stop offset=".45" style="stop-color:var(--rk-steel)"/><stop offset="1" style="stop-color:var(--rk-steel2)"/></linearGradient>');
    o.push('<linearGradient id="' + k + 'g2"><stop offset="0" style="stop-color:var(--rk-cavity)"/><stop offset=".45" style="stop-color:var(--rk-cavity2)"/><stop offset="1" style="stop-color:var(--rk-cavity)"/></linearGradient>');
    if (A.fuel) A.fuel.forEach(function (f, i) { o.push('<clipPath id="' + k + 'f' + i + '"><path d="' + f[0] + '"/></clipPath>'); });
    o.push('</defs><g clip-path="url(#' + k + 'v)" style="--g1:url(#' + k + 'g1);--g2:url(#' + k + 'g2)">');
    o.push('<g class="rb-hull">' + A.hull + '</g>');
    o.push('<g class="rb-inside">' + A.inside.map(function (r) { return R(r[0], r[1], r[2], r[3]); }).join('') + '</g>');
    if (A.lines) o.push('<g class="rb-frame">' + A.lines + '</g>');
    var solid = A.solid || {}, fronts = [];
    Object.keys(A.parts).forEach(function (id) {
      var s = st(id);
      if (s === 'built') {
        if (ART.layer[id]) o.push('<image href="' + ART.layer[id] + '" width="' + A.w + '" height="' + A.h + '"/>');
        else if (solid[id]) { o.push('<g class="rb-solid">' + solid[id].back + '</g>'); fronts.push(solid[id].front); }
        else o.push('<image href="' + IMG + A.built + '" width="' + A.w + '" height="' + A.h + '" clip-path="url(#' + k + 'c' + id + ')"/>');
      } else o.push('<g class="rb-bp ' + s + '">' + A.bp[id] + '</g>');
    });
    /* fuel: the same share of each tank, filled from its own bottom, with a bright level line on top */
    if (A.fuel && st('2') === 'built' && opt.fuel > 0) {
      o.push('<g class="rb-fuel">');
      A.fuel.forEach(function (f, i) { var y = f[1] + (f[2] - f[1]) * (1 - opt.fuel); o.push('<g clip-path="url(#' + k + 'f' + i + ')">' + R(0, y.toFixed(1), A.w, (f[2] - y + 2).toFixed(1)) + '<rect class="lvl" x="0" y="' + y.toFixed(1) + '" width="' + A.w + '" height="6"/></g>'); });
      o.push('</g>');
    }
    if (fronts.length) o.push('<g class="rb-solid">' + fronts.join('') + '</g>');
    Object.keys(A.parts).forEach(function (id) { if (st(id) === 'wip') A.parts[id].forEach(function (r) { o.push('<rect class="rb-wip" x="' + r[0] + '" y="' + r[1] + '" width="' + (r[2] - r[0]) + '" height="' + (r[3] - r[1]) + '" fill="url(#' + k + 'h)"/>'); }); });
    if (opt.hits) Object.keys(A.parts).forEach(function (id) { o.push('<g class="rb-hit" data-t="' + id + '">' + A.parts[id].map(function (r) { return R(r[0], r[1], r[2] - r[0], r[3] - r[1], 6); }).join('') + '</g>'); });
    o.push('</g></svg>');
    return o.join('');
  }
  /* the part on its own, for its pop-up. A finished picture is shown no bigger than 1.5 times its own size; the blueprint is lines, any size */
  function pic(id, built) {
    var name = STAGE[id], A = ART[name], b = bounds(A.parts[id]), pad = Math.max(10, .08 * Math.max(b[2] - b[0], b[3] - b[1]));
    var vb = [Math.max(0, b[0] - pad), Math.max(0, b[1] - pad)]; vb.push(Math.min(A.w, b[2] + pad) - vb[0], Math.min(A.h, b[3] + pad) - vb[1]);
    var max = built && !ART.layer[id] ? 1.5 : 4, w = Math.min(220, vb[2] * max), h = Math.min(280, vb[3] * max), k = Math.min(w / vb[2], h / vb[3]);
    return '<div style="width:' + Math.round(vb[2] * k) + 'px;height:' + Math.round(vb[3] * k) + 'px">' + stageSVG(name, function (q) { return q === id ? (built ? 'built' : 'plan') : 'plan'; }, vb, { uid: 'p', fuel: 0 }) + '</div>';
  }
  /* draw into box. T = the parts, state(t) = built, wip or plan; fuel 0 to 1; ready = every part built and the tanks full;
     pad = where the launch mount is in the box ({x, y, h}: its top centre and the rocket's height there), for the finished rocket */
  function draw(box, T, state, fuel, ready, pad) {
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
    document.body.classList.toggle('rpad', !!(outV && pad && !PH));
    o.push('<div class="rb' + (outV ? ' out' : '') + '" style="width:' + W + 'px;height:' + H + 'px">');
    o.push('<div class="rb-st rb-ship" style="left:' + sx + 'px;top:' + sy + 'px;width:' + S.w * s + 'px;height:' + S.h * s + 'px">' + stageSVG('ship', st, [0, 0, S.w, S.h], { hits: !outV }) + '</div>');
    o.push('<div class="rb-st rb-boost" style="left:' + bx + 'px;top:' + by + 'px;width:' + Bo.w * s + 'px;height:' + Bo.h * s + 'px">' + stageSVG('booster', st, [0, 0, Bo.w, Bo.h], { hits: !outV, fuel: fuel }) + '</div>');
    if (ready) {
      /* the closed rocket: ship on the booster's staging ring, standing on the launch mount (or centred, on a phone) */
      var tall = S.oh + Bo.oh - 6, k2, cx, bottom;
      if (pad && !PH) { k2 = pad.h / tall; cx = pad.x; bottom = pad.y; } else { k2 = Math.min((H - 2 * M) / tall, (W - 2 * M) / Bo.ow); cx = W / 2; bottom = (H + tall * k2) / 2; }
      var top = bottom - tall * k2;
      var shipOut = 'left:' + (cx - S.ow * k2 / 2) + 'px;top:' + top + 'px;width:' + S.ow * k2 + 'px', boostOut = 'left:' + (cx - Bo.ow * k2 / 2) + 'px;top:' + (top + (S.oh - 6) * k2) + 'px;width:' + Bo.ow * k2 + 'px';
      var shipIn = 'left:' + (sx + (S.w - S.ow) * s / 2) + 'px;top:' + (sy + 6 * s) + 'px;width:' + S.ow * s + 'px', boostIn = 'left:' + (bx + (Bo.w - Bo.ow) * s / 2) + 'px;top:' + (by + 10 * s) + 'px;width:' + Bo.ow * s + 'px';
      o.push('<img class="rb-out" alt="" src="' + IMG + S.out + '" style="' + (outV ? shipOut : shipIn) + '" data-in="' + shipIn + '" data-out="' + shipOut + '">');
      o.push('<img class="rb-out" alt="" src="' + IMG + Bo.out + '" style="' + (outV ? boostOut : boostIn) + '" data-in="' + boostIn + '" data-out="' + boostOut + '">');
      o.push('<div class="seg rb-view" role="group" aria-label="View"><button aria-pressed="' + outV + '" data-rbv="out">Outside</button><button aria-pressed="' + !outV + '" data-rbv="in">Inside</button></div>');
    }
    if (!outV) {
      o.push('<svg class="rb-lines" width="' + W + '" height="' + H + '" aria-hidden="true"></svg>');
      Object.keys(STAGE).forEach(function (id) {
        var t = T[id]; if (!t) return; var k = st(id), name = STAGE[id], left = PH || (name === 'ship' && id !== '13' && id !== '9');
        o.push('<button class="rb-l ' + k + (left ? ' L' : ' R') + '" data-t="' + id + '" aria-label="' + esc(t.part) + ', ' + (k === 'built' ? 'built' : k === 'wip' ? 'next to build' : 'not built yet') + '">' + (window.RB_ICON ? RB_ICON[k] : '') + '<span>' + (k === 'wip' ? '<em>Next</em>' : '') + esc(t.part) + (k === 'wip' ? '<small>' + esc(t.n) + '</small>' : '') + '</span></button>');
      });
    }
    o.push('</div>');
    box.innerHTML = o.join('');
    if (!outV) place(box, s, sx, sy, bx, by, PH, W, H, M);
    if (closeNow) setTimeout(function () { setView(box, 'out', function () { draw(box, T, state, fuel, ready, pad); }); }, 600);
  }
  /* each name level with its part where it can be, nudged apart so none overlap. The line ends on the part's near edge,
     straight across where the name is level with the part; each part has its own end point */
  var END = { '12': .2, '6': .3, '2': .3, '11': .15 }; /* how far down a tall part its line ends */
  function place(box, s, sx, sy, bx, by, PH, W, H, M) {
    var Ls = [].slice.call(box.querySelectorAll('.rb-l')), lines = box.querySelector('.rb-lines'), g = [];
    var edgeL = (PH ? bx : sx) - 10, edgeR = bx + ART.booster.w * s + 10, edgeS = sx + ART.ship.w * s + 10, out = [];
    /* each name's side first, so it wraps as it will be shown before it is measured */
    Ls.forEach(function (el) { var L = el.classList.contains('L'); if (L) el.style.right = (W - edgeL + 4) + 'px'; else el.style.left = ((STAGE[el.dataset.t] === 'ship' ? edgeS : edgeR) + 4) + 'px'; });
    Ls.forEach(function (el) {
      var id = el.dataset.t, name = STAGE[id], A = ART[name], ox = name === 'ship' ? sx : bx, oy = name === 'ship' ? sy : by, rs = A.parts[id];
      var L = el.classList.contains('L');
      var r = rs.length > 1 ? (L ? rs[0] : rs[rs.length - 1]) : rs[0];
      var ax = ox + (L ? r[0] : r[2]) * s, ay = oy + (r[1] + (r[3] - r[1]) * (END[id] || .5)) * s;
      g.push({ el: el, id: id, L: L, ax: ax, ay: ay, h: el.offsetHeight, y: ay - el.offsetHeight / 2, y0: oy + r[1] * s + 3, y1: oy + r[3] * s - 3, fixed: !!END[id] });
    });
    ['L', 'S', 'R'].forEach(function (side) {
      var L = g.filter(function (a) { return side === 'L' ? a.L : !a.L && (STAGE[a.id] === 'ship') === (side === 'S'); }).sort(function (a, b) { return a.ay - b.ay; });
      var y = M - 6; L.forEach(function (a) { a.y = Math.max(a.y, y); y = a.y + a.h + 4; });
      var over = y - 4 - (H - M + 6); if (over > 0) { y = H - M + 6; L.slice().reverse().forEach(function (a) { a.y = Math.min(a.y, y - a.h); y = a.y - 4; }); }
    });
    g.forEach(function (a) {
      var ex = a.L ? edgeL : STAGE[a.id] === 'ship' ? edgeS : edgeR, cy = a.y + a.h / 2;
      a.el.style.top = a.y + 'px';
      if (!a.fixed && cy >= a.y0 && cy <= a.y1) a.ay = cy;
      var k = a.el.classList.contains('built') ? 'built' : a.el.classList.contains('wip') ? 'wip' : 'plan';
      out.push('<path data-t="' + a.id + '" class="' + k + '" d="M' + ex.toFixed(1) + ' ' + cy.toFixed(1) + 'H' + (ex + (a.L ? 6 : -6)).toFixed(1) + 'L' + a.ax.toFixed(1) + ' ' + a.ay.toFixed(1) + '"/><circle cx="' + a.ax.toFixed(1) + '" cy="' + a.ay.toFixed(1) + '" r="2"/>');
    });
    lines.innerHTML = out.join('');
  }
  /* Outside / Inside, once the rocket is ready: the hull closes over the parts and the ship moves onto the booster, or it opens up */
  function setView(box, v, redraw) {
    if (v === view) return; view = v;
    var rb = box.querySelector('.rb'), imgs = [].slice.call(box.querySelectorAll('.rb-out'));
    if (v === 'out' && rb && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      rb.classList.add('closing'); imgs.forEach(function (im) { im.style.cssText = im.dataset.in; });
      requestAnimationFrame(function () { rb.classList.add('shut'); setTimeout(function () { imgs.forEach(function (im) { im.style.cssText = im.dataset.out; }); }, 700); setTimeout(redraw, 1500); });
    } else redraw();
  }
  return { draw: draw, pic: pic, setView: setView, ART: ART };
})();
