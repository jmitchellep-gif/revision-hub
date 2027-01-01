/* The launch flight (John, 29 Dec): students may launch with any amount of fuel. The booster fills over stars 1 to 9, the ship over 10 to 15 (John, 1 Jan 2027; was 10 and 5).
   A side-on, two-dimensional flight told in shots (lift-off, climb, hot staging, the booster's return and catch, then the ship), with one camera easing between them (John, 30 Dec: slower, smoother, see the catch). The ship's path is dotted and the booster's dashed.
   1 star: engines light and stop on the pad; 2: a hop lower than the tower; 3 to 11 fall back, each higher and further round (the booster
   comes home and is caught from 7); 12 coasts up and relights into orbit; 13 and 14 relight at the lowest point into an elliptical orbit and
   a bigger one; 15 relights and escapes (simplified: by our figures a full ship can't, so that burn is given the push it needs).
   The flight model is tools/rocket/flight-model.py; its masses are guesses. Stand-in pictures until ChatGPT's arrive.
   LK_FLIGHT.run({stars, onDone(kind)}): kind is "hold", "hop", "fall", "orbit", "ellipse" or "escape". */
(function () {
  'use strict';
  var GM = 3.986e14, RE = 6371e3, G0 = 9.81, OFF = 100; /* the ship's base sits 100 m up the stack: the booster's 80 m and the 20 m launch mount */
  var PB = 3650e3, DB = 290e3, PS = 1550e3, DS = 120e3, PAY = 50e3, TB = 80e6, IB = 345, TS = 15e6, IS = 375;

  /* ---------- the flight model (a copy of tools/rocket/flight-model.py) ---------- */
  /* how full each tank is after n stars (John, 1 Jan 2027: the booster fills over stars 1 to 9, the ship over 10 to 15; replaces 10 and 5).
     The early stars add only a little each, so the first flights climb step by step (targets from John's list; the fractions are ours, tuned with this model) */
  var FB = [0, 0.0004, 0.001, 0.004, 0.021, 0.05, 0.093, 0.35, 0.62, 1], FSH = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.17, 0.26, 0.5, 0.67, 0.83, 1], HOME = 0.3;
  function FUEL(n) { return window.LK_FUEL_TRY ? window.LK_FUEL_TRY(n) : [n >= 9 ? 1 : FB[n], n <= 9 ? 0 : FSH[n]]; }
  /* 1 star: the engines light, but with so little fuel the flight computer stops them before the clamps let go. 2 stars: a short hop off the pad
     and back down, lower than the tower (ours: drawn as a hop, like the early Starship test hops, not worked out by the model) */
  function pad(n) {
    var S = [], ev = [], hop = n === 2, T = hop ? 24 : 5, top = 110;
    for (var t = 0; t <= T + 0.01; t += 0.25) {
      var u = hop ? Math.max(0, Math.min(1, (t - 0.5) / 22)) : 0, h = hop ? top * Math.pow(Math.sin(Math.PI * u), 2) : 0, e = hop ? (t < 22.5 ? (u < 0.5 ? 13 : 3) : 0) : (t < 2.5 ? 33 : 0);
      var h2 = hop ? top * Math.pow(Math.sin(Math.PI * Math.max(0, Math.min(1, (t + 0.25 - 0.5) / 22))), 2) : 0;
      S.push({ t: t, x: 0, y: h, a: 0, e: e, f: 0, bf: FB[n] * (1 - (hop ? u : Math.min(1, t / 2.5))), h: h, v: Math.abs(h2 - h) * 4 });
    }
    if (hop) { ev.push({ t: 0, n: 'Liftoff' }, { t: 11.5, n: 'Highest point' }, { t: 22.5, n: 'Back on the pad' }); }
    else ev.push({ t: 2.5, n: 'Engines off' });
    ev.forEach(function (e) { e.keep = false; });
    return { stars: n, S: S, ev: ev, kind: hop ? 'hop' : 'hold', maxh: hop ? top : 0, tmax: 11.5, range: 0, tEnd: T, boost: false, B: [] };
  }
  function simulate(n) {
    if (n <= 2 && !window.LK_FUEL_TRY) return pad(n);
    var fu = FUEL(n), fb = fu[0], fs = fu[1], pb = fb * PB, ps = fs * PS;
    /* a booster with too little fuel to come home keeps none back: the whole stack falls together */
    var home = fb >= HOME, res = home ? Math.min(0.07 * PB, 0.25 * pb) : 0, left = pb - res, sl = ps;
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
        if (left <= 0 && !home) { ph = 'coast'; E('Engines off'); }
        else if (left <= 0) {
          m -= DB + res; stage = { t: t, th: th, r: r, vr: vr, vt: vt, ang: ang, res: res, hot: sl > 0 };
          if (sl > 0) E('Hot staging: ship engines light'); else { E('Booster engines off'); E('Stage separation'); } ph = sl > 0 ? 's1' : 'coast';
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
    /* the ship is drawn turning at no more than 6 degrees a second (the guidance itself can swing at once, for instance after staging) */
    for (var ai = 1; ai < S.length; ai++) { var ra = 0.105 * (S[ai].t - S[ai - 1].t), da = S[ai].a - S[ai - 1].a; S[ai].a = S[ai - 1].a + Math.max(-ra, Math.min(ra, da)); }
    out.maxh = maxh; out.tmax = tmax; out.range = th * RE; out.tEnd = t; out.boost = boostK > 1;
    if (tq > 0) ev.splice(1, 0, { t: tq, n: 'Max-Q: the air pushes hardest' });
    if (out.kind === 'fall' && n > 1) ev.push({ t: tmax, n: 'Highest point' });
    out.B = stage ? boosterPath(stage) : [];
    if (stage) { ev.push({ t: out.tBB, n: 'Boostback' }); ev.push({ t: out.tLB, n: 'Booster landing burn' }); ev.push({ t: out.tC, n: 'Booster caught' }); }
    ev.sort(function (a, b) { return a.t - b.t; });
    ev.forEach(function (e) { e.keep = /^(Orbit|Escaping Earth)$/.test(e.n); });
    return out;

    /* the booster's way home is drawn, not modelled: a smooth curve from where it let go, then a slow landing burn into the tower's arms.
       Its points mark the top of the booster (it hangs below them); the ship's points mark its base, which is the same place at separation. */
    function boosterPath(s0) {
      var ux = Math.sin(s0.ang), uy = Math.cos(s0.ang), x0 = s0.th * RE + OFF * ux, h0 = s0.r - RE + OFF * uy;
      var dur = Math.max(40, Math.min(420, 40 + h0 / 1000 * 4)), HL = Math.max(300, Math.min(1500, h0 * 0.8)), VL = Math.max(90, Math.min(150, h0 / 400)), TOP = 110, TLd = 2 * (HL - TOP) / VL, B = [];
      var vx = s0.vt, vy = s0.vr; /* along the ground and upwards: the curve is worked out flat, then wrapped round the Earth */
      var P0 = [x0, h0], P1 = [x0 + vx * dur / 3, h0 + vy * dur / 3], P2 = [0, HL + VL * dur / 3], P3 = [0, HL];
      for (var i = 0; i <= 240; i++) {
        var u = i / 240, w = 1 - u, bx = w * w * w * P0[0] + 3 * w * w * u * P1[0] + 3 * w * u * u * P2[0] + u * u * u * P3[0], by = w * w * w * P0[1] + 3 * w * w * u * P1[1] + 3 * w * u * u * P2[1] + u * u * u * P3[1];
        var flip = Math.min(1, u / 0.15), on = u < 0.012 && s0.hot ? 3 : u > 0.03 && u < 0.17 ? 13 : 0;
        var fuel = u < 0.03 ? 1 : u < 0.17 ? 1 - 0.7 * (u - 0.03) / 0.14 : 0.3;
        var ph2 = bx / RE, rr = RE + by;
        B.push({ t: s0.t + u * dur, x: rr * Math.sin(ph2), y: rr * Math.cos(ph2) - RE, a: ph2 + s0.ang * (1 - flip), e: on, bf: fuel * s0.res / PB, h: by, v: 0 });
      }
      for (var k = 1; k <= 40; k++) { /* the landing burn: slowing steadily to a stop with its top between the arms */
        var q = k / 40, y = TOP + (HL - TOP) * (1 - q) * (1 - q);
        B.push({ t: s0.t + dur + q * TLd, x: 0, y: y, a: 0, e: q < 0.55 ? 13 : 3, bf: 0.3 * (1 - q) * s0.res / PB, h: y, v: 2 * (HL - TOP) * (1 - q) / TLd });
      }
      for (var j = 1; j <= 240; j++) { var a = B[j - 1], b = B[j]; b.v = Math.hypot(b.x - a.x, b.y - a.y) / (b.t - a.t); }
      B[0].v = Math.hypot(s0.vr, s0.vt); var Z = B[B.length - 1]; Z.v = 0; Z.e = 0; Z.bf = 0;
      out.tBB = s0.t + 0.03 * dur; out.tLB = s0.t + dur; out.tC = s0.t + dur + TLd;
      return B;
    }
  }

  /* ---------- playback (John, 30 Dec): told in shots, each at its own pace, with the speed easing from one to the next so it never jumps.
     sig(t) is how many flight seconds pass in one second on screen. ---------- */
  function timeline(F) {
    var S = F.S, tS = F.B.length ? F.B[0].t : 1e9, tC = F.B.length ? F.tC : -1e9, tL = F.B.length ? F.tLB - 8 : -1e9, tP = Math.max(F.tEnd, tC + 34), aft = Math.max(15, tC + 14); /* at least a few seconds of the ship after the catch */
    var K = [0]; for (var i = 1; i < S.length; i++) if (S[i].e !== S[i - 1].e) K.push(S[i].t);
    K.push(tP); K = K.filter(function (v, i, a) { return i === 0 || v > a[i - 1] + 0.01; });
    function segOf(t) { for (var j = 0; j < K.length - 2; j++) if (t < K[j + 1]) return j; return K.length - 2; }
    function sig(t) {
      if (t < 15) return 1.5;                                   /* lift-off and the steam */
      if (t > tS - 2 && t < tS + 4) return 1;                   /* the moment of separation, at real speed */
      if (t > tS - 6 && t < tS + 16) return 2;                  /* hot staging, close up */
      if (t >= tC - 1 && t < tC + 14) return 2.6;                /* the booster held in the arms */
      if (t > tL && t < tC + 14) return Math.max(2.5, (tC - tL) / 11);                    /* the landing burn and the catch, close up */
      if (t < tS - 6) return Math.max(3, (tS - 21) / 8);        /* the climb, about 8 s */
      if (t < tL) return Math.max(4, (tL - tS - 16) / 8.5);      /* the booster heading back, about 10 s */
      var j = segOf(t), a = Math.max(K[j], aft), b = K[j + 1], len = Math.max(1, b - a), on = at(S, (a + b) / 2).e;
      return Math.max(4, len / (on ? Math.max(2.5, Math.min(6, len / 20)) : Math.max(3, Math.min(4.5, len / 150))));
    }
    /* the speed follows sig smoothly (a damped spring on its logarithm), looking a little ahead so it has slowed by the time a close-up starts */
    var T = [0], P = [0], t = 0, p = 0, lc = Math.log(sig(0)), vl = 0, dp = 1 / 60, w = 3.2;
    while (t < tP && T.length < 40000) {
      var cur = Math.exp(lc), tg = sig(t);
      for (var k = 1; k <= 8; k++) tg = Math.min(tg, sig(t + cur * 0.15 * k));
      vl += (w * w * (Math.log(tg) - lc) - 2 * w * vl) * dp; lc += vl * dp;
      t += Math.exp(lc) * dp; p += dp; T.push(Math.min(t, tP)); P.push(p);
    }
    function look(A, B2, v) { if (v <= A[0]) return B2[0]; if (v >= A[A.length - 1]) return B2[B2.length - 1]; var lo = 0, hi = A.length - 1; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (A[m] <= v) lo = m; else hi = m; } return B2[lo] + (B2[hi] - B2[lo]) * (v - A[lo]) / (A[hi] - A[lo] || 1); }
    /* the shots, in flight time; the camera eases between neighbours */
    var shots = [{ id: 'pad', t0: 0 }, { id: 'climb', t0: 15 }, { id: 'stage', t0: tS - 6 }, { id: 'ret', t0: tS + 16 }, { id: 'catch', t0: tL }];
    /* the ship after the catch: a shot for each burn or coast, a short one joined to the next so the camera doesn't dart in and out */
    var pend = null;
    for (var j = 0; j < K.length - 1; j++) if (K[j + 1] > aft) {
      var s0 = pend || { id: 'ship', t0: Math.max(aft, K[j]) }; s0.t1s = K[j + 1];
      if (K[j + 1] - s0.t0 < 120 && j < K.length - 2) { pend = s0; continue; }
      pend = null; shots.push(s0);
    }
    if (shots[shots.length - 1].id !== 'ship') shots.push({ id: 'ship', t0: aft, t1s: tP });
    var sh = [];
    shots.forEach(function (s) { if (s.t0 < tP && (!sh.length || s.t0 > sh[sh.length - 1].t0 + 0.5)) sh.push(s); else if (sh.length && s.t0 <= sh[sh.length - 1].t0 + 0.5 && s.id !== 'ship') { sh[sh.length - 1] = s; s.t0 = Math.max(s.t0, sh.length > 1 ? sh[sh.length - 2].t0 + 0.5 : 0); } });
    sh[0].t0 = 0;
    /* the escape's last shot starts from the orbit it leaves, so the camera only ever widens */
    var L2 = sh[sh.length - 1]; if (F.kind === 'escape' && sh.length > 1 && sh[sh.length - 2].id === 'ship') L2.from = sh[sh.length - 2].t0;
    sh.forEach(function (s, i) { s.t1 = i < sh.length - 1 ? sh[i + 1].t0 : tP; s.p0 = look(T, P, s.t0); s.p1 = look(T, P, s.t1); });
    return { total: p, tP: tP, shots: sh, simAt: function (q) { return look(P, T, q); }, pAt: function (v) { return look(T, P, v); } };
  }
  /* ---------- the short launch (John, 1 Jan 2027): without full tanks (1 to 14 stars) the engines light and the stack just starts to rise,
     then straight out to the whole flight path, which draws itself in about 6 s to where the ship ends up. No hot staging, catch or long climb:
     the full launch is kept for when the tanks are full. SHORT_LAUNCH = false (or ?launch=full) brings back the full one for everyone. ---------- */
  var SHORT_LAUNCH = true;
  function quick(F) {
    var LB = 0; for (var i = F.S.length - 1; i > 0; i--) if (F.S[i].e) { LB = F.S[i].t; break; } /* stops a little short of going all the way round, so the ship doesn't sit on the fuel mark */
    var PADS = 3.5, RUN = 6.5, T1 = PADS * 1.5, Bend = F.B.length ? F.B[F.B.length - 1].t : 0, tP = F.kind === 'fall' ? Math.max(F.tEnd, Math.min(Bend, F.tEnd + 60)) : LB + 0.9 * (F.tEnd - LB), total = PADS + RUN;
    function g(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
    function gi(v) { var lo = 0, hi = 1; for (var k = 0; k < 40; k++) { var m = (lo + hi) / 2; if (g(m) < v) lo = m; else hi = m; } return (lo + hi) / 2; }
    /* after the pad the speed eases up from lift-off pace, so the rise carries straight on into the path */
    function simAt(q) { if (q <= PADS) return 1.5 * q; var u = (q - PADS) / RUN; return Math.min(tP, T1 + 1.5 * RUN * u + (tP - T1 - 1.5 * RUN) * g(u)); }
    function pAt(v) { if (v <= T1) return v / 1.5; var lo = 0, hi = 1; for (var k = 0; k < 40; k++) { var m = (lo + hi) / 2; if (simAt(PADS + m * RUN) < v) lo = m; else hi = m; } return PADS + RUN * (lo + hi) / 2; }
    /* on the pad (1 star) or a hop (2): the pad shot only, a little faster than real time */
    if (F.kind === 'hold' || F.kind === 'hop') { var sp = Math.max(1.5, F.tEnd / 9), tot = F.tEnd / sp; return { total: tot, tP: F.tEnd, shots: [{ id: 'pad', t0: 0, t1: F.tEnd, p0: 0, p1: tot }], simAt: function (q) { return Math.max(0, Math.min(F.tEnd, q * sp)); }, pAt: function (v) { return v / sp; }, short: true }; }
    var sh = [{ id: 'pad', t0: 0, t1: T1, p0: 0, p1: PADS }, { id: 'wide', t0: T1, t1: tP, p0: PADS, p1: total }];
    return { total: total, tP: tP, shots: sh, simAt: simAt, pAt: pAt, short: true };
  }
  function at(A, t) {
    if (!A.length) return null; if (t <= A[0].t) return A[0]; if (t >= A[A.length - 1].t) return A[A.length - 1];
    var lo = 0, hi = A.length - 1; while (hi - lo > 1) { var mi = (lo + hi) >> 1; if (A[mi].t <= t) lo = mi; else hi = mi; }
    var a = A[lo], b = A[hi], f = (t - a.t) / (b.t - a.t || 1), o = {};
    for (var k in a) o[k] = typeof a[k] === 'number' && typeof b[k] === 'number' ? a[k] + (b[k] - a[k]) * f : a[k];
    o.e = f < 0.5 ? a.e : b.e; o.i = lo; return o;
  }

  /* ---------- drawing ---------- */
  var CSS = '.fl-ov{position:fixed;inset:0;z-index:950;background:var(--fl-sky-high);color:var(--ink);overflow:hidden}' +
    '.fl-ov canvas{position:absolute;inset:0;width:100%;height:100%}' +
    '.fl-skip{position:absolute;right:20px;top:20px;z-index:3;background:rgba(6,9,24,.85)}' +
    '.fl-hud{position:absolute;inset:0;pointer-events:none}' +
    '.fl-count{position:absolute;left:0;width:42%;top:30%;text-align:center;z-index:2;pointer-events:none;font:700 6rem/1 var(--font-head);color:var(--ink);text-shadow:0 2px 14px rgba(0,0,0,.85)}.fl-count.word{font-size:3.4rem}@media (max-width:600px){.fl-count{width:auto;right:0;top:35%;font-size:4.2rem}.fl-count.word{font-size:2.6rem}}' +
    '.fl-pan{position:absolute;padding:10px 16px;border-radius:14px;background:var(--fl-hud);border:1px solid var(--edge2);box-sizing:border-box}' +
    '.fl-hud .k{font:800 var(--fs-cap) var(--font-head);letter-spacing:.08em;text-transform:uppercase;color:var(--mut)}' +
    '.fl-clock{left:50%;top:16px;transform:translateX(-50%);text-align:center;min-width:15em;padding:8px 20px}.fl-clock b{display:block;font:800 1.6rem var(--font-head);font-variant-numeric:tabular-nums}' +
    '.fl-clock .ev{font:700 1.05rem var(--font-head);min-height:1.35em;white-space:nowrap}.fl-clock .ev.old{color:var(--mut);font-weight:600}' +
    '.fl-pb{left:16px;bottom:16px}.fl-ps{right:16px;bottom:16px}' +
    '.fl-st{display:grid;grid-template-columns:auto auto;grid-template-rows:auto 1fr auto;column-gap:12px;align-items:center}.fl-st .k{grid-column:1/3}.fl-st .fl-side{grid-row:2/4;grid-column:2}' +
    '.fl-dial{width:150px;height:92px;display:block}.fl-dial text{fill:var(--ink);font-family:var(--font-head)}' +
    '.fl-side{display:flex;flex-direction:column;gap:4px;min-width:124px;white-space:nowrap}.fl-eng{width:54px;height:54px;display:block}.fl-eng circle{stroke:var(--ink);stroke-width:1.2;fill:none}.fl-eng circle.on{fill:var(--fl-plume);stroke:var(--fl-plume)}' +
    '.fl-side .lit{font-size:var(--fs-cap);color:var(--mut)}.fl-st .need{grid-column:1;display:flex;justify-content:space-between;gap:8px;font-size:var(--fs-cap);color:var(--mut);white-space:nowrap;margin-top:-2px}.fl-st .need b{color:var(--ink);font-variant-numeric:tabular-nums}' +
    '.fl-bar{display:grid;grid-template-columns:4.6em 1fr;align-items:center;gap:6px;font-size:var(--fs-cap);color:var(--mut)}' +
    '.fl-bar i{display:block;height:9px;border-radius:5px;background:rgba(255,255,255,.1);border:1px solid var(--edge2);position:relative;overflow:hidden}' +
    '.fl-bar i u{position:absolute;left:0;top:0;bottom:0;text-decoration:none}' +
    '.fl-bar.ox u{background:var(--rk-lox2)}.fl-bar.me u{background:var(--rk-fuel)}' +
    '.fl-pan.off{opacity:.45}' +
    '.fl-end{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);z-index:4;text-align:center;padding:24px 34px;border-radius:18px;background:var(--fl-hud);border:1px solid var(--edge2);width:min(520px,calc(100% - 32px));box-sizing:border-box}' +
    '.fl-end h2{font-size:1.9rem;margin:6px 0 8px}.fl-end p{margin:0 0 8px}.fl-end .facts{color:var(--mut);margin:0 0 6px}.fl-end .done{margin-top:12px;min-width:140px}' +
    '@media (max-height:760px) and (min-width:601px){.fl-pan{padding:6px 12px}.fl-clock{top:10px;padding:5px 18px}.fl-clock b{font-size:1.3rem}.fl-pb{bottom:10px;left:10px}.fl-ps{bottom:10px;right:10px}.fl-dial{width:120px;height:74px}.fl-eng{width:42px;height:42px}.fl-side{gap:2px}}' +
    '@media (max-width:600px){.fl-clock{top:8px;left:8px;right:8px;transform:none;min-width:0;display:flex;gap:10px;align-items:baseline;justify-content:center;padding:6px 10px}.fl-clock b{font-size:1.15rem}.fl-clock .ev{font-size:.95rem}' +
    '.fl-pb,.fl-ps{top:56px;bottom:auto;width:calc(50% - 12px);padding:6px 8px}.fl-pb{left:8px}.fl-ps{right:8px}' +
    '.fl-st{grid-template-columns:auto;column-gap:0}.fl-st .k{grid-column:1}.fl-st .fl-side{grid-row:auto;grid-column:1}.fl-st .need{margin:2px 0 0;flex-direction:column;gap:0}.fl-st .need span{display:flex;justify-content:space-between;gap:6px}.fl-dial{width:100%;max-width:150px;height:auto}.fl-side{min-width:0}.fl-eng{display:none}.fl-side .lit{display:none}.fl-bar{grid-template-columns:4.2em 1fr}' +
    '.fl-skip{top:auto;bottom:20px;right:12px}}';


  function col(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#888'; }
  function hex(c) { var m = /^#([0-9a-f]{6})$/i.exec(c); if (!m) return [128, 128, 128]; var v = parseInt(m[1], 16); return [v >> 16, (v >> 8) & 255, v & 255]; }
  function mix(a, b, f) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * f); }).join(',') + ')'; }
  function km(m) { return m < 10e3 ? (m / 1000).toFixed(1) : fmt(m / 1000); }
  function fmt(n) { return Math.round(n).toLocaleString('en-GB'); }
  function clock(t) { var s = Math.max(0, Math.floor(t)), h = Math.floor(s / 3600), mm = Math.floor(s / 60) % 60, ss = s % 60; return (h ? h + ':' + String(mm).padStart(2, '0') : String(mm).padStart(2, '0')) + ':' + String(ss).padStart(2, '0'); }

  /* a dial for each stage: speed on the arc, height underneath. On the ship's, marks for the speeds needed for orbit and to escape,
     worked out at its present height (both drop as it climbs) */
  var DMAX = { booster: 45000, ship: 45000 }; /* one scale for both, so the two dials agree while the rocket is in one piece */
  function arcPt(f, R) { var a = Math.PI * (1 - f); return [75 + R * Math.cos(a), 78 - R * Math.sin(a)]; }
  function arc(f0, f1, R) { var p0 = arcPt(f0, R), p1 = arcPt(f1, R); return 'M' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + 'A' + R + ' ' + R + ' 0 0 1 ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1); }
  function engSVG(n) {
    /* booster: 3 in the centre, 10 round them, 20 round the edge; ship: 3 sea-level engines in the centre, 6 vacuum engines round them */
    var rings = n === 33 ? [[3, 5, 3.2], [10, 14, 3.2], [20, 23.5, 3]] : [[3, 6, 4.2], [6, 18, 6]], o = [];
    rings.forEach(function (rg, ri) { for (var i = 0; i < rg[0]; i++) { var a = 2 * Math.PI * i / rg[0] - Math.PI / 2; o.push('<circle data-r="' + ri + '" cx="' + (27 + rg[1] * Math.cos(a)).toFixed(1) + '" cy="' + (27 + rg[1] * Math.sin(a)).toFixed(1) + '" r="' + rg[2] + '"/>'); } });
    return '<svg class="fl-eng" viewBox="0 0 54 54" aria-hidden="true">' + o.join('') + '</svg>';
  }
  function stageHTML(id, name, eng) {
    var marks = id === 'ship' ? '<path class="mk-o" stroke="var(--ink)" stroke-width="2"/><path class="mk-e" stroke="var(--ink)" stroke-width="2"/>' : '';
    return '<div class="fl-st" data-s="' + id + '"><div class="k">' + name + '</div>' +
      '<svg class="fl-dial" viewBox="0 0 150 92" role="img" aria-label="' + name + ' speed and height"><path d="' + arc(0, 1, 58) + '" stroke="rgba(255,255,255,.16)" stroke-width="9" fill="none"/>' +
      '<path class="sp" d="" stroke="var(--fl-air)" stroke-width="9" fill="none"/>' + marks +
      '<text class="v" x="75" y="66" font-size="21" font-weight="800" text-anchor="middle">0</text><text x="75" y="80" font-size="11" text-anchor="middle" opacity=".75">km/h</text>' +
      '</svg>' +
      '<div class="fl-side"><div class="nums"><span class="k">Height</span> <b class="hgt">0 km</b></div>' + engSVG(eng) + '<div class="lit">0 engines lit</div>' +
      '<div class="fl-bar ox">Oxygen<i><u></u></i></div><div class="fl-bar me">Methane<i><u></u></i></div>' +
      '</div>' + (id === 'ship' ? '<div class="need"><span>Orbit <b class="no">0</b></span><span>Escape <b class="ne">0</b></span></div>' : '') + '</div>';
  }
  function dialSet(el, id, v, h) {
    var max = DMAX[id], f = Math.min(1, v * 3.6 / max);
    el.querySelector('.sp').setAttribute('d', f > 0.002 ? arc(0, f, 58) : '');
    el.querySelector('.v').textContent = fmt(v * 3.6);
    if (id === 'ship') {
      var r = RE + Math.max(0, h), vo = Math.sqrt(GM / r) * 3.6, ve = Math.sqrt(2 * GM / r) * 3.6;
      [['o', vo], ['e', ve]].forEach(function (m) {
        var g = Math.min(1, m[1] / max), a = arcPt(g, 50), b = arcPt(g, 67), mk = el.querySelector('.mk-' + m[0]);
        mk.setAttribute('d', 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1));
      });
      el.querySelector('.no').textContent = fmt(Math.round(vo / 100) * 100); el.querySelector('.ne').textContent = fmt(Math.round(ve / 100) * 100);
    }
  }

  function run(opt) {
    var n = Math.max(1, Math.min(15, opt.stars | 0)), F = simulate(n), SHORT = SHORT_LAUNCH && n < 15 && !opt.full && !/[?&]launch=full/.test(location.search), TL = SHORT ? quick(F) : timeline(F);
    /* the short launch names only lift-off and where it ends up: the rest would flash past */
    var EVS = SHORT ? F.ev.filter(function (e) { return /^(Liftoff|Orbit|Fell back to Earth|Engines off|Back on the pad)$/.test(e.n); }) : F.ev;
    if (!document.getElementById('fl-css')) { var st = document.createElement('style'); st.id = 'fl-css'; st.textContent = CSS; document.head.appendChild(st); }
    var C = { sky0: hex(col('--fl-sky-low')), sky1: hex(col('--fl-sky-high')), earth: col('--fl-earth'), earth2: col('--fl-earth2'), air: col('--fl-air'), ship: col('--fl-ship'), boost: col('--fl-boost'), plume: col('--fl-plume'), steel: col('--rk-steel'), steam: col('--fl-steam'), star: col('--sc-star'), tower: col('--fl-tower') };
    var ov = document.createElement('div'); ov.className = 'fl-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Launch');
    ov.innerHTML = '<canvas></canvas><button class="quiet fl-skip">Skip</button><div class="fl-count" aria-live="polite"></div>' +
      '<div class="fl-hud"><div class="fl-pan fl-clock"><b>T+00:00</b><div class="ev" aria-live="polite"></div></div>' +
      '<div class="fl-pan fl-pb">' + stageHTML('booster', 'Booster', 33) + '</div><div class="fl-pan fl-ps">' + stageHTML('ship', 'Ship', 9) + '</div></div>';
    document.body.appendChild(ov);
    var cv = ov.querySelector('canvas'), ctx = cv.getContext('2d'), hud = ov.querySelector('.fl-hud'), skip = ov.querySelector('.fl-skip');
    var W = 0, H = 0, dpr = 1, PH = false;
    function size() { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; PH = W <= 600; cv.width = W * dpr; cv.height = H * dpr; }
    size(); addEventListener('resize', size);
    var stars = []; (function () { var a = 11; for (var i = 0; i < 160; i++) { a = (a * 16807) % 2147483647; var x = a / 2147483647; a = (a * 16807) % 2147483647; var y = a / 2147483647; a = (a * 16807) % 2147483647; stars.push([x, y, 0.4 + 0.6 * a / 2147483647]); } })();
    /* the countdown (John, 1 Jan 2027), the same at the start of every launch: the engines light on 3 (the booster's ignition starts at T-3 s), then "Liftoff", SpaceX's own word */
    var PRE = 3, cam = null, p = -PRE, last = performance.now(), raf = 0, done = false, evShown = -1, ended = false, endAt = 0, camFrom = null;
    var tS = F.B.length ? F.B[0].t : 1e9, tC = F.B.length ? F.tC : -1e9, Bend = F.B.length ? F.B[F.B.length - 1].t : 0;
    var lastBurn = 0; for (var i0 = F.S.length - 1; i0 > 0; i0--) if (F.S[i0].e) { lastBurn = F.S[i0].t; break; }
    skip.focus();

    /* the clear part of the screen, between the readouts (or above the end card) */
    function usable() {
      var ec = ov.querySelector('.fl-end'); if (ec) { var eb = ec.getBoundingClientRect(); return { top: 20, bot: eb.top - 12 }; }
      var c = hud.querySelector('.fl-clock').getBoundingClientRect(), a = hud.querySelector('.fl-pb').getBoundingClientRect(), b = hud.querySelector('.fl-ps').getBoundingClientRect();
      return PH ? { top: Math.max(a.bottom, b.bottom) + 14, bot: H - 84 } : { top: c.bottom + 12, bot: Math.min(a.top, b.top) - 10 };
    }
    /* where the ship's base is drawn: 100 m up the stack, along the way it points */
    function D(q) { return [q.x + OFF * Math.sin(q.a), q.y + OFF * Math.cos(q.a)]; }
    function fit(pts, minH, fw, fh) {
      var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      pts.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
      var u = usable(), uh = Math.max(120, u.bot - u.top);
      return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, sc: Math.max((x1 - x0) / (W * fw), (y1 - y0) / (uh * fh), minH / Math.min(uh, W * 1.2)), my: (u.top + u.bot) / 2 };
    }
    var PAD = [[-90, -20], [90, -20], [0, 240]], TOWER = [[-70, -10], [70, -10], [0, 175]];
    /* each shot's framing at flight time t (t2: a moment ahead, so the camera never falls behind) */
    function shotFrame(s, t, t2) {
      var q = at(F.S, t), q2 = at(F.S, t2), d = D(q), d2 = D(q2), top = [d[0] + 70 * Math.sin(q.a), d[1] + 70 * Math.cos(q.a)];
      var b = F.B.length && t >= tS ? at(F.B, t) : null, b2 = F.B.length && t2 >= tS ? at(F.B, t2) : null;
      if (s.id === 'pad') return fit(PAD.concat([top, d2]), 330, 0.8, 0.8);
      if (s.id === 'wide') return endFrame();
      if (s.id === 'climb') return fit([[0, -20], [0, 330], top, d2], 330, 0.8, 0.8);
      if (s.id === 'stage') { var bb = b ? [b.x, b.y] : d, bl = b ? [b.x - 80 * Math.sin(b.a), b.y - 80 * Math.cos(b.a)] : [d[0] - 80 * Math.sin(q.a), d[1] - 80 * Math.cos(q.a)]; return fit([top, d, bb, bl], 300, PH ? 0.45 : 0.55, 0.55); }
      if (s.id === 'ret') return fit([[0, 0], [0, 330], [b ? b.x : d[0], b ? b.y : d[1]], b2 ? [b2.x, b2.y] : d2], 2000, 0.8, 0.75);
      if (s.id === 'catch') return fit(TOWER.concat([[b ? b.x : 0, b ? b.y : 0], b2 ? [b2.x, b2.y] : [0, 0]]), 230, 0.7, 0.75);
      /* the ship: where it is and the rest of this part of its flight (all of it once its engines are off for good); for the escape, the Earth too */
      var pts = [[q.x, q.y], [q2.x, q2.y]], t1 = s.t1s, t0 = s.from || s.t0, step = Math.max(1, Math.floor(F.S.length / 400));
      if (F.kind !== 'escape' && t1 >= lastBurn) { t1 = Infinity; if (F.kind === 'fall') t0 = tS; } /* a fall: its whole flight since staging, so its arc is seen and the camera holds still */
      if (F.kind === 'escape' && t1 >= lastBurn) t1 = lastBurn;
      if (F.kind !== 'fall') pts.push([RE * 1.03, -RE], [-RE * 1.03, -RE], [0, -2.03 * RE], [0, 0.03 * RE]); /* the whole Earth */
      for (var j = 0; j < F.S.length && F.S[j].t <= t1; j += step) if (F.S[j].t >= t0) pts.push([F.S[j].x, F.S[j].y]); /* the whole of this part, so the framing holds still */
      return fit(pts, 40e3, 0.8, 0.8);
    }
    function endFrame() {
      var pts = [[0, -20], [0, 330]]; for (var z = 0; z < F.S.length; z += 4) pts.push([F.S[z].x, F.S[z].y]);
      F.B.forEach(function (b, i) { if (i % 6 === 0) pts.push([b.x, b.y]); });
      if (F.kind === 'escape') pts.push([RE * 1.05, -RE], [-RE * 1.05, -RE], [0, -2.05 * RE]);
      return fit(pts, 330, 0.84, 0.84);
    }
    /* blend two framings along the smoothest zoom-and-pan path (van Wijk and Nuij, 2003): when the two are far apart the view widens
       just enough to carry the eye from one to the other, so neither slides off the screen at speed */
    function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
    function blend(a, b, k) {
      var R = 1.42, R2 = R * R, w0 = a.sc * W, w1 = b.sc * W, dx = b.cx - a.cx, dy = b.cy - a.cy, u1 = Math.hypot(dx, dy), my = a.my + (b.my - a.my) * k;
      if (u1 < 1e-4 * Math.min(w0, w1)) { var sc0 = Math.exp(Math.log(a.sc) + Math.log(b.sc / a.sc) * k); return { cx: a.cx + dx * k, cy: a.cy + dy * k, sc: sc0, my: my }; }
      var b0 = (w1 * w1 - w0 * w0 + R2 * R2 * u1 * u1) / (2 * w0 * R2 * u1), b1 = (w1 * w1 - w0 * w0 - R2 * R2 * u1 * u1) / (2 * w1 * R2 * u1);
      var r0 = Math.log(-b0 + Math.sqrt(b0 * b0 + 1)), r1 = Math.log(-b1 + Math.sqrt(b1 * b1 + 1)), Sx = (r1 - r0) / R, sv = k * Sx;
      var u = w0 / R2 * Math.cosh(r0) * Math.tanh(R * sv + r0) - w0 / R2 * Math.sinh(r0), w = w0 * Math.cosh(r0) / Math.cosh(R * sv + r0);
      if (k >= 1) { u = u1; w = w1; }
      return { cx: a.cx + dx / u1 * u, cy: a.cy + dy / u1 * u, sc: w / W, my: my };
    }
    /* half the time a change of shot takes: longer for a bigger change of zoom, up to 2.6 s */
    function span(a, b) { return Math.max(0.8, Math.min(2.6, 0.24 * Math.abs(Math.log(b.sc / a.sc)) + 0.5)); }
    function camAt(pp) {
      var t = TL.simAt(pp), t2 = TL.simAt(Math.min(TL.total, pp + 1.2)), S = TL.shots, i = 0;
      while (i < S.length - 1 && pp >= S[i + 1].p0) i++;
      var s = S[i], f = shotFrame(s, t, t2), len = s.p1 - s.p0;
      if (i < S.length - 1) { var nx = S[i + 1], fn = shotFrame(nx, t, t2), hb = Math.min(span(f, fn), 0.45 * Math.min(len, nx.p1 - nx.p0)); if (pp > s.p1 - hb) return blend(f, fn, sm((pp - (s.p1 - hb)) / (2 * hb))); }
      if (i > 0) { var pv = S[i - 1], fp = shotFrame(pv, t, t2), hp = Math.min(span(fp, f), 0.45 * Math.min(len, pv.p1 - pv.p0)); if (pp < s.p0 + hp) return blend(fp, f, sm((pp - (s.p0 - hp)) / (2 * hp))); }
      return f;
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
    }
    /* the launch tower: an open steel lattice, so the sky shows through it, with the catching arms, which swing shut round the booster as it comes down */
    function tower(t) {
      var TOP = 178, x0 = X(7), x1 = X(19), yb = Y(0), yt = Y(TOP), lw = Math.max(1, 1.6 / cam.sc * 1.2);
      ctx.save(); ctx.strokeStyle = C.tower; ctx.lineWidth = Math.max(1.2, lw * 1.6); ctx.beginPath(); ctx.moveTo(x0, yb); ctx.lineTo(x0, yt); ctx.moveTo(x1, yb); ctx.lineTo(x1, yt); ctx.stroke();
      ctx.lineWidth = Math.max(0.8, lw); ctx.beginPath();
      for (var y = 0; y < TOP; y += 12) { var a = Y(y), b = Y(Math.min(TOP, y + 12)); ctx.moveTo(x0, a); ctx.lineTo(x1, b); ctx.moveTo(x1, a); ctx.lineTo(x0, b); ctx.moveTo(x0, a); ctx.lineTo(x1, a); }
      ctx.moveTo(x0, yt); ctx.lineTo(x1, yt); ctx.stroke();
      /* the arms, seen side on: swung open they look short; shut, they reach across the booster just under its grid fins */
      /* on the pad they wait up by the ship's nose, as on the real pad (Flight 16 photos, Dec 2026); after lift-off the carriage runs down to catching height */
      /* on the pad they reach past the far side of the ship (John's pad photo, 31 Dec), swing open at lift-off and shut again round the booster */
      var c = F.B.length ? sm((t - (tC - 2.5)) / 3) : 0, pad = 1 - sm((t - 1) / 3), reach = 2.6 - 9.6 * Math.max(c, pad), ah = 160 - 62 * sm((t - 20) / 60);
      ctx.fillStyle = C.tower; ctx.fillRect(X(reach), Y(ah), x0 - X(reach), Math.max(1.5, 3.5 / cam.sc));
      ctx.fillRect(x0, Y(ah + 2), x1 - x0, Math.max(1.5, 5 / cam.sc));
      /* the short quick-disconnect arm at the join of ship and booster, pulled back at lift-off */
      if (t < 2) ctx.fillRect(X(4.5), Y(101), x0 - X(4.5), Math.max(1.5, 2.5 / cam.sc));
      /* the launch mount and the water deluge plate under it */
      ctx.fillRect(X(-8), Y(20), Math.max(2, 16 / cam.sc), Math.max(1.5, 3 / cam.sc));
      ctx.lineWidth = Math.max(1, 2 / cam.sc); ctx.beginPath(); [-7, 7].forEach(function (x) { ctx.moveTo(X(x), Y(20)); ctx.lineTo(X(x * 1.3), Y(0)); }); ctx.stroke();
      ctx.restore();
    }
    /* steam from the water deluge: a cloud that billows out along the ground at lift-off and thins away */
    function steam(t) {
      if (t > 70 || cam.sc > 120) return;
      var g = Math.min(1, t / 10), fade = Math.max(0, 1 - Math.max(0, t - 15) / 55);
      /* soft puffs, thick in the middle and fading at the edges, so they read as cloud rather than circles (31 Dec) */
      var sc = hex(C.steam), rgb = sc.join(',');
      ctx.save();
      for (var i = 0; i < 44; i++) {
        var k = i >> 1, side = i % 2 ? 1 : -1, j = Math.sin(i * 12.9898) * 0.5 + 0.5, d = (8 + k * 19 + j * 14) * (0.25 + 0.75 * g), x = side * d,
          rad = (30 + k * 6 + j * 16) * (0.35 + 0.65 * g), y = rad * 0.38 + Math.sin(i * 1.7) * 6 + t * 0.35 * k + j * 10;
        var px = X(x), py = Y(y), r = rad / cam.sc, gr = ctx.createRadialGradient(px, py, 0, px, py, r);
        gr.addColorStop(0, 'rgba(' + rgb + ',0.9)'); gr.addColorStop(0.55, 'rgba(' + rgb + ',0.45)'); gr.addColorStop(1, 'rgba(' + rgb + ',0)');
        ctx.globalAlpha = 0.75 * fade * (1 - i / 60); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(px, py, r, 0, 2 * Math.PI); ctx.fill();
      }
      ctx.restore();
    }
    function path(A, t, colr, dash, alpha, from, base) {
      ctx.save(); ctx.strokeStyle = colr; ctx.globalAlpha = alpha; ctx.lineWidth = PH ? 2 : 2.5; ctx.lineCap = 'round'; ctx.setLineDash(dash); ctx.beginPath();
      var started = false, P = function (q) { if (!base) return [q.x, q.y]; var o = q.t < tS ? 20 : OFF; return [q.x + o * Math.sin(q.a), q.y + o * Math.cos(q.a)]; };
      var far = function (x, y) { return Math.abs(x - W / 2) > 3 * W + 2000 || Math.abs(y - H / 2) > 3 * H + 2000; }, wasFar = true;
      for (var i = from || 0; i < A.length; i++) { if (A[i].t > t && !(alpha < 1)) break; if (alpha < 1 && A[i].t < t) continue; var d = P(A[i]), sx = X(d[0]), sy = Y(d[1]), fr = far(sx, sy);
        if (fr && wasFar) { started = false; continue; } started ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy); started = true; wasFar = fr; }
      if (!(alpha < 1) && started) { var q = at(A, t); if (q) { var e = P(q); ctx.lineTo(X(e[0]), Y(e[1])); } }
      ctx.stroke(); ctx.restore();
    }
    /* stand-in shapes, drawn pointing up with y running down the screen: the booster hangs below its point, the ship stands on its point */
    function boosterShape(len, wd) {
      ctx.fillStyle = C.steel; ctx.fillRect(-wd / 2, 0, wd, len * 0.95);
      ctx.beginPath(); ctx.moveTo(-wd / 2, len * 0.95); ctx.lineTo(wd / 2, len * 0.95); ctx.lineTo(wd * 0.56, len); ctx.lineTo(-wd * 0.56, len); ctx.fill();
      ctx.fillStyle = C.tower; ctx.fillRect(-wd / 2, 0, wd, len * 0.05); /* the vented ring on top, for hot staging */
      ctx.fillRect(-wd / 2 - wd * 0.34, len * 0.08, wd * 0.34, len * 0.07); ctx.fillRect(wd / 2, len * 0.08, wd * 0.34, len * 0.07); /* grid fins */
    }
    function shipShape(len, wd) {
      var nose = 0.2 * len, w2 = wd / 2;
      ctx.fillStyle = C.steel; ctx.fillRect(-w2, -len + nose, wd, len - nose);
      ctx.beginPath(); ctx.moveTo(-w2, -len + nose); ctx.quadraticCurveTo(-w2, -len, 0, -len); ctx.quadraticCurveTo(w2, -len, w2, -len + nose); ctx.fill();
      ctx.fillStyle = C.tower;
      [-1, 1].forEach(function (sd) {
        ctx.beginPath(); ctx.moveTo(sd * w2, -len * 0.78); ctx.lineTo(sd * (w2 + wd * 0.3), -len * 0.72); ctx.lineTo(sd * (w2 + wd * 0.3), -len * 0.63); ctx.lineTo(sd * w2, -len * 0.64); ctx.fill(); /* forward flaps */
        ctx.beginPath(); ctx.moveTo(sd * w2, -len * 0.3); ctx.lineTo(sd * (w2 + wd * 0.42), -len * 0.2); ctx.lineTo(sd * (w2 + wd * 0.42), -len * 0.03); ctx.lineTo(sd * w2, 0); ctx.fill(); /* aft flaps */
      });
    }
    function plume(y0, len, wd, h, dir, big) {
      var pl = Math.min(len * (big ? 0.8 : 0.6), Math.max(2, h / cam.sc + 4)), g = ctx.createLinearGradient(0, y0, 0, y0 + pl);
      g.addColorStop(0, C.plume); g.addColorStop(1, 'rgba(255,217,138,0)'); ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(-wd * (big ? 0.5 : 0.36), y0); ctx.lineTo(wd * (big ? 0.5 : 0.36), y0); ctx.lineTo(0, y0 + pl); ctx.closePath(); ctx.fill();
    }
    function sprite(pt, q, kind) {
      var L = kind === 'stack' ? 150 : kind === 'ship' ? 70 : 80, min = kind === 'stack' ? (PH ? 32 : 44) : (PH ? 18 : 24), len = Math.max(L / cam.sc, min), wd = Math.max(9 / cam.sc, len * (kind === 'stack' ? 0.06 : 0.1));
      ctx.save(); ctx.translate(X(pt[0]), Y(pt[1])); ctx.rotate(q.a);
      if (kind === 'stack') { var lb = len * 80 / 150; if (q.e) plume(lb, len, wd, q.h + 20, 1, true); boosterShape(lb, wd); shipShape(len - lb, wd); }
      else if (kind === 'booster') { if (q.e) plume(len, len, wd, q.h - 80, 1, q.e >= 13); boosterShape(len, wd); }
      else { if (q.e) plume(0, len, wd, q.h, 1, q.e >= 9); shipShape(len, wd); }
      ctx.restore();
      return len;
    }
    /* the glow of the ship's engines firing against the booster as they part */
    function glow(pt, t, len) {
      if (!(F.B.length && F.B[0].e === 3 && t >= tS && t < tS + 5)) return;
      var r = Math.max(len * 0.45, 16), gr = ctx.createRadialGradient(X(pt[0]), Y(pt[1]), 0, X(pt[0]), Y(pt[1]), r);
      gr.addColorStop(0, C.plume); gr.addColorStop(1, 'rgba(255,217,138,0)');
      ctx.save(); ctx.globalAlpha = 0.9 * (1 - (t - tS) / 5); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(X(pt[0]), Y(pt[1]), r, 0, 7); ctx.fill(); ctx.restore();
    }
    function label(pt, txt, len, colr, below, left) {
      ctx.save(); ctx.font = '700 ' + (PH ? 13 : 15) + 'px "Exo 2", system-ui, sans-serif'; ctx.fillStyle = colr; ctx.textBaseline = 'middle';
      var sg = below ? -1 : 1, ang = pt[2] || 0, cx = X(pt[0]) + sg * Math.sin(ang) * len / 2, cy = Y(pt[1]) - sg * Math.cos(ang) * len / 2; /* beside the middle of the body, off its side */
      var nx = Math.cos(ang), ny = Math.sin(ang); if (left ? nx > 0 : nx < 0) { nx = -nx; ny = -ny; }
      var x = cx + nx * (14 + len * 0.06), y = cy + ny * (14 + len * 0.06), tw = ctx.measureText(txt).width;
      ctx.textAlign = nx > 0.35 ? 'left' : nx < -0.35 ? 'right' : 'center'; var xl = ctx.textAlign === 'left' ? x : ctx.textAlign === 'right' ? x - tw : x - tw / 2;
      if (xl + tw > W - 8) { x -= xl + tw - (W - 8); } if (xl < 8) { x += 8 - xl; } if (Math.abs(nx) <= 0.35) y += ny > 0 ? 6 : -6; ctx.shadowColor = 'rgba(0,0,0,.9)'; ctx.shadowBlur = 4; ctx.fillText(txt, x, y); ctx.restore();
    }
    function frame(now) {
      var dt = Math.min(0.1, (now - last) / 1000); last = now; if (!ended) p = Math.min(TL.total, p + dt);
      var t = p < 0 ? 0 : TL.simAt(p); countSet();
      if (ended) { var ef = endFrame(); cam = blend(camFrom || ef, ef, sm((now - endAt) / 1600)); } else cam = camAt(Math.max(0, p));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var s = at(F.S, t); if (p < 0) s = Object.assign({}, s, { e: 33 }); var ds = D(s), skyF = Math.min(1, Math.max(0, s.h / 60e3));
      ctx.fillStyle = mix(C.sky0, C.sky1, skyF); ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = C.star; stars.forEach(function (z) { ctx.globalAlpha = z[2] * (0.15 + 0.85 * skyF); ctx.fillRect(z[0] * W, z[1] * H, 1.4, 1.4); }); ctx.globalAlpha = 1;
      drawEarth(); if (cam.sc < 12) tower(t); steam(t + (p < 0 ? p + PRE : PRE));
      var sepd = F.B.length && t >= tS;
      if (F.B.length) path(F.B, Math.max(tS, Math.min(t, Bend)), C.boost, [9, 7], 1);
      path(F.S, t, C.ship, [0.1, 7], 1, 0, true);
      if (t > lastBurn && F.kind !== 'escape' && !(t >= F.S[F.S.length - 1].t)) path(F.S, t, C.ship, [0.1, 7], 0.32, s.i, true);
      /* the short launch marks where the ship's fuel ran out: a ring, so it reads apart from the highest point's dot */
      if (SHORT && lastBurn && t >= lastBurn && F.kind !== 'hold' && F.kind !== 'hop') { var fo = at(F.S, lastBurn), fx = X(fo.x), fy = Y(fo.y); ctx.save(); ctx.strokeStyle = C.ship; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(fx, fy, 6, 0, 7); ctx.stroke(); ctx.fillStyle = C.ship; ctx.font = '600 ' + (PH ? 13 : 15) + 'px system-ui, sans-serif'; ctx.shadowColor = '#000'; ctx.shadowBlur = 4; var fl = fx > W * 0.6; ctx.textAlign = fl ? 'right' : 'left'; ctx.fillText('Fuel ran out', fx + (fl ? -14 : 14), fy + 5); ctx.restore(); }
      if (F.kind === 'fall' && n > 1 && t >= F.tmax) { var top = at(F.S, F.tmax); ctx.save(); ctx.fillStyle = C.ship; ctx.beginPath(); ctx.arc(X(top.x), Y(top.y), 4, 0, 7); ctx.fill(); ctx.font = '600 ' + (PH ? 13 : 15) + 'px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.shadowColor = '#000'; ctx.shadowBlur = 4; ctx.fillText('Highest point ' + km(F.maxh) + ' km', X(top.x), Y(top.y) - 14); ctx.restore(); }
      if (sepd) {
        var bq = at(F.B, t), lb = t >= Bend && cam.sc > 8 ? 0 : sprite([bq.x, bq.y], bq, 'booster'); if (t < tC + 14) label([bq.x, bq.y, bq.a], t >= Bend ? 'Booster, caught' : 'Booster', lb, C.boost, true, t > tC - 60);
        var lsh = sprite(ds, s, 'ship'); glow(ds, t, lsh); label([ds[0], ds[1], s.a], 'Ship', lsh, C.ship);
      } else sprite(ds, s, 'stack');
      hudSet(t, s, sepd ? at(F.B, t) : null);
      if (p >= TL.total && !ended) end();
      if (!done) raf = requestAnimationFrame(frame);
    }
    var cdEl = ov.querySelector('.fl-count'), cdLast = '';
    function countSet() {
      var w = ended ? '' : p < 0 ? String(Math.ceil(-p)) : p < 1.2 && F.kind !== 'hold' ? 'Liftoff' : '';
      if (w !== cdLast) { cdLast = w; cdEl.textContent = w; cdEl.classList.toggle('word', w === 'Liftoff'); }
    }
    var hudLast = 0, evEl = hud.querySelector('.fl-clock .ev');
    function hudSet(t, s, b) {
      var now = performance.now(); if (now - hudLast < 90 && !ended) return; hudLast = now;
      hud.querySelector('.fl-clock b').textContent = p < 0 ? 'T-' + clock(Math.ceil(-p)) : 'T+' + clock(t);
      var stEl = hud.querySelector('[data-s="ship"]'), bEl = hud.querySelector('[data-s="booster"]'), joined = !b;
      var setStage = function (el, id, q, fuel, eng) {
        dialSet(el, id, q.v, q.h); var hh = Math.max(0, q.h - (id === 'booster' && b ? 80 : 0)); el.querySelector('.hgt').textContent = hh < 1000 ? fmt(Math.round(hh / 10) * 10) + ' m' : fmt(hh / 1000) + ' km';
        var u = el.querySelectorAll('u'); u[0].style.width = (100 * fuel) + '%'; u[1].style.width = (100 * fuel) + '%';
        var cs = el.querySelectorAll('.fl-eng circle'), lit = 0;
        cs.forEach(function (c) { var ring = +c.dataset.r, on = id === 'booster' ? (eng >= 33 || (eng >= 13 && ring < 2) || (eng >= 3 && ring < 1)) : (eng >= 9 || (eng === 6 && ring === 1)); c.classList.toggle('on', !!on); if (on) lit++; });
        el.querySelector('.lit').textContent = lit + (lit === 1 ? ' engine lit' : ' engines lit');
      };
      setStage(stEl, 'ship', s, s.f, joined ? 0 : s.e);
      setStage(bEl, 'booster', b || s, b ? b.bf : (s.bf == null ? 0 : s.bf), b ? b.e : s.e);
      bEl.parentNode.classList.toggle('off', !!b && t >= Bend);
      var k = -1; if (p >= 0) EVS.forEach(function (e, i) { if (e.t <= t) k = i; });
      /* the latest event, for a few seconds (states that stay true, such as being in orbit, stay up) */
      var gone = k >= 0 && p - TL.pAt(EVS[k].t) >= (EVS[k].keep ? 1e9 : SHORT ? 3 : 5), key = gone ? -1 : k;
      if (!ended && key !== evShown) { evShown = key; evEl.textContent = key >= 0 ? EVS[key].n : ''; }
    }
    function end() {
      camFrom = cam ? { cx: cam.cx, cy: cam.cy, sc: cam.sc, my: cam.my } : null; endAt = performance.now(); ended = true; p = TL.total; skip.style.display = 'none';
      var last = F.ev[F.ev.length - 1]; evEl.textContent = last && last.keep ? last.n : ''; evShown = -2;
      if (F.kind === 'escape') { setTimeout(close, 1800); return; }
      hud.style.display = 'none';
      var o = F.orbit || {}, title, line, facts;
      if (F.kind === 'hold') { title = 'Engines off on the pad'; line = "The engines lit, but there wasn't enough fuel to lift off, so they shut down before the rocket was let go."; facts = 'Height 0 m'; }
      else if (F.kind === 'hop') { title = 'Back on the pad'; line = "It lifted off, but there was only enough fuel for a short hop, not even as high as the tower."; facts = 'Highest point ' + fmt(F.maxh) + ' m'; }
      else if (F.kind === 'fall') { title = 'Fell back to Earth'; line = F.maxh < 100e3 ? "The ship didn't reach space." : 'You reached space but not orbital speed, so the ship fell back to Earth.'; facts = 'Highest point ' + km(F.maxh) + ' km \u00b7 ' + (F.range < 5e3 ? 'came down close to the launch site' : 'landed ' + fmt(F.range / 1000) + ' km away'); }
      else if (F.kind === 'orbit') { title = 'In orbit'; line = "You're in orbit, but there isn't enough fuel to escape Earth's gravity."; facts = 'Lowest point ' + fmt(o.per / 1000) + ' km \u00b7 highest point ' + fmt(o.apo / 1000) + ' km'; }
      else { title = n >= 14 ? 'In a bigger elliptical orbit' : 'In an elliptical orbit'; line = "You're in an elliptical orbit, but there isn't enough fuel to escape Earth's gravity."; facts = 'Lowest point ' + fmt(o.per / 1000) + ' km \u00b7 highest point ' + fmt(o.apo / 1000) + ' km'; }
      var c = document.createElement('div'); c.className = 'fl-end';
      c.innerHTML = '<div class="kick">' + n + ' of 15 stars</div><h2>' + title + '</h2><p>' + line + '</p><p class="facts">' + facts + '</p><p class="facts">Fuel put back in the tanks.' + (SHORT ? ' ' + (15 - n) + (15 - n === 1 ? ' more star fills' : ' more stars fill') + ' them.' : '') + '</p><button class="done">Done</button>';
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
    return { flight: F, close: close, total: TL.total, shots: TL.shots, camAt: function (q) { return camAt(q); }, seek: function (q) { p = Math.max(0, Math.min(TL.total, q)); } };
  }
  window.LK_FLIGHT = { run: run, simulate: simulate, timeline: timeline, fuel: function (n) { n = Math.max(0, Math.min(15, n | 0)); return [n >= 9 ? 1 : FB[n], n <= 9 ? 0 : FSH[n]]; }, PB: PB, PS: PS };
})();
