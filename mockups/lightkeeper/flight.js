/* The launch flight (John, 29 Dec): students may launch with any amount of fuel. The booster fills over the first 10 stars, the ship over the next 5.
   A side-on, two-dimensional flight: the camera zooms out as the rocket climbs, the ship's path is dotted and the booster's dashed.
   1 to 11 stars fall back, each further round the planet; 12 coasts up and relights into orbit; 13 and 14 relight at the lowest point into longer
   ellipses; 15 relights and escapes (simplified: by our figures a full ship can't, so that burn is given the push it needs).
   The flight model is tools/rocket/flight-model.py; its masses are guesses. Stand-in pictures until ChatGPT's arrive.
   LK_FLIGHT.run({stars, onDone(kind)}): kind is "fall", "orbit", "ellipse" or "escape". */
(function () {
  'use strict';
  var GM = 3.986e14, RE = 6371e3, G0 = 9.81;
  var PB = 3650e3, DB = 290e3, PS = 1550e3, DS = 120e3, PAY = 50e3, TB = 80e6, IB = 345, TS = 15e6, IS = 375;

  /* ---------- the flight model (a copy of tools/rocket/flight-model.py) ---------- */
  function simulate(n) {
    var fb = Math.min(1, n / 10), fs = Math.max(0, Math.min(1, (n - 10) / 5)), pb = fb * PB, ps = fs * PS;
    var res = Math.min(0.07 * PB, 0.25 * pb), left = pb - res, sl = ps;
    var th = 0, r = RE, vr = 0, vt = 0, t = 0, m = DB + pb + DS + PAY + ps, ph = 'b1', maxh = 0, tmax = 0, qmax = 0, tq = 0;
    var S = [], ev = [], out = { stars: n, S: S, ev: ev }, stage = null, thOrb = 0, lastVr = 0, k = 0, ang = 0, eng = 0, boostK = 1, prevPh = '';
    function orb() {
      var E = (vr * vr + vt * vt) / 2 - GM / r, hv = r * vt;
      if (E >= 0) return { E: E };
      var a = -GM / (2 * E), e = Math.sqrt(Math.max(0, 1 + 2 * E * hv * hv / (GM * GM)));
      return { E: E, per: a * (1 - e) - RE, apo: a * (1 + e) - RE };
    }
    function push() {
      S.push({ t: t, x: r * Math.sin(th), y: r * Math.cos(th) - RE, a: th + ang, e: eng, f: sl / PS, bf: ph === 'b1' ? (left + res) / PB : null, h: r - RE, v: Math.hypot(vr, vt) });
    }
    function E(name) { ev.push({ t: t, n: name }); }
    E('Liftoff'); push();
    var guard = 0;
    while (guard++ < 400000) {
      var h = r - RE, g = GM / (r * r), v = Math.hypot(vr, vt);
      if (h > maxh) { maxh = h; tmax = t; }
      var rho = 1.225 * Math.exp(-Math.max(h, 0) / 8500), q = 0.5 * rho * v * v, D = q * 0.5 * 63.6;
      if (q > qmax && ph === 'b1') { qmax = q; tq = t; }
      var ar = -g + vt * vt / r - (v > 0 ? D / m * vr / v : 0), at = -vr * vt / r - (v > 0 ? D / m * vt / v : 0);
      var T = 0, u = 0, er = 0, et = 0, burn = ph === 'b1' || ph === 's1' || ph === 's2' || ph === 's3', dt = burn || h < 120e3 ? 0.5 : 4;
      if (ph === 'b1') {
        T = TB; u = Math.min(left, T / (IB * G0) * dt); left -= u;
        var p = 88 * Math.PI / 180 * Math.min(1, Math.pow(Math.max(h, 0) / 80e3, 0.55)); er = Math.cos(p); et = Math.sin(p); ang = p; eng = 33;
        if (left <= 0) {
          m -= DB + res; stage = { t: t, th: th, r: r, vr: vr, vt: vt, ang: ang, res: res, hot: sl > 0 };
          E('Booster engines off'); E(sl > 0 ? 'Hot staging' : 'Stage separation'); ph = sl > 0 ? 's1' : 'coast';
        }
      } else if (ph === 's1') {
        T = TS; u = Math.min(sl, T / (IS * G0) * dt); sl -= u;
        var vrd = (190e3 - h) / 90, an = (vrd - vr) / 15 + g - vt * vt / r, s = Math.max(-0.6, Math.min(0.95, an / (T / m)));
        er = s; et = Math.sqrt(1 - s * s); ang = Math.atan2(et, er); eng = 9;
        var o = orb();
        if (o.per !== undefined && o.per > 50e3) { ph = 'c1'; E('Ship engines off'); }
        else if (sl <= 0) { ph = 'coast'; E('Ship engines off'); }
      } else if (ph === 'c1') {
        eng = 0; ang = Math.atan2(vt, vr);
        if (vr <= 0) { ph = 's2'; E('Relight'); }
      } else if (ph === 's2') {
        T = TS; u = Math.min(sl, T / (IS * G0) * dt); sl -= u; er = vr / v; et = vt / v; ang = Math.atan2(vt, vr); eng = 6;
        var o2 = orb();
        if (o2.per !== undefined && o2.per > 180e3) { ph = 'orbit'; thOrb = th; E('Orbit'); out.orbit = o2; }
        else if (sl <= 0) { ph = 'coast'; E('Ship engines off'); }
      } else if (ph === 'orbit') {
        eng = 0; ang = Math.atan2(vt, vr);
        /* 13 to 15 stars: relight at the lowest point, along the direction of travel */
        if (n >= 13 && th - thOrb > Math.PI / 2 && lastVr < 0 && vr >= 0) {
          ph = 's3'; E('Relight');
          if (n >= 15) { /* simplified: the push needed to escape, from the fuel that is left */
            var vt2 = Math.sqrt(2 * GM / r + 2600 * 2600) * 1.03, need = vt2 - v, have = IS * G0 * Math.log(m / (m - sl));
            boostK = Math.max(1, need / have);
          }
        }
        if (n < 13 && th - thOrb > 2 * Math.PI) { out.kind = 'orbit'; break; }
      } else if (ph === 's3') {
        T = TS; u = Math.min(sl, T / (IS * G0) * dt); sl -= u; er = vr / v; et = vt / v; ang = Math.atan2(vt, vr); eng = 6;
        var o3 = orb();
        if (n >= 15 && o3.E >= 0.5 * 2600 * 2600) { sl = 0; }
        if (sl <= 0) {
          sl = 0; eng = 0; ph = 'final'; thOrb = th; var o4 = orb();
          if (o4.E >= 0) { E('Escaping Earth'); out.kind = 'escape'; } else { E('Ship engines off'); out.kind = 'ellipse'; out.orbit = o4; }
        }
      } else if (ph === 'final') {
        eng = 0; ang = Math.atan2(vt, vr);
        if (out.kind === 'escape' && r > 17 * RE) break;
        if (out.kind === 'ellipse' && th - thOrb > 2 * Math.PI) break;
      } else if (ph === 'coast') {
        eng = 0; ang = Math.atan2(vt, vr);
      }
      lastVr = vr;
      m -= u; if (T) { ar += T / m * er; at += T / m * et; }
      if (ph === 's3' && boostK > 1) { ar += (boostK - 1) * T / m * er; at += (boostK - 1) * T / m * et; }
      vr += ar * dt; vt += at * dt; r += vr * dt; th += vt / r * dt; t += dt;
      if (burn || ph !== prevPh || (k++ % (dt < 1 ? 2 : 1)) === 0) push();
      prevPh = ph;
      if (ph === 'coast' && r - RE < 0 && t > 10) { r = RE; push(); out.kind = 'fall'; E('Fell back to Earth'); break; }
    }
    if (!out.kind) out.kind = 'fall';
    push();
    out.maxh = maxh; out.tmax = tmax; out.range = th * RE; out.tEnd = t; out.boost = boostK > 1;
    if (tq > 0) ev.splice(1, 0, { t: tq, n: 'Max-Q' });
    if (out.kind === 'fall' && n > 1) ev.push({ t: tmax, n: 'Highest point' });
    out.B = stage ? boosterPath(stage) : [];
    if (stage) { ev.push({ t: stage.t + out.Bdur * 0.06, n: 'Boostback' }); ev.push({ t: stage.t + out.Bdur, n: 'Booster caught' }); }
    ev.sort(function (a, b) { return a.t - b.t; });
    return out;

    /* the booster's way home is drawn, not modelled: a smooth curve from where it let go back to the tower */
    function boosterPath(s0) {
      var x0 = s0.th * RE, h0 = s0.r - RE, dur = Math.max(120, Math.min(420, 120 + h0 / 1000 * 3.2)), B = [];
      out.Bdur = dur;
      var P0 = [x0, h0], P1 = [x0 + s0.vt * dur / 3 * 0.45, h0 + Math.max(0, s0.vr) * dur / 3 * 0.45], P2 = [x0 * 0.12, Math.max(h0 * 1.05, 1500)], P3 = [0, 30]; /* caught by the tower's arms, its base about 30 m above the mount */
      for (var i = 0; i <= 200; i++) {
        var u = i / 200, w = 1 - u, bx = w * w * w * P0[0] + 3 * w * w * u * P1[0] + 3 * w * u * u * P2[0] + u * u * u * P3[0], by = w * w * w * P0[1] + 3 * w * w * u * P1[1] + 3 * w * u * u * P2[1] + u * u * u * P3[1];
        var ph2 = bx / RE, rr = RE + by, flip = Math.min(1, u / 0.15), on = u < 0.012 && s0.hot ? 3 : u > 0.05 && u < 0.2 ? 13 : u > 0.92 ? (u < 0.96 ? 13 : 3) : 0;
        var fuel = u < 0.05 ? 1 : u < 0.2 ? 1 - 0.75 * (u - 0.05) / 0.15 : u < 0.92 ? 0.25 : 0.25 * (1 - (u - 0.92) / 0.08);
        B.push({ t: s0.t + u * dur, x: rr * Math.sin(ph2), y: rr * Math.cos(ph2) - RE, a: ph2 + s0.ang * (1 - flip), e: on, bf: fuel * s0.res / PB, h: by, v: 0 });
      }
      for (var j = 1; j < B.length; j++) { var a = B[j - 1], b = B[j]; b.v = Math.hypot(b.x - a.x, b.y - a.y) / (b.t - a.t); }
      B[0].v = Math.hypot(s0.vr, s0.vt); var Z = B[B.length - 1]; Z.v = 0; Z.e = 0; Z.bf = 0;
      for (var z = B.length - 12; z < B.length - 1; z++) B[z].v *= (B.length - 1 - z) / 12; /* slowing to a stop in the arms */
      return B;
    }
  }

  /* ---------- playback: sim seconds to screen seconds (burns slower, coasts faster), about 20 to 45 s ---------- */
  function timeline(F) {
    var K = [0], S = F.S, endB = F.B.length ? F.B[F.B.length - 1].t : 0;
    for (var i = 1; i < S.length; i++) if (S[i].e !== S[i - 1].e) K.push(S[i].t);
    K.push(F.tEnd); K = K.filter(function (v, i, a) { return i === 0 || v > a[i - 1] + 0.01; });
    var seg = [];
    for (var j = 0; j < K.length - 1; j++) {
      var t0 = K[j], t1 = K[j + 1], mid = at(S, (t0 + t1) / 2), dur = t1 - t0, d;
      if (j === 0) d = Math.max(3.5, Math.min(13, dur / 11));
      else if (mid.e) d = Math.max(2.5, Math.min(10, dur / 35));
      else d = Math.max(3, Math.min(8, dur / 400));
      if (!mid.e && t0 < endB && t1 > endB) d = Math.max(d, 5);
      seg.push({ t0: t0, t1: t1, d: d, first: j === 0 });
    }
    var tot = 0; seg.forEach(function (s) { s.p0 = tot; tot += s.d; });
    return { seg: seg, total: tot, simAt: function (p) {
      for (var i = 0; i < seg.length; i++) { var s = seg[i]; if (p <= s.p0 + s.d) { var f = Math.max(0, (p - s.p0) / s.d); if (s.first) f = Math.pow(f, 1.5); return s.t0 + f * (s.t1 - s.t0); } }
      return F.tEnd;
    } };
  }
  function at(A, t) {
    if (!A.length) return null; if (t <= A[0].t) return A[0]; if (t >= A[A.length - 1].t) return A[A.length - 1];
    var lo = 0, hi = A.length - 1; while (hi - lo > 1) { var mi = (lo + hi) >> 1; if (A[mi].t <= t) lo = mi; else hi = mi; }
    var a = A[lo], b = A[hi], f = (t - a.t) / (b.t - a.t || 1), o = {};
    for (var k in a) o[k] = typeof a[k] === 'number' && typeof b[k] === 'number' ? a[k] + (b[k] - a[k]) * f : a[k];
    o.e = f < 0.5 ? a.e : b.e; o.i = lo; return o;
  }

  /* ---------- drawing ---------- */
  var CSS = '.fl-ov{position:fixed;inset:0;z-index:85;background:var(--fl-sky-high);color:var(--ink);overflow:hidden}' +
    '.fl-ov canvas{position:absolute;inset:0;width:100%;height:100%}' +
    '.fl-skip{position:absolute;right:20px;top:20px;z-index:3;background:rgba(6,9,24,.85)}' +
    '.fl-cap{position:absolute;left:50%;top:22px;transform:translateX(-50%);padding:8px 20px;border-radius:12px;background:var(--fl-hud);font:800 1.35rem var(--font-head);white-space:nowrap;transition:opacity .4s}' +
    '.fl-hud{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:20px;align-items:center;padding:10px 18px;border-radius:14px;background:var(--fl-hud);border:1px solid var(--edge2);max-width:calc(100% - 24px)}' +
    '.fl-hud .k{font:800 var(--fs-cap) var(--font-head);letter-spacing:.08em;text-transform:uppercase;color:var(--mut)}' +
    '.fl-clock{text-align:center;min-width:8.5em}.fl-clock b{display:block;font:800 1.6rem var(--font-head);font-variant-numeric:tabular-nums}.fl-clock .ev{font-size:var(--fs-cap);color:var(--mut);min-height:1.3em;white-space:nowrap}' +
    '.fl-st{display:grid;grid-template-columns:auto auto;grid-template-rows:auto 1fr;column-gap:12px;align-items:center}.fl-st .k{grid-column:1/3}' +
    '.fl-dial{width:150px;height:92px;display:block}.fl-dial text{fill:var(--ink);font-family:var(--font-head)}' +
    '.fl-side{display:flex;flex-direction:column;gap:4px;min-width:118px;white-space:nowrap}.fl-eng{width:54px;height:54px;display:block}.fl-eng circle{stroke:var(--ink);stroke-width:1.2;fill:none}.fl-eng circle.on{fill:var(--fl-plume);stroke:var(--fl-plume)}' +
    '.fl-side .lit{font-size:var(--fs-cap);color:var(--mut)}' +
    '.fl-bar{display:grid;grid-template-columns:4.6em 1fr;align-items:center;gap:6px;font-size:var(--fs-cap);color:var(--mut)}' +
    '.fl-bar i{display:block;height:9px;border-radius:5px;background:rgba(255,255,255,.1);border:1px solid var(--edge2);position:relative;overflow:hidden}' +
    '.fl-bar i u{position:absolute;left:0;top:0;bottom:0;text-decoration:none}' +
    '.fl-bar.ox u{background:var(--rk-lox2)}.fl-bar.me u{background:var(--rk-fuel)}' +
    '.fl-st.off{opacity:.45}' +
    '.fl-end{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);z-index:4;text-align:center;padding:24px 34px;border-radius:18px;background:var(--fl-hud);border:1px solid var(--edge2);width:min(520px,calc(100% - 32px));box-sizing:border-box}' +
    '.fl-end h2{font-size:1.9rem;margin:6px 0 8px}.fl-end p{margin:0 0 8px}.fl-end .facts{color:var(--mut);margin:0 0 6px}.fl-end .done{margin-top:12px;min-width:140px}' +
    '@media (max-width:600px){.fl-hud{top:10px;bottom:auto;left:8px;right:8px;transform:none;max-width:none;gap:6px 10px;padding:8px 10px;flex-wrap:wrap;justify-content:space-between}.fl-clock{order:-1;flex:1 0 100%;display:flex;gap:10px;align-items:baseline;justify-content:center;min-width:0}.fl-clock .k{display:none}.fl-clock b{font-size:1.15rem}' +
    '.fl-st{grid-template-columns:auto;column-gap:0}.fl-st .k{grid-column:1}.fl-dial{width:112px;height:69px}.fl-side{min-width:0}.fl-eng{display:none}.fl-side .lit{display:none}.fl-bar{grid-template-columns:4.2em 64px}' +
    '.fl-cap{display:none}.fl-skip{top:auto;bottom:20px;right:12px}}';

  function col(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#888'; }
  function hex(c) { var m = /^#([0-9a-f]{6})$/i.exec(c); if (!m) return [128, 128, 128]; var v = parseInt(m[1], 16); return [v >> 16, (v >> 8) & 255, v & 255]; }
  function mix(a, b, f) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * f); }).join(',') + ')'; }
  function fmt(n) { return Math.round(n).toLocaleString('en-GB'); }
  function clock(t) { var s = Math.max(0, Math.floor(t)), h = Math.floor(s / 3600), mm = Math.floor(s / 60) % 60, ss = s % 60; return (h ? h + ':' + String(mm).padStart(2, '0') : String(mm).padStart(2, '0')) + ':' + String(ss).padStart(2, '0'); }

  /* a dial for each stage: speed on the arc, height underneath. On the ship's, marks for the speeds needed for orbit and to escape,
     worked out at its present height (both drop as it climbs) */
  var DMAX = { booster: 10000, ship: 45000 };
  function arcPt(f, R) { var a = Math.PI * (1 - f); return [75 + R * Math.cos(a), 78 - R * Math.sin(a)]; }
  function arc(f0, f1, R) { var p0 = arcPt(f0, R), p1 = arcPt(f1, R); return 'M' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + 'A' + R + ' ' + R + ' 0 0 1 ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1); }
  function engSVG(n) {
    /* booster: 3 in the centre, 10 round them, 20 round the edge; ship: 3 sea-level engines in the centre, 6 vacuum engines round them */
    var rings = n === 33 ? [[3, 5, 3.2], [10, 14, 3.2], [20, 23.5, 3]] : [[3, 6, 4.2], [6, 18, 6]], o = [];
    rings.forEach(function (rg, ri) { for (var i = 0; i < rg[0]; i++) { var a = 2 * Math.PI * i / rg[0] - Math.PI / 2; o.push('<circle data-r="' + ri + '" cx="' + (27 + rg[1] * Math.cos(a)).toFixed(1) + '" cy="' + (27 + rg[1] * Math.sin(a)).toFixed(1) + '" r="' + rg[2] + '"/>'); } });
    return '<svg class="fl-eng" viewBox="0 0 54 54" aria-hidden="true">' + o.join('') + '</svg>';
  }
  function stageHTML(id, name, eng) {
    var marks = id === 'ship' ? '<path class="mk-o" stroke="var(--ink)" stroke-width="2"/><path class="mk-e" stroke="var(--ink)" stroke-width="2"/><text class="tk-o" font-size="11" text-anchor="middle">Orbit</text><text class="tk-e" font-size="11" text-anchor="middle">Escape</text>' : '';
    return '<div class="fl-st" data-s="' + id + '"><div class="k">' + name + '</div>' +
      '<svg class="fl-dial" viewBox="0 0 150 92" role="img" aria-label="' + name + ' speed and height"><path d="' + arc(0, 1, 58) + '" stroke="rgba(255,255,255,.16)" stroke-width="9" fill="none"/>' +
      '<path class="sp" d="" stroke="var(--fl-air)" stroke-width="9" fill="none"/>' + marks +
      '<text class="v" x="75" y="66" font-size="21" font-weight="800" text-anchor="middle">0</text><text x="75" y="80" font-size="11" text-anchor="middle" opacity=".75">km/h</text>' +
      '</svg>' +
      '<div class="fl-side"><div class="nums"><span class="k">Height</span> <b class="hgt">0 km</b></div>' + engSVG(eng) + '<div class="lit">0 engines lit</div>' +
      '<div class="fl-bar ox">Oxygen<i><u></u></i></div><div class="fl-bar me">Methane<i><u></u></i></div></div></div>';
  }
  function dialSet(el, id, v, h) {
    var max = DMAX[id], f = Math.min(1, v * 3.6 / max);
    el.querySelector('.sp').setAttribute('d', f > 0.002 ? arc(0, f, 58) : '');
    el.querySelector('.v').textContent = fmt(v * 3.6);
    if (id === 'ship') {
      var r = RE + Math.max(0, h), vo = Math.sqrt(GM / r) * 3.6, ve = Math.sqrt(2 * GM / r) * 3.6;
      var go = Math.min(1, vo / max), ge = Math.min(1, ve / max), gap = Math.max(0, 0.16 - (ge - go)) / 2;
      [['o', vo, go - gap], ['e', ve, ge + gap]].forEach(function (m) {
        var g = Math.min(1, m[1] / max), a = arcPt(g, 50), b = arcPt(g, 67), t = arcPt(Math.max(0.02, Math.min(0.98, m[2])), 80), mk = el.querySelector('.mk-' + m[0]), tk = el.querySelector('.tk-' + m[0]);
        mk.setAttribute('d', 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1));
        tk.setAttribute('x', t[0].toFixed(1)); tk.setAttribute('y', (t[1] + 3).toFixed(1)); tk.setAttribute('text-anchor', m[2] > 0.72 ? 'end' : m[2] < 0.28 ? 'start' : 'middle');
      });
    }
  }

  function run(opt) {
    var n = Math.max(1, Math.min(15, opt.stars | 0)), F = simulate(n), TL = timeline(F);
    if (!document.getElementById('fl-css')) { var st = document.createElement('style'); st.id = 'fl-css'; st.textContent = CSS; document.head.appendChild(st); }
    var C = { sky0: hex(col('--fl-sky-low')), sky1: hex(col('--fl-sky-high')), earth: col('--fl-earth'), earth2: col('--fl-earth2'), air: col('--fl-air'), ship: col('--fl-ship'), boost: col('--fl-boost'), plume: col('--fl-plume'), steel: col('--rk-steel'), steam: col('--fl-steam'), star: col('--sc-star'), tower: col('--fl-tower') };
    var ov = document.createElement('div'); ov.className = 'fl-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Launch');
    ov.innerHTML = '<canvas></canvas><button class="quiet fl-skip">Skip</button><div class="fl-cap" aria-live="polite"></div>' +
      '<div class="fl-hud"><div class="fl-clock"><div class="k">Time</div><b>T+00:00</b><div class="ev"></div></div>' + stageHTML('booster', 'Booster', 33) + stageHTML('ship', 'Ship', 9) + '</div>';
    document.body.appendChild(ov);
    var cv = ov.querySelector('canvas'), ctx = cv.getContext('2d'), cap = ov.querySelector('.fl-cap'), hud = ov.querySelector('.fl-hud'), skip = ov.querySelector('.fl-skip');
    var W = 0, H = 0, dpr = 1, PH = false;
    function size() { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; PH = W <= 600; cv.width = W * dpr; cv.height = H * dpr; }
    size(); addEventListener('resize', size);
    var stars = []; (function () { var a = 11; for (var i = 0; i < 160; i++) { a = (a * 16807) % 2147483647; var x = a / 2147483647; a = (a * 16807) % 2147483647; var y = a / 2147483647; a = (a * 16807) % 2147483647; stars.push([x, y, 0.4 + 0.6 * a / 2147483647]); } })();
    var cam = null, p = 0, last = performance.now(), raf = 0, done = false, evShown = -1, capT = 0, ended = false;
    skip.focus();

    function usable() { var ec = ov.querySelector('.fl-end'); if (ec) { var eb = ec.getBoundingClientRect(); return { top: 20, bot: eb.top - 12 }; } var hb = hud.getBoundingClientRect(); return PH ? { top: hb.bottom + 16, bot: H - 84 } : { top: 70, bot: hb.top - 10 }; }
    function target(t, t2) {
      var s = at(F.S, t), s2 = at(F.S, t2 || t), b = F.B.length && t >= F.B[0].t ? at(F.B, t) : null, pts = [[0, -20], [0, 330], [s.x, s.y], [s2.x, s2.y]]; /* a little ahead, so the camera never falls behind */
      if (b && t <= F.B[F.B.length - 1].t + 3) pts.push([b.x, b.y]);
      var lastBurn = 0; for (var i = F.S.length - 1; i > 0; i--) if (F.S[i].e) { lastBurn = F.S[i].t; break; }
      var ahead = t > lastBurn && F.kind !== 'escape';
      if (ended) for (var z = 0; z < F.S.length; z += 4) pts.push([F.S[z].x, F.S[z].y]);
      else if (ahead) for (var j = s.i; j < F.S.length; j += 6) pts.push([F.S[j].x, F.S[j].y]);
      if (F.kind === 'escape' && t > lastBurn) { pts.push([RE * 1.05, -RE], [-RE * 1.05, -RE], [0, -2.05 * RE]); }
      var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      pts.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
      var u = usable(), uh = Math.max(120, u.bot - u.top), sc = Math.max((x1 - x0) / (W * (PH ? 0.72 : 0.8)), (y1 - y0) / (uh * (PH ? 0.66 : 0.8)), 700 / W, 330 / uh);
      return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, sc: sc, my: (u.top + u.bot) / 2, ahead: ahead, s: s, b: b };
    }
    function X(x) { return W / 2 + (x - cam.cx) / cam.sc; }
    function Y(y) { return cam.my - (y - cam.cy) / cam.sc; }

    function drawEarth() {
      var R = RE / cam.sc, ex = X(0), ey = Y(-RE);
      ctx.fillStyle = C.earth;
      var phc = Math.atan2(cam.cx, cam.cy + RE), dl = Math.min(Math.PI, 1.6 * Math.hypot(W, H) * cam.sc / RE + 0.001);
      ctx.beginPath();
      if (dl >= Math.PI || R < 4e4) { ctx.arc(ex, ey, R, 0, 2 * Math.PI); }
      else { for (var i = 0; i <= 160; i++) { var a = phc - dl + 2 * dl * i / 160, px = X(RE * Math.sin(a)), py = Y(RE * Math.cos(a) - RE); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineTo(ex, ey); ctx.closePath(); }
      ctx.fill();
      /* the thin air: a soft line along the edge, a few kilometres thick when close */
      if (cam.sc >= 30) { ctx.save(); ctx.strokeStyle = C.air; ctx.lineJoin = 'round';
      [[Math.min(260, Math.max(3, 60e3 / cam.sc)), 0.16], [Math.min(60, Math.max(1.5, 12e3 / cam.sc)), 0.35]].forEach(function (w) {
        ctx.globalAlpha = w[1]; ctx.lineWidth = w[0]; ctx.beginPath();
        if (dl >= Math.PI || R < 4e4) ctx.arc(ex, ey, R + w[0] / 2, 0, 2 * Math.PI);
        else for (var i = 0; i <= 160; i++) { var a = phc - dl + 2 * dl * i / 160, rr = RE + w[0] / 2 * cam.sc, px = X(rr * Math.sin(a)), py = Y(rr * Math.cos(a) - RE); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
        ctx.stroke();
      });
      ctx.restore(); }
      if (cam.sc < 60) tower();
    }
    /* the launch tower: an open steel lattice, so the sky shows through it, with the two catching arms near the top */
    function tower() {
      var x0 = X(12), x1 = X(24), yb = Y(0), yt = Y(146), lw = Math.max(1, 1.6 / cam.sc * 1.2);
      ctx.save(); ctx.strokeStyle = C.tower; ctx.lineWidth = Math.max(1.2, lw * 1.6); ctx.beginPath(); ctx.moveTo(x0, yb); ctx.lineTo(x0, yt); ctx.moveTo(x1, yb); ctx.lineTo(x1, yt); ctx.stroke();
      ctx.lineWidth = Math.max(0.8, lw); ctx.beginPath();
      for (var y = 0; y < 146; y += 12) { var a = Y(y), b = Y(Math.min(146, y + 12)); ctx.moveTo(x0, a); ctx.lineTo(x1, b); ctx.moveTo(x1, a); ctx.lineTo(x0, b); ctx.moveTo(x0, a); ctx.lineTo(x1, a); }
      ctx.moveTo(x0, yt); ctx.lineTo(x1, yt); ctx.stroke();
      ctx.lineWidth = Math.max(1.5, 3 / cam.sc); ctx.beginPath(); [118, 104].forEach(function (h) { ctx.moveTo(x0, Y(h)); ctx.lineTo(X(-4), Y(h)); }); ctx.stroke();
      /* the launch mount and the water deluge plate under it */
      ctx.fillStyle = C.tower; ctx.fillRect(X(-8), Y(20), Math.max(2, 16 / cam.sc), Math.max(1.5, 3 / cam.sc));
      ctx.lineWidth = Math.max(1, 2 / cam.sc); ctx.beginPath(); [-7, 7].forEach(function (x) { ctx.moveTo(X(x), Y(20)); ctx.lineTo(X(x * 1.3), Y(0)); }); ctx.stroke();
      ctx.restore();
    }
    /* steam from the water deluge: a cloud that billows out along the ground at lift-off and thins away */
    function steam(t) {
      if (t > 70 || cam.sc > 120) return;
      var g = Math.min(1, t / 10), fade = Math.max(0, 1 - Math.max(0, t - 15) / 55);
      ctx.save(); ctx.fillStyle = C.steam;
      for (var i = 0; i < 26; i++) {
        var side = i % 2 ? 1 : -1, d = (12 + (i >> 1) * 30) * (0.25 + 0.75 * g), x = side * d, rad = (26 + (i >> 1) * 7) * (0.35 + 0.65 * g), y = rad * 0.5 + Math.sin(i * 1.7) * 8 + t * 0.4 * (i >> 1);
        ctx.globalAlpha = 0.55 * fade * (1 - i / 34); ctx.beginPath(); ctx.arc(X(x), Y(y), rad / cam.sc, 0, 2 * Math.PI); ctx.fill();
      }
      ctx.restore();
    }
    function path(A, t, colr, dash, alpha, from) {
      ctx.save(); ctx.strokeStyle = colr; ctx.globalAlpha = alpha; ctx.lineWidth = PH ? 2 : 2.5; ctx.lineCap = 'round'; ctx.setLineDash(dash); ctx.beginPath();
      var started = false;
      for (var i = from || 0; i < A.length; i++) { if (A[i].t > t && !(alpha < 1)) break; if (alpha < 1 && A[i].t < t) continue; var px = X(A[i].x), py = Y(A[i].y); started ? ctx.lineTo(px, py) : ctx.moveTo(px, py); started = true; }
      if (!(alpha < 1)) { var q = at(A, t); if (q) ctx.lineTo(X(q.x), Y(q.y)); }
      ctx.stroke(); ctx.restore();
    }
    function sprite(q, kind) {
      var L = kind === 'stack' ? 150 : kind === 'ship' ? 70 : 80, min = kind === 'stack' ? (PH ? 26 : 34) : (PH ? 16 : 20), len = Math.max(L / cam.sc, min), wd = Math.max(9 / cam.sc, len * 0.085);
      ctx.save(); ctx.translate(X(q.x), Y(q.y)); ctx.rotate(q.a);
      if (q.e) { var pl = Math.min(len * 0.75, Math.max(2, q.h / cam.sc + 4)), g = ctx.createLinearGradient(0, 0, 0, pl); g.addColorStop(0, C.plume); g.addColorStop(1, 'rgba(255,217,138,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-wd * 0.45, 0); ctx.lineTo(wd * 0.45, 0); ctx.lineTo(0, pl); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = C.steel;
      if (kind === 'booster') { ctx.fillRect(-wd / 2, -len, wd, len); ctx.fillRect(-wd * 0.9, -len + len * 0.04, wd * 1.8, Math.max(1.5, len * 0.05)); }
      else { var body = kind === 'stack' ? len : len, nose = (kind === 'stack' ? 0.08 : 0.18) * len; ctx.fillRect(-wd / 2, -body + nose, wd, body - nose); ctx.beginPath(); ctx.moveTo(-wd / 2, -body + nose); ctx.quadraticCurveTo(-wd / 2, -body, 0, -body); ctx.quadraticCurveTo(wd / 2, -body, wd / 2, -body + nose); ctx.fill(); }
      ctx.restore();
      return len;
    }
    function label(q, txt, len, colr) {
      ctx.save(); ctx.font = '700 ' + (PH ? 13 : 15) + 'px "Exo 2", system-ui, sans-serif'; ctx.fillStyle = colr; ctx.textBaseline = 'middle';
      var x = X(q.x) + 14 + len * 0.2, y = Y(q.y) - len * 0.5, tw = ctx.measureText(txt).width; if (x + tw > W - 8) { x = X(q.x) - 14 - len * 0.2 - tw; } ctx.shadowColor = 'rgba(0,0,0,.9)'; ctx.shadowBlur = 4; ctx.fillText(txt, x, y); ctx.restore();
    }
    function frame(now) {
      var dt = Math.min(0.1, (now - last) / 1000); last = now; if (!ended) p = Math.min(TL.total, p + dt);
      var t = TL.simAt(p), tg = target(t, TL.simAt(Math.min(TL.total, p + 1.2)));
      if (!cam) cam = { cx: tg.cx, cy: tg.cy, sc: tg.sc, my: tg.my };
      var f = 1 - Math.exp(-dt * (ended ? 5 : PH ? 3.5 : 2.4));
      cam.sc = Math.exp(Math.log(cam.sc) + (Math.log(tg.sc) - Math.log(cam.sc)) * f); cam.cx += (tg.cx - cam.cx) * f; cam.cy += (tg.cy - cam.cy) * f; cam.my = tg.my;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var hs = tg.s.h, skyF = Math.min(1, Math.max(0, hs / 60e3));
      ctx.fillStyle = mix(C.sky0, C.sky1, skyF); ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = C.star; stars.forEach(function (s) { ctx.globalAlpha = s[2] * (0.15 + 0.85 * skyF); ctx.fillRect(s[0] * W, s[1] * H, 1.4, 1.4); }); ctx.globalAlpha = 1;
      drawEarth(); steam(t);
      var sepd = F.B.length && t >= F.B[0].t;
      if (F.B.length) path(F.B, Math.max(F.B[0].t, Math.min(t, F.B[F.B.length - 1].t)), C.boost, [9, 7], 1);
      path(F.S, t, C.ship, [0.1, 7], 1);
      if (tg.ahead) path(F.S, t, C.ship, [0.1, 7], 0.32, tg.s.i);
      if (F.kind === 'fall' && n > 1 && t >= F.tmax) { var top = at(F.S, F.tmax); ctx.save(); ctx.fillStyle = C.ship; ctx.beginPath(); ctx.arc(X(top.x), Y(top.y), 4, 0, 7); ctx.fill(); ctx.font = '600 ' + (PH ? 13 : 15) + 'px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.shadowColor = '#000'; ctx.shadowBlur = 4; ctx.fillText('Highest point ' + fmt(F.maxh / 1000) + ' km', X(top.x), Y(top.y) - 14); ctx.restore(); }
      if (sepd) {
        var bq = at(F.B, t), lb = sprite(bq, 'booster'); label(bq, t >= F.B[F.B.length - 1].t ? 'Booster, caught' : 'Booster', lb, C.boost);
        var lsh = sprite(tg.s, 'ship'); label(tg.s, 'Ship', lsh, C.ship);
      } else sprite(tg.s, 'stack');
      hudSet(t, tg.s, sepd ? at(F.B, t) : null);
      if (p >= TL.total && !ended) end();
      if (!done) raf = requestAnimationFrame(frame);
    }
    var hudLast = 0;
    function hudSet(t, s, b) {
      var now = performance.now(); if (now - hudLast < 90 && !ended) return; hudLast = now;
      hud.querySelector('.fl-clock b').textContent = 'T+' + clock(t);
      var stEl = hud.querySelector('[data-s="ship"]'), bEl = hud.querySelector('[data-s="booster"]'), joined = !b;
      var setStage = function (el, id, q, fuel, eng) {
        dialSet(el, id, q.v, q.h); el.querySelector('.hgt').textContent = fmt(Math.max(0, q.h) / 1000) + ' km';
        var u = el.querySelectorAll('u'); u[0].style.width = (100 * fuel) + '%'; u[1].style.width = (100 * fuel) + '%';
        var cs = el.querySelectorAll('.fl-eng circle'), lit = 0;
        cs.forEach(function (c) { var ring = +c.dataset.r, on = id === 'booster' ? (eng >= 33 || (eng >= 13 && ring < 2) || (eng >= 3 && ring < 1)) : (eng >= 9 || (eng === 6 && ring === 1)); c.classList.toggle('on', !!on); if (on) lit++; });
        el.querySelector('.lit').textContent = lit + (lit === 1 ? ' engine lit' : ' engines lit');
      };
      setStage(stEl, 'ship', s, s.f, joined ? 0 : s.e);
      setStage(bEl, 'booster', b || s, b ? b.bf : (s.bf == null ? 0 : s.bf), b ? b.e : s.e);
      bEl.classList.toggle('off', !!b && t >= F.B[F.B.length - 1].t);
      /* the latest event, as a caption, and under the clock */
      var k = -1; F.ev.forEach(function (e, i) { if (e.t <= t) k = i; });
      if (!ended && k !== evShown && k >= 0) { evShown = k; cap.textContent = F.ev[k].n; hud.querySelector('.fl-clock .ev').textContent = F.ev[k].n; cap.style.opacity = 1; capT = now; }
      if (now - capT > 3200 && !ended) cap.style.opacity = 0;
    }
    function end() {
      ended = true; p = TL.total; skip.style.display = 'none'; cap.style.opacity = 0;
      if (F.kind === 'escape') { setTimeout(close, 1800); return; }
      hud.style.display = 'none';
      var o = F.orbit || {}, title, line, facts;
      if (F.kind === 'fall') { title = 'Fell back to Earth'; line = F.maxh < 100e3 ? "The ship didn't reach space." : 'You reached space but not orbital speed, so the ship fell back to Earth.'; facts = 'Highest point ' + fmt(F.maxh / 1000) + ' km \u00b7 landed ' + fmt(F.range / 1000) + ' km away'; }
      else if (F.kind === 'orbit') { title = 'In orbit'; line = "You're in orbit, but there isn't enough fuel to escape Earth's gravity."; facts = 'Lowest point ' + fmt(o.per / 1000) + ' km \u00b7 highest point ' + fmt(o.apo / 1000) + ' km'; }
      else { title = 'In a stretched orbit'; line = "Your orbit is stretched, but there isn't enough fuel to escape Earth's gravity."; facts = 'Lowest point ' + fmt(o.per / 1000) + ' km \u00b7 highest point ' + fmt(o.apo / 1000) + ' km'; }
      var c = document.createElement('div'); c.className = 'fl-end';
      c.innerHTML = '<div class="kick">' + n + ' of 15 stars</div><h2>' + title + '</h2><p>' + line + '</p><p class="facts">' + facts + '</p><p class="facts">Fuel put back in the tanks.</p><button class="done">Done</button>';
      ov.appendChild(c); c.querySelector('.done').focus();
    }
    function close() {
      if (done) return; done = true; cancelAnimationFrame(raf); removeEventListener('resize', size); document.removeEventListener('keydown', key, true); ov.remove();
      opt.onDone && opt.onDone(F.kind);
    }
    function key(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); ended ? close() : end(); }
      else if (e.key === 'Tab') { e.preventDefault(); e.stopPropagation(); var b = ov.querySelector('.fl-end .done') || skip; b.focus(); }
    }
    document.addEventListener('keydown', key, true);
    ov.addEventListener('click', function (e) { if (e.target.closest('.fl-skip')) { ended = false; p = TL.total; end(); } else if (e.target.closest('.fl-end .done')) close(); });
    raf = requestAnimationFrame(frame);
    /* for checks: jump to a moment, in seconds of the playback */
    return { flight: F, close: close, total: TL.total, seek: function (q) { p = Math.max(0, Math.min(TL.total, q)); cam = null; } };
  }
  window.LK_FLIGHT = { run: run, simulate: simulate };
})();
