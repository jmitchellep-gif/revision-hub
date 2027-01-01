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
  var ART = {
    ship: { w: 428, h: 1715, out: 'ship-out.webp', ow: 423, oh: 1707,
      /* the steel: nose, body and flaps, traced from the approved outside picture ship-out.webp (29 Dec), symmetrical about x 212 */
      hull: P('M212 6C214.8 6 218.2 7.2 220.4 8C222.6 8.8 223.5 9.7 225.3 11C227 12.3 228.9 14 230.8 16C232.6 18 234.5 20.3 236.5 23C238.4 25.7 240.2 28.5 242.2 32C244.3 35.5 246.3 39.3 248.6 44C250.8 48.7 253.1 53.7 255.6 60C258.1 66.3 260.9 73.7 263.7 82C266.5 90.3 269.2 98.7 272.5 110C275.7 121.3 279.5 135 283.2 150C286.8 165 291 183.3 294.6 200C298.2 216.7 301.6 234 304.6 250C307.7 266 310.8 281.7 313 296C315.1 310.3 316.2 323.3 317.5 336C318.8 348.7 320.1 361 321 372C321.9 383 322.7 390.7 323 402V1712H101V402C101.3 390.7 102.1 383 103 372C103.9 361 105.2 348.7 106.5 336C107.8 323.3 108.9 310.3 111 296C113.2 281.7 116.3 266 119.4 250C122.4 234 125.8 216.7 129.4 200C133 183.3 137.2 165 140.8 150C144.5 135 148.3 121.3 151.5 110C154.8 98.7 157.5 90.3 160.3 82C163.1 73.7 165.9 66.3 168.4 60C170.9 53.7 173.2 48.7 175.4 44C177.7 39.3 179.7 35.5 181.8 32C183.8 28.5 185.6 25.7 187.5 23C189.5 20.3 191.4 18 193.2 16C195.1 14 197 12.3 198.7 11C200.5 9.7 201.4 8.8 203.6 8C205.8 7.2 209.2 6 212 6Z') +
        P('M274 118L382.5 204V263L306 242') + P('M150 118L41.5 204V263L118 242') +
        P('M323 1308L423 1476V1702H323') + P('M101 1308L1 1476V1702H101'),
      parts: {
        '7': [[190, 48, 236, 94]], '11': [[172, 133, 252, 393]], '15': [[134, 228, 164, 302], [260, 228, 290, 302]],
        '14': [[127, 394, 297, 459]], '13': [[127, 465, 297, 595]],
        '10': [[127, 601, 186, 670]], '9': [[192, 601, 246, 670]], '8': [[252, 601, 297, 670]],
        '12': [[111, 392, 126, 672], [298, 392, 314, 672]], '6': [[111, 672, 314, 1586]], '5': [[111, 1586, 314, 1706]]
      } },
    booster: { w: 487, h: 1968, out: 'booster-out.webp', ow: 475, oh: 1953,
      hull: P('M134.5 72H355.5V1335L378.5 1420V1880L356 1904H134L111.5 1880V1420L134.5 1335Z'),
      parts: {
        '4': [[130, 3, 359, 72]], '3': [[5, 146, 141, 180], [346, 146, 486, 180]],
        '2': [[141, 72, 347, 1830]], '1': [[133, 1830, 361, 1966]]
      } },
    layer: {}
  };
  /* THE APPROVED PICTURE (John, 30 Dec): ChatGPT's whole-rocket cutaway, cut into the parts by tools/rocket/cut-v4.py (img/rocket/v4/).
     On when the page sets window.RB_V4 (rocket.html, ART_V4). Each part is its finished picture or its outlines (the blueprint);
     the tanks fill from their own bottoms; the steel hull goes on last. No closed outside view in this style yet, so none is shown */
  var V4 = window.RB_V4 && window.RB_V4_META ? window.RB_V4_META : null, V4D = 'img/rocket/v4/', readyNow = false;
  /* a new cut (the drive, 31 Dec) keeps the same file names, so ask for the files of this cut, not a copy the browser kept */
  var V4Q = V4 ? '?v=' + V4.source.replace(/\W+/g, '').slice(-16) : '';
  if (V4) ['ship', 'booster'].forEach(function (n) { var m = V4.stages[n]; ART[n].w = ART[n].ow = m.w; ART[n].h = ART[n].oh = m.h; ART[n].parts = m.hit; });
  function pct(r, A) { return 'left:' + (r[0] / A.w * 100) + '%;top:' + (r[1] / A.h * 100) + '%;width:' + (r[2] / A.w * 100) + '%;height:' + (r[3] / A.h * 100) + '%'; }
  function msk(u) { return '-webkit-mask-image:url(' + u + ');mask-image:url(' + u + ')'; }
  function v4Stage(name, st, viewBox, opt) {
    var A = ART[name], T = V4.stages[name], L = T.layers, tank = name === 'ship' ? '6' : '2', o = [];
    /* the whole stage, placed so that viewBox fills the box it is drawn in */
    o.push('<div class="v4" aria-hidden="true"><div class="v4in" style="left:' + (-viewBox[0] / viewBox[2] * 100) + '%;top:' + (-viewBox[1] / viewBox[3] * 100) + '%;width:' + (A.w / viewBox[2] * 100) + '%;height:' + (A.h / viewBox[3] * 100) + '%">');
    o.push('<img src="' + V4D + name + '-base.webp' + V4Q + '" alt="" style="left:0;top:0;width:100%;height:100%">');
    function part(id) {
      var k = id === 'hull' ? (readyNow ? 'built' : 'plan') : st(id), f = V4D + name + '-' + id;
      if (k === 'built') o.push('<img src="' + f + '.webp' + V4Q + '" alt="" style="' + pct(L[id], A) + '">');
      else { o.push('<i class="v4bp" style="' + pct(L[id], A) + ';' + msk(f + '-bp.webp' + V4Q) + '"></i>'); if (k === 'wip') o.push('<i class="v4wip" style="' + pct(L[id], A) + ';' + msk(f + '.webp' + V4Q) + '"></i>'); }
    }
    part(tank);
    if (st(tank) === 'built' && opt.fuel > 0) T.fuel.forEach(function (t) {
      o.push('<i class="v4fuel ' + t.tank + '" style="' + pct(t.box, A) + ';' + msk(V4D + name + '-fuel-' + t.tank + '.webp' + V4Q) + ';clip-path:inset(' + ((1 - opt.fuel) * 100).toFixed(2) + '% 0 0 0)"></i>');
    });
    Object.keys(L).forEach(function (id) { if (id !== tank && id !== 'hull') part(id); });
    part('hull');
    o.push('</div></div>');
    if (opt.hits) {
      /* the bigger parts first, so a small part set into a bigger one (the drive inside the ship tanks) stays clickable */
      var ids = Object.keys(A.parts).sort(function (a, b) { var ar = function (id) { var r = bounds(A.parts[id]); return (r[2] - r[0]) * (r[3] - r[1]); }; return ar(b) - ar(a); });
      o.push('<svg class="rb-svg v4hits" viewBox="0 0 ' + A.w + ' ' + A.h + '">' + ids.map(function (id) { return '<g class="rb-hit" data-t="' + id + '">' + A.parts[id].map(function (r) { return R(r[0], r[1], r[2] - r[0], r[3] - r[1], 4); }).join('') + '</g>'; }).join('') + '</svg>');
    }
    return o.join('');
  }
  var STAGE = { '7': 'ship', '11': 'ship', '15': 'ship', '14': 'ship', '10': 'ship', '13': 'ship', '8': 'ship', '9': 'ship', '12': 'ship', '6': 'ship', '5': 'ship', '4': 'booster', '3': 'booster', '2': 'booster', '1': 'booster' };
  var view = null, wasReady = null, topR = 0;
  /* THE HULL GOES ON (John, 1 Jan 2027): once the last part is built, the closed outside goes on and the pad shows the closed rocket from then on;
     the inside is under Parts. The build moment itself (rings, about 2 s) is made by the image and video team: this is only the page logic, with
     a plain stand-in (the ground view's closed rocket pictures, img/launch, faded in). OFF until John agrees: ?hull=1 tries it, ?hull=play
     plays the moment every time; otherwise it plays once per student (lk-hull-<as>). The finished moment drops in where the fade is */
  var HULL_ON = /[?&]hull=(1|play)/.test(location.search), HULL_KEY = 'lk-hull-' + (new URLSearchParams(location.search).get('as') || 'me'), HULL_TRY = /[?&]hull=play/.test(location.search);
  function hullSeen() { try { return localStorage.getItem(HULL_KEY) === '1'; } catch (e) { return false; } }
  function hullMark() { try { localStorage.setItem(HULL_KEY, '1'); } catch (e) { } }
  if (HULL_ON) (function () {
    var st = document.createElement('style');
    st.textContent = '.rb-hc{position:absolute;pointer-events:none}.rb:not(.out) .rb-hc{display:none}.rb-hc img{position:absolute;left:0;width:100%}' +
      '.rb-hc .hb{position:absolute;left:-40%;right:-40%;overflow:hidden}.rb-hc .hi{position:absolute;left:22.222%;width:55.556%}' +
      '.rb.out:has(.rb-hc) .rb-out.v4o,.rkt:has(.rb-hc)>div:not(.rb-hc){opacity:0}.rb.out:has(.rb-hc.play) .rb-out.v4o,.rkt:has(.rb-hc.play)>div:not(.rb-hc){opacity:1}' +
      '@media (prefers-reduced-motion:reduce){.rb-hc.play{animation:rbHullFade .9s ease .3s both}.rb.out:has(.rb-hc.play) .rb-out.v4o,.rkt:has(.rb-hc.play)>div:not(.rb-hc){animation:rbHullOut .9s ease .3s both}}' +
      '@keyframes rbHullFade{from{opacity:0}to{opacity:1}}@keyframes rbHullOut{from{opacity:1}to{opacity:0}}';
    document.head.appendChild(st);
  })();
  /* THE BUILD (John, 1 Jan 2027: "one ring at a time going up the rocket", 2 to 3 s, then the heat tiles "fly in to attach"). Pieces from
     "Make the ground view truly stunning" (img/launch/ring/, same frames as ship-turned and booster-turned: x -10..10 m, ship z 90..162,
     booster z 10..91.5, 16 px a metre). Steel rings are lowered on from the bottom up, breaking on the real seams, each easing down and seating;
     the cutaway under a ring goes as it seats, and the fins stand in for the cutaway's own. Then the tiles fly in from the windward side in six
     groups, bottom first, while the fins turn a quarter round to edge-on, and the finished pictures take over. About 2.9 s */
  var RING_Z = [10, 21.86, 31.01, 40.16, 49.31, 58.46, 67.61, 76.76, 85.91, 97.15, 108.65, 120.15, 131.65, 143.15, 154.65, 162];
  var RINGS = RING_Z.length - 1, R_T0 = 0.3, R_GAP = 0.1, R_DUR = 0.34, T_TILE = 1.85, T_GAP = 0.08, T_DUR = 0.3, T_FIN = 1.85, T_FINE = 2.55, T_END = 2.6, T_FADE = 0.3;
  var RG = 'img/launch/ring/', ZT = 162, ZH = 152, HULL_L = { ship: 'img/launch/ship-turned.webp', booster: 'img/launch/booster-turned.webp' };
  function hull(left, top, w, h, play) {
    var pos = function (part) { return part === 'ship' ? 'top:0;height:' + (72 / ZH * 100).toFixed(3) + '%' : 'top:' + ((ZT - 91.5) / ZH * 100).toFixed(3) + '%;height:' + (81.5 / ZH * 100).toFixed(3) + '%'; };
    var two = function (ship, boost, cls, st) { return (ship ? '<img alt="" class="' + (cls || '') + '" src="' + ship + '" style="' + pos('ship') + (st || '') + '">' : '') + (boost ? '<img alt="" class="' + (cls || '') + '" src="' + boost + '" style="' + pos('booster') + (st || '') + '">' : ''); };
    var o = '<div class="rb-hc' + (play ? ' play' : '') + '" style="left:' + left + 'px;top:' + top + 'px;width:' + w + 'px;height:' + h + 'px" aria-hidden="true">';
    var fin = two(HULL_L.ship, HULL_L.booster, 'hfinal');
    if (!play) return o + fin + '</div>';
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setTimeout(hullFade, 30); return o + fin + '</div>'; }
    for (var i = 0; i < RINGS; i++) {
      var z0 = RING_Z[i], z1 = RING_Z[i + 1], t = (ZT - z1) / ZH, hh = (z1 - z0) / ZH;
      o += '<div class="hb" data-i="' + i + '" style="top:' + (t * 100).toFixed(4) + '%;height:' + (hh * 100 + 0.05).toFixed(4) + '%;opacity:0">' +
        '<div class="hi" style="top:' + (-t / hh * 100).toFixed(4) + '%;height:' + (100 / hh).toFixed(4) + '%">' + two(RG + 'ship-steel.webp', RG + 'booster-steel.webp') + '</div>' +
        '<img class="rt" alt="" src="' + RG + 'ring-top.webp" style="position:absolute;left:' + (40 / 180 * 100 + (20 - 9) / 2 / 20 * 100 / 1.8).toFixed(3) + '%;width:' + (9 / 20 * 100 / 1.8).toFixed(3) + '%;top:0;height:' + (1.25 / (z1 - z0) * 100).toFixed(3) + '%;transform-origin:50% 100%"></div>';
    }
    for (var g = 1; g <= 6; g++) o += two(RG + 'ship-tiles-' + g + '.webp', null, 'htile', ';opacity:0');
    [0, 15, 30, 45, 60, 75, 90].forEach(function (d, k) { var n = ('0' + d).slice(-2); o += two(RG + 'ship-fins-' + n + '.webp', RG + 'booster-fins-' + n + '.webp', 'hfin', ';opacity:' + (k ? 0 : 1)); });
    o += fin.replace(/class="hfinal" src="([^"]+)" style="([^"]+)"/g, 'class="hfinal" src="$1" style="$2;opacity:0"');
    setTimeout(hullRun, 30);
    return o + '</div>';
  }
  /* reduced motion: a plain fade, run as a Web Animation because the site's reduced-motion rule switches CSS animations off */
  function hullFade() {
    [].slice.call(document.querySelectorAll('.rb-hc.play:not([data-run])')).forEach(function (hc) {
      hc.setAttribute('data-run', '1'); var rb = hc.parentNode, d = { duration: 900, delay: 300, fill: 'both' };
      hc.animate([{ opacity: 0 }, { opacity: 1 }], d);
      [].slice.call(rb.querySelectorAll(rb.classList.contains('rkt') ? ':scope>div:not(.rb-hc)' : '.rb-out.v4o')).forEach(function (c) { c.animate([{ opacity: 1 }, { opacity: 0 }], d); });
    });
  }
  function hullRun() {
    [].slice.call(document.querySelectorAll('.rb-hc.play:not([data-run])')).forEach(function (hc) {
      hc.setAttribute('data-run', '1');
      var hr = hc.getBoundingClientRect(), rb = hc.parentNode, seat = function (i) { return R_T0 + i * R_GAP + R_DUR; }, ms = function (x) { return x * 1000; };
      [].slice.call(hc.querySelectorAll('.hb')).forEach(function (b) {
        var i = +b.getAttribute('data-i'), d = { duration: ms(R_DUR), delay: ms(R_T0 + i * R_GAP), easing: 'cubic-bezier(.25,.6,.3,1)', fill: 'both' };
        b.animate([{ opacity: 0, transform: 'translateY(-260%)' }, { opacity: 1, offset: 0.3 }, { transform: 'translateY(3%)', offset: 0.85 }, { opacity: 1, transform: 'none' }], d);
        var rt = b.querySelector('.rt'); if (rt) rt.animate([{ transform: 'scaleY(1)', opacity: 1 }, { transform: 'scaleY(1)', opacity: 1, offset: 0.6 }, { transform: 'scaleY(0)', opacity: 0 }], d);
      });
      /* the cutaway: each ring's band goes from under it as it seats, bottom first */
      var cut = [].slice.call(rb.querySelectorAll(rb.classList.contains('rkt') ? ':scope>div:not(.rb-hc)' : '.rb-out.v4o')), end = seat(RINGS - 1) + 0.05;
      cut.forEach(function (c) {
        var r = c.getBoundingClientRect(), K = [{ offset: 0, clipPath: 'inset(-40% -60% 0% -60%)', opacity: 1 }];
        for (var i = 0; i < RINGS; i++) {
          var yTop = hr.top + hr.height * (ZT - RING_Z[i + 1]) / ZH, cover = Math.max(0, Math.min(1, (r.bottom - yTop) / r.height)), f = Math.max(0, seat(i) - 0.06) / end;
          var last = K[K.length - 1]; if (f <= last.offset) continue;
          K.push({ offset: f, clipPath: last.clipPath, opacity: 1 }, { offset: Math.min(1, f + 0.01), clipPath: 'inset(-40% -60% ' + (cover * 100).toFixed(2) + '% -60%)', opacity: 1 });
        }
        K.push({ offset: 1, clipPath: 'inset(-40% -60% 100% -60%)', opacity: 0 });
        c.animate(K, { duration: ms(end), fill: 'forwards' });
      });
      /* the tiles, six groups from the bottom, flying in from the windward side and settling */
      [].slice.call(hc.querySelectorAll('.htile')).forEach(function (el, g) {
        el.animate([{ opacity: 0, transform: 'translateX(-55%) rotate(-4deg)' }, { opacity: 1, offset: 0.45 }, { opacity: 1, transform: 'translateX(1.5%)', offset: 0.85 }, { opacity: 1, transform: 'none' }],
          { duration: ms(T_DUR), delay: ms(T_TILE + g * T_GAP), easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' });
      });
      /* the fins: out to the sides (as in the cutaway) until the tiles come, then turning to edge-on through the seven steps */
      var fins = [].slice.call(hc.querySelectorAll('.hfin')), steps = fins.length / 2, st = (T_FINE - T_FIN) / (steps - 1);
      fins.forEach(function (el, n) {
        var k = Math.floor(n / 2), on = T_FIN + (k - 0.5) * st, off = T_FIN + (k + 0.5) * st, tot = T_END + T_FADE, f = function (x) { return Math.max(0, Math.min(1, x / tot)); };
        var K = k === 0 ? [{ offset: 0, opacity: 1 }, { offset: f(off - 0.04), opacity: 1 }, { offset: f(off + 0.04), opacity: 0 }, { offset: 1, opacity: 0 }]
          : k === steps - 1 ? [{ offset: 0, opacity: 0 }, { offset: f(on - 0.04), opacity: 0 }, { offset: f(on + 0.04), opacity: 1 }, { offset: f(T_END), opacity: 1 }, { offset: 1, opacity: 0 }]
          : [{ offset: 0, opacity: 0 }, { offset: f(on - 0.04), opacity: 0 }, { offset: f(on + 0.04), opacity: 1 }, { offset: f(off - 0.04), opacity: 1 }, { offset: f(off + 0.04), opacity: 0 }, { offset: 1, opacity: 0 }];
        el.animate(K, { duration: ms(tot), fill: 'forwards' });
      });
      /* the finished pictures take over (their seams are softer and the fins cast a little shadow) */
      var fade = [{ opacity: 0 }, { opacity: 1 }], fd = { duration: ms(T_FADE), delay: ms(T_END), fill: 'forwards' };
      [].slice.call(hc.querySelectorAll('.hfinal')).forEach(function (el) { el.animate(fade, fd); });
      [].slice.call(hc.querySelectorAll('.hb,.htile')).forEach(function (el) { el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms(T_FADE), delay: ms(T_END + T_FADE), fill: 'forwards', composite: 'replace' }); });
    });
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function bounds(rs) { return [Math.min.apply(0, rs.map(function (r) { return r[0]; })), Math.min.apply(0, rs.map(function (r) { return r[1]; })), Math.max.apply(0, rs.map(function (r) { return r[2]; })), Math.max.apply(0, rs.map(function (r) { return r[3]; }))]; }
  /* one stage as svg: hull outline and the space inside, each part's blueprint or its finished picture, hatching on the next part */
  function stageSVG(name, st, viewBox, opt) {
    if (V4) return v4Stage(name, st, viewBox, opt);
    var A = ART[name], ARTX = window.ROCKET_ART, o = [], k = 'rb' + name + (opt.uid || '');
    o.push('<svg class="rb-svg" viewBox="' + viewBox.join(' ') + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs>');
    o.push('<clipPath id="' + k + 'v">' + R(viewBox[0], viewBox[1], viewBox[2], viewBox[3]) + '</clipPath>');
    o.push('<pattern id="' + k + 'h" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="14" fill="var(--scaf)"/></pattern>');
    o.push(ARTX.defs + '</defs><g clip-path="url(#' + k + 'v)">');
    o.push('<g class="rb-hull">' + A.hull + '</g>');
    o.push('<g class="rb-struct">' + ARTX.struct[name] + '</g>');
    /* every part is drawn from the one outline in rocket-art.js: dashed lines until it is built, then the finished drawing.
       The tanks are drawn after the fuel inside them, so the pipes and domes sit in front of it */
    var tank = name === 'ship' ? '6' : '2', P2 = ARTX.parts[name];
    Object.keys(A.parts).forEach(function (id) {
      if (id === tank) return;
      var s = st(id);
      if (s === 'built') o.push(ART.layer[id] ? '<image href="' + ART.layer[id] + '" width="' + A.w + '" height="' + A.h + '"/>' : '<g class="rb-part">' + P2[id] + '</g>');
      else o.push('<g class="rb-bp ' + s + '">' + P2[id] + '</g>');
    });
    /* fuel: the same share of each of the stage's tanks, filled from its own bottom, with a bright level line on top */
    if (st(tank) === 'built' && opt.fuel > 0) {
      o.push('<g class="rb-fuel">');
      ARTX.fuel[name].forEach(function (f) { var y = f[1] + (f[2] - f[1]) * (1 - opt.fuel); o.push('<g clip-path="url(#' + f[0] + ')"><rect x="0" y="' + y.toFixed(1) + '" width="' + A.w + '" height="' + (f[2] - y + 4).toFixed(1) + '" style="fill:url(#' + f[3] + ')"/><rect class="lvl" x="0" y="' + y.toFixed(1) + '" width="' + A.w + '" height="7"/></g>'); });
      o.push('</g>');
    }
    o.push(st(tank) === 'built' ? '<g class="rb-part">' + P2[tank] + '</g>' : '<g class="rb-bp ' + st(tank) + '">' + P2[tank] + '</g>');
    Object.keys(A.parts).forEach(function (id) { if (st(id) === 'wip') A.parts[id].forEach(function (r) { o.push('<rect class="rb-wip" x="' + r[0] + '" y="' + r[1] + '" width="' + (r[2] - r[0]) + '" height="' + (r[3] - r[1]) + '" fill="url(#' + k + 'h)"/>'); }); });
    if (opt.hits) Object.keys(A.parts).forEach(function (id) { o.push('<g class="rb-hit" data-t="' + id + '">' + A.parts[id].map(function (r) { return R(r[0], r[1], r[2] - r[0], r[3] - r[1], 6); }).join('') + '</g>'); });
    o.push('</g></svg>');
    return o.join('');
  }
  /* the part on its own, for its pop-up. A finished picture is shown no bigger than 1.5 times its own size; the blueprint is lines, any size */
  function pic(id, built) {
    var name = STAGE[id], A = ART[name], b = bounds(A.parts[id]), pad = Math.max(10, .08 * Math.max(b[2] - b[0], b[3] - b[1]));
    var vb = [Math.max(0, b[0] - pad), Math.max(0, b[1] - pad)]; vb.push(Math.min(A.w, b[2] + pad) - vb[0], Math.min(A.h, b[3] + pad) - vb[1]);
    var max = V4 ? 1.6 : 3, w = Math.min(220, vb[2] * max), h = Math.min(280, vb[3] * max), k = Math.min(w / vb[2], h / vb[3]);
    return '<div style="position:relative;width:' + Math.round(vb[2] * k) + 'px;height:' + Math.round(vb[3] * k) + 'px">' + stageSVG(name, function (q) { return q === id ? (built ? 'built' : 'plan') : 'plan'; }, vb, { uid: 'p', fuel: 0 }) + '</div>';
  }
  /* draw into box. T = the parts, state(t) = built, wip or plan; fuel = {booster, ship}, each 0 to 1 (the booster fills first, John 29 Dec); ready = every part built;
     pad = where the launch mount is in the box ({x, y, h}: its top centre and the rocket's height there), for the finished rocket */
  function draw(box, T, state, fuel, ready, pad) {
    var W = box.clientWidth, H = box.clientHeight, PH = innerWidth <= 600;
    var fb = typeof fuel === 'object' ? fuel.booster : fuel, fs = typeof fuel === 'object' ? fuel.ship : fuel;
    var closeNow = false; readyNow = !!ready;
    if (wasReady !== ready) { closeNow = ready && wasReady === false; view = ready && !closeNow ? 'out' : ready ? 'in' : null; wasReady = ready; }
    var st = function (id) { return T[id] ? state(T[id]) : 'plan'; };
    var S = ART.ship, Bo = ART.booster, o = [];
    var LW = PH ? 128 : 168, RW = PH ? 0 : 140, GAP = PH ? 0 : 140, M = 14, s, sx, sy, bx, by;
    /* a phone shows one stage at a time, the ship or the booster, fitted to the screen (the switch is on the page) */
    topR = 0;
    if (PH && !api.phone) { api.phone = 'ship'; Object.keys(STAGE).some(function (id) { if (T[id] && state(T[id]) === 'wip') { api.phone = STAGE[id]; return true; } }); }
    var one = PH ? api.phone : null;
    if (PH) {
      H = Math.max(440, Math.round(innerHeight - (box.getBoundingClientRect().top + scrollY) - 12 - 84));   /* 84: room for the Launch button fixed at the bottom (rocket.html) */ box.style.height = H + 'px'; box.style.marginBottom = '100px';   /* the Launch button's place, so it never sits over the launch tower when the page opens */
      var A1 = ART[one], TOP = ready ? 52 : 0; topR = TOP; /* room for the Outside / Inside switch once the rocket is ready */
      s = Math.min((H - 2 * M - TOP) / A1.h, (W - LW - 2 * M) / A1.w);
      sx = bx = LW + M + Math.max(0, (W - LW - 2 * M - A1.w * s) / 2) * .5; sy = by = TOP + (H - TOP - A1.h * s) / 2;
    }
    else if (W < 700) {
      /* a narrow, tall box (an upright tablet): the ship stands above the booster, as on the pad, with the labels either side */
      var GV = 28; LW = 150; RW = 130;
      s = Math.min((H - 2 * M - GV) / (S.h + Bo.h), (W - LW - RW - 2 * M) / Math.max(S.w, Bo.w));
      var top = Math.max(M, (H - (S.h + Bo.h) * s - GV) / 2), cx = LW + M + (W - LW - RW - 2 * M) / 2;
      sx = cx - S.w * s / 2; sy = top; bx = cx - Bo.w * s / 2; by = top + S.h * s + GV;
    }
    else {
      s = Math.min((H - 2 * M) / Bo.h, (W - LW - RW - GAP - 4 * M) / (S.w + Bo.w));
      var used = LW + RW + GAP + 2 * M + (S.w + Bo.w) * s, x = Math.max(0, (W - used) / 2);
      sx = x + LW + M; bx = sx + S.w * s + GAP; by = (H - Bo.h * s) / 2; sy = by + (Bo.h - S.h) * s;
    }
    var outV = ready && view === 'out';
    document.body.classList.toggle('rpad', !!(outV && pad && (!PH || V4)));
    o.push('<div class="rb' + (outV ? ' out' : '') + '" style="width:' + W + 'px;height:' + H + 'px">');
    if (one !== 'booster') o.push('<div class="rb-st rb-ship" style="left:' + sx + 'px;top:' + sy + 'px;width:' + S.w * s + 'px;height:' + S.h * s + 'px">' + stageSVG('ship', st, [0, 0, S.w, S.h], { hits: !outV, fuel: fs }) + '</div>');
    if (one !== 'ship') o.push('<div class="rb-st rb-boost" style="left:' + bx + 'px;top:' + by + 'px;width:' + Bo.w * s + 'px;height:' + Bo.h * s + 'px">' + stageSVG('booster', st, [0, 0, Bo.w, Bo.h], { hits: !outV, fuel: fb }) + '</div>');
    if (ready) {
      /* the closed rocket: ship on the booster's staging ring, standing on the launch mount (or centred, on a phone) */
      var tall = S.oh + Bo.oh - 6, k2, cx, bottom;
      if (pad && (!PH || V4)) { k2 = pad.h / tall; cx = pad.x; bottom = pad.y; } else { k2 = Math.min((H - topR - 2 * M) / tall, (W - 2 * M) / Bo.ow); cx = W / 2; bottom = topR + (H - topR + tall * k2) / 2; }
      var top = bottom - tall * k2;
      var shipOut = 'left:' + (cx - S.ow * k2 / 2) + 'px;top:' + top + 'px;width:' + S.ow * k2 + 'px', boostOut = 'left:' + (cx - Bo.ow * k2 / 2) + 'px;top:' + (top + (S.oh - 6) * k2) + 'px;width:' + Bo.ow * k2 + 'px';
      var shipIn = 'left:' + (sx + ((S.w - S.ow) / 2 - 2) * s) + 'px;top:' + (sy + 6 * s) + 'px;width:' + S.ow * s + 'px', boostIn = 'left:' + (bx + (Bo.w - Bo.ow) * s / 2) + 'px;top:' + (by + 10 * s) + 'px;width:' + Bo.ow * s + 'px';
      if (one === 'ship') boostIn = boostOut; else if (one === 'booster') shipIn = shipOut;   /* the stage not shown just fades in where it ends up */
      if (V4) {
        /* the approved picture has no closed outside yet (ChatGPT, asked 30 Dec): the cutaway with its hull on stands on the pad, ship on the booster */
        var hS = function (st, h) { return st + ';height:' + h + 'px'; };
        shipOut = hS(shipOut, S.oh * k2); boostOut = hS(boostOut, Bo.oh * k2);
        shipIn = one === 'booster' ? shipOut : 'left:' + sx + 'px;top:' + sy + 'px;width:' + S.w * s + 'px;height:' + S.h * s + 'px';
        boostIn = one === 'ship' ? boostOut : 'left:' + bx + 'px;top:' + by + 'px;width:' + Bo.w * s + 'px;height:' + Bo.h * s + 'px';
        var full = function () { return 'built'; };
        o.push('<div class="rb-out v4o" style="' + (outV ? shipOut : shipIn) + '" data-in="' + shipIn + '" data-out="' + shipOut + '">' + v4Stage('ship', full, [0, 0, S.w, S.h], { fuel: fs }) + '</div>');
        o.push('<div class="rb-out v4o" style="' + (outV ? boostOut : boostIn) + '" data-in="' + boostIn + '" data-out="' + boostOut + '">' + v4Stage('booster', full, [0, 0, Bo.w, Bo.h], { fuel: fb }) + '</div>');
        if (HULL_ON && outV) { var hh = bottom - top, hw = hh * 20 / 152.5, play = HULL_TRY || !hullSeen(); o.push(hull(cx - hw / 2, top, hw, hh, play)); if (play) hullMark(); }
      } else {
      o.push('<img class="rb-out" alt="" src="' + IMG + S.out + '" style="' + (outV ? shipOut : shipIn) + '" data-in="' + shipIn + '" data-out="' + shipOut + '">');
      o.push('<img class="rb-out" alt="" src="' + IMG + Bo.out + '" style="' + (outV ? boostOut : boostIn) + '" data-in="' + boostIn + '" data-out="' + boostOut + '">');
      }
      o.push('<div class="seg rb-view" role="group" aria-label="View"><button aria-pressed="' + outV + '" data-rbv="out">' + (V4 ? 'On the pad' : 'Outside') + '</button><button aria-pressed="' + !outV + '" data-rbv="in">' + (V4 ? 'Parts' : 'Inside') + '</button></div>');
    }
    if (!outV) {
      o.push('<svg class="rb-lines" width="' + W + '" height="' + H + '" aria-hidden="true"></svg>');
      Object.keys(STAGE).forEach(function (id) {
        var t = T[id]; if (!t || (one && STAGE[id] !== one)) return; var k = st(id), name = STAGE[id], left = PH || (name === 'ship' && id !== '13' && id !== '8');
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
      function stack() {
        var y = M - 6 + topR; L.forEach(function (a) { a.y = Math.max(a.ay - a.h / 2, y); y = a.y + a.h + 4; });
        var over = y - 4 - (H - M + 6); if (over > 0) { y = H - M + 6; L.slice().reverse().forEach(function (a) { a.y = Math.min(a.y, y - a.h); y = a.y - 4; }); }
      }
      /* a name's line as drawn below; if two lines cross, the two names swap places (parts side by side at one height) */
      function seg(a) { var cy = a.y + a.h / 2, ex = side === 'L' ? edgeL + 6 : (side === 'S' ? edgeS : edgeR) - 6; return [ex, cy, a.ax, !a.fixed && cy >= a.y0 && cy <= a.y1 ? cy : a.ay]; }
      function cross(a, b) {
        var p = seg(a), q = seg(b), d = function (x1, y1, x2, y2, x3, y3) { return (x2 - x1) * (y3 - y1) - (y2 - y1) * (x3 - x1); };
        var d1 = d(p[0], p[1], p[2], p[3], q[0], q[1]), d2 = d(p[0], p[1], p[2], p[3], q[2], q[3]), d3 = d(q[0], q[1], q[2], q[3], p[0], p[1]), d4 = d(q[0], q[1], q[2], q[3], p[2], p[3]);
        return d1 * d2 < 0 && d3 * d4 < 0;
      }
      stack();
      for (var it = 0; it < 10; it++) {
        var hit = false;
        for (var i = 0; i < L.length - 1 && !hit; i++) for (var j = i + 1; j < L.length && !hit; j++) if (cross(L[i], L[j])) { var t = L[i]; L[i] = L[j]; L[j] = t; hit = true; }
        if (!hit) break; stack();
      }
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
  /* the rocket standing on Home's pad (rocket.html?home=1): one stage's layers, at the student's build stage (state(id) = built, wip or plan) */
  function padStage(name, state, fuel, ready) { readyNow = !!ready; return v4Stage(name, state, [0, 0, ART[name].w, ART[name].h], { fuel: fuel }); }
  /* the closed rocket for Home's pad: plays the rings once per student, like the rocket page */
  function padHull(left, top, w, h) { if (!HULL_ON) return ''; var play = HULL_TRY || !hullSeen(); if (play) hullMark(); return hull(left, top, w, h, play); }
  var api = { draw: draw, pic: pic, setView: setView, ART: ART, phone: null, v4: V4, padStage: padStage, padHull: padHull };
  return api;
})();
