/* How question text, worked calculations and line graphs are written on the page (window.QText).
   The same functions as lightkeeper/questions/index.html (question bank strand), moved here unchanged so the student pages can use them;
   keep the two in step until that page loads this file. Colours: --g-line, --g-line2, --ink and --mut, set in student.css. */
window.QText = (function () {
"use strict";
var M = window.LKMark;
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
var UNIT_AFTER = new RegExp("(\\d) (?=(?:°C|°|%|kg m/s|kg|N/kg|N m|m/s²|m/s|km/s|km/h|[kMGmµμn]?(?:m|s|g|N|J|W|V|A|Ω|Hz|Pa|Bq|C|T|Wh|eV)|cm³|m³|cm²|m²|mm|cm|km|min|minutes?|hours?|days?|years?|seconds?|metres?|light years|K)(?![A-Za-z0-9²³]))", "g");
// Model answers: sensible significant figures, standard form for very large or small numbers, digit groups kept together.
var SUPS = {"0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻"};
function group(t){ return t.replace(/^(-?\d+)/, function(m){ return m.replace(/-/, "").length < 5 ? m : m.replace(/\B(?=(\d{3})+$)/g, "\u202F"); }); }
function fmtNum(x, sf){
  x = +x; if (!isFinite(x)) return String(x);
  if (!sf && Number.isInteger(x) && Math.abs(x) < 1e6) return group(String(x)).replace(/^-/, "−");
  var p = sf || 3, a = Math.abs(x);
  if (a && (a >= 1e6 || a < 1e-3)){
    var e = Math.floor(Math.log10(a)), m = x / Math.pow(10, e);
    if (Math.abs(+m.toPrecision(p)) >= 10){ m /= 10; e++; }
    return (sf ? m.toPrecision(p) : String(+m.toPrecision(p))).replace(/^-/, "−") + " × 10" + String(e).split("").map(function(c){ return SUPS[c]; }).join("");
  }
  var t = sf ? x.toPrecision(p) : String(+x.toPrecision(p));
  return group(/e/.test(t) ? String(+t) : t).replace(/^-/, "−");
}
function rich(s, v){
  s = esc(M.fill(s, v));
  // A nuclear equation never breaks across lines (John, 16 Dec): wrap the whole chain of symbols in one unbreakable span.
  var NUC = "\\[\\[[^\\]]+\\]\\]", TERM = "(?:(?:\\d+|x) )?(?:" + NUC + "|\\?)";
  s = s.replace(new RegExp("(?:" + TERM + ")(?:\\s*(?:\\+|→)\\s*" + TERM + ")+(?: \\+ [a-z]+(?: [a-z]+)?(?=[.,?]|$))?", "g"), function(m){ return '<span class="eq">' + m + '</span>'; });
  // A number never breaks from its unit, and digit groups (22 000) never split.
  s = s.replace(/(\d) (?=\d{3}(?![\d.]))/g, "$1\u202F").replace(UNIT_AFTER, "$1\u00A0");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");   // **not**: the word an exam prints in bold
  return s.replace(/\[\[([^\]|]+)\|([^\]|]+)\|([^\]|]+)\]\]/g, function(_, a, z, x){
    return '<span class="nuc" aria-label="' + x + '-' + a + ', atomic number ' + z + '"><span class="st"><span>' + a + '</span><span>' + z + '</span></span>' + x + '</span>';
  });
}
// Working lines: equals signs line up down the page, the way students should set out a calculation.
/** Feedback text, with any chain like "a = 0.75 ÷ 0.25 = 3 m/s²" set out as working lined up on = (John's rule T3). */
function fbRich(t, v){
  if (v) t = M.fill(String(t), v);   // fill first: a filled-in value can carry its own line break
  // Feedback written with line breaks: each run of working lines ("12 = 2.0 × R") is set out one step per line, lined up on =
  if (/\n/.test(t)){
    var out = '', run = [];
    var flush = function(){ if (run.length){ out += '<span class="work fbw">' + run.map(function(l){ var i = /^= /.test(l) ? -1 : l.indexOf(" = "), lhs = i < 0 ? '' : l.slice(0, i).trim(), rhs = i < 0 ? l.slice(2).trim() : l.slice(i + 3).trim(); return '<span class="lhs">' + rich(lhs, v) + '</span><span class="weq">=</span><span class="rhs">' + rich(rhs, v) + '</span>'; }).join('') + '</span>'; run = []; } };
    String(t).split(/\n+/).forEach(function(l){
      l = l.trim(); if (!l) return;
      if (/^(?:[^=]{1,24}\s)?=\s[^=]+$/.test(l) && !/[.!?:]$/.test(l)) run.push(l);
      else { flush(); out += '<span class="fbp">' + fbRich(l, v) + '</span> '; }
    });
    flush(); return out;
  }
  return String(t).split(/(?<=\.)\s+/).map(function(sen){
    var parts = sen.split(/\s=\s/);
    if (parts.length < 3) return rich(sen, v);
    // only a pure chain of working is set out on =; a sentence with words in the middle stays prose, or it shows false sums
    var mathy = function(x){ return x.length <= 28 && /\d/.test(x) && !/\b(?:and|so|then|is|in|out|of|the|gives|by|for|on)\b|[,;:…]/.test(x) && !/[A-Za-z]{5,}/.test(x); };
    if (!parts.slice(1).every(function(x){ return mathy(x.replace(/\.$/, '')); })) return rich(sen, v);
    var lhs0 = parts[0].match(/^(.*(?::|,| so| then))\s+(\S.{0,30})$/), lhsTxt = lhs0 ? lhs0[2] : parts[0];
    if (lhsTxt.length > 24 || /\b(?:is|the|for|example|on|after)\b/i.test(lhsTxt)) return rich(sen, v);
    var lhs = parts[0], pre = '', m = lhs.match(/^(.*(?::|,| so| then))\s+(\S.{0,30})$/);
    if (m) { pre = m[1]; lhs = m[2]; }
    var last = parts.length - 1, end = parts[last].match(/\.$/) ? '' : '';
    parts[last] = parts[last].replace(/\.$/, '');
    var rows = '<span class="lhs">' + rich(lhs, v) + '</span><span class="weq">=</span><span class="rhs">' + rich(parts[1], v) + '</span>';
    for (var k = 2; k <= last; k++) rows += '<span class="lhs"></span><span class="weq">=</span><span class="rhs">' + rich(parts[k], v) + '</span>';
    return (pre ? rich(pre, v) + ' ' : '') + '<span class="work fbw">' + rows + '</span>' + end;
  }).join(' ');
}
function workLine(l, v){
  var i = l.indexOf("= ");
  if (i < 0) return '<span class="txt">' + rich(l, v) + '</span>';
  return '<span class="lhs">' + rich(l.slice(0, i).trim(), v) + '</span><span class="eqs weq">=</span><span class="rhs">' + rich(l.slice(i + 2), v) + '</span>';
}
// Axis titles read "Time (s)", never "time in s" (corrections.md F3).
function axisTitle(t){
  t = String(t);
  var i = t.lastIndexOf(" in ");
  if (t.indexOf("(") < 0 && i > 0) t = t.slice(0, i) + " (" + t.slice(i + 4) + ")";
  return /^[a-z]{4,}\b/.test(t) ? t.charAt(0).toUpperCase() + t.slice(1) : t;   // not "sin i" or "g"
}
// On a phone the figure is drawn larger inside the same viewBox, so its text still shows at 15 px or more when it shrinks to fit.
function lineGraph(g, small){
  var NARROW = window.innerWidth <= 760;
  // kind "line": axes from 0, gridlines (major every xstep/ystep, 5 small squares each), straight segments through pts.
  // small = drawn narrow, beside the choices: the letters are bigger in the drawing, so they come out the same size on screen
  var fs = NARROW ? 25 : small ? 27 : 20, W = 520, H = NARROW || small ? 400 : 350, L = Math.round(20 + 3.5 * fs), B = Math.round(22 + 2.5 * fs), R = Math.round(20 + .9 * fs), Tp = Math.round(fs * .6 + 6);
  var xt = axisTitle(g.xlabel), yt = axisTitle(g.ylabel);
  // a long axis title goes on two lines rather than running past the end of its axis
  var two = function(t, room){ if (t.length * fs * 0.56 <= room) return [t]; var w = t.split(" "), best = null;
    for (var k = 1; k < w.length; k++){ var a = w.slice(0, k).join(" "), b = w.slice(k).join(" "), m = Math.max(a.length, b.length); if (!best || m < best.m) best = {m: m, l: [a, b]}; } return best ? best.l : [t]; };
  var yl = two(yt, H - B - Tp - 8); if (yl.length > 1){ L += Math.round(fs * 1.45); }
  var xl = two(xt, W - L - R - 8); if (xl.length > 1){ B += Math.round(fs * 1.45); H += Math.round(fs * 1.45); }
  var pw = W - L - R, ph = H - B - Tp;
  var xm = +g.xmax, ym = +g.ymax, xs = +g.xstep, ys = +g.ystep, nx = Math.round(xm / xs), ny = Math.round(ym / ys);
  var X = function(x){ return L + pw * x / xm; }, Y = function(y){ return Tp + ph - ph * y / ym; };
  var s = '<svg class="gr" font-size="' + fs + '" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" role="img" aria-label="Graph of ' + esc(yt) + ' against ' + esc(xt) + '">', i;
  for (i = 0; i <= nx * 5; i++) s += '<line x1="' + X(xm * i / (nx * 5)) + '" y1="' + Tp + '" x2="' + X(xm * i / (nx * 5)) + '" y2="' + (Tp + ph) + '" stroke="var(--g-line' + (i % 5 ? '' : '2') + ')" stroke-width="' + (i % 5 ? .5 : 1) + '"/>';
  for (i = 0; i <= ny * 5; i++) s += '<line x1="' + L + '" y1="' + Y(ym * i / (ny * 5)) + '" x2="' + (L + pw) + '" y2="' + Y(ym * i / (ny * 5)) + '" stroke="var(--g-line' + (i % 5 ? '' : '2') + ')" stroke-width="' + (i % 5 ? .5 : 1) + '"/>';
  var num = function(n){ return String(+n.toPrecision(6)); };
  // number every major line where they fit; otherwise every second (or third) one
  var wide = Math.max.apply(null, Array.from({length: nx + 1}, function(_, k){ return num(xs * k).length; }));
  var sx = 1; while (pw / nx * sx < wide * fs * 0.62 + fs * 0.8) sx++;
  var sy = 1; while (ph / ny * sy < fs * 1.35) sy++;
  for (i = 0; i <= nx; i += sx) s += '<text x="' + X(xs * i) + '" y="' + (Tp + ph + fs + 6) + '" text-anchor="middle">' + num(xs * i) + '</text>';
  for (i = 0; i <= ny; i += sy) s += '<text x="' + (L - 8) + '" y="' + (Y(ys * i) + fs * 0.35) + '" text-anchor="end">' + num(ys * i) + '</text>';
  // line labels sit just past each line's end; where two ends are too close (or on the axis), above each line's highest point instead
  var ends = (g.lines || []).map(function(ln){ var e = ln.pts[ln.pts.length - 1]; return [X(+e[0]), Y(+e[1])]; });
  var crowd = ends.some(function(a, i){ return a[1] > Tp + ph - fs || ends.some(function(b, j){ return j > i && Math.abs(a[1] - b[1]) < fs * 1.4 && Math.abs(a[0] - b[0]) < fs * 2; }); });
  var tops = (g.lines || []).map(function(ln){ var t = ln.pts.reduce(function(m, p){ return +p[1] > +m[1] ? p : m; }); return [X(+t[0]), Y(+t[1])]; }), apart = null;
  // where a label would land on the other label or on the other line, each goes just above or below its own line, clear of both, where the two are well apart
  var at = function(ln, x){ for (var j = 1; j < ln.pts.length; j++){ var a = ln.pts[j - 1], b = ln.pts[j]; if (x >= +a[0] && x <= +b[0] && +b[0] > +a[0]) return +a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return null; };
  var onLine = function(ln, bx){ for (var n = 0; n <= 8; n++){ var y = at(ln, (bx[0] + (bx[1] - bx[0]) * n / 8 - L) * xm / pw); if (y != null && Y(y) > bx[2] && Y(y) < bx[3]) return true; } return false; };
  if (tops.length === 2 && g.lines[0].label && g.lines[1].label){
    var box = tops.map(function(t, k){ var w = String(g.lines[k].label).length * fs * .6, x = crowd ? t[0] - w / 2 : ends[k][0] + 6, y = crowd ? t[1] - 12 : ends[k][1] + fs * .35; return [x, x + w, y - fs * .8, y + 3]; });
    if (box[0][0] < box[1][1] && box[1][0] < box[0][1] && box[0][2] < box[1][3] && box[1][2] < box[0][3] || onLine(g.lines[1], box[0]) || onLine(g.lines[0], box[1]))
      [0, 1].forEach(function(k){
        var w = String(g.lines[k].label).length * fs * .6, best = null;
        for (var n = 2; n < 60; n++) for (var up = 1; up >= 0; up--){
          var gx = xm * n / 60, own = at(g.lines[k], gx), oth = at(g.lines[1 - k], gx); if (own == null || oth == null) continue;
          for (var off = 5; off <= 25; off += 5){
            var y = up ? Y(own) - off : Y(own) + off + fs * .75, b = [X(gx) - w / 2, X(gx) + w / 2, y - fs * .78, y + 3], mid = y - fs * .37, far = Math.abs(mid - Y(oth)), near = Math.abs(mid - Y(own));
            if (b[2] < Tp || b[3] > Tp + ph || b[0] < L || onLine(g.lines[0], b) || onLine(g.lines[1], b)) continue;
            var o = apart && apart[0]; if (o && b[0] < o.b[1] + 4 && o.b[0] < b[1] + 4 && b[2] < o.b[3] + 4 && o.b[2] < b[3] + 4) continue;
            var score = Math.min(far - near, 40) - off; if (!best || score > best.score) best = {score: score, x: X(gx), y: y, b: b}; break;
          }
        }
        apart = apart || []; apart[k] = best || {x: tops[k][0], y: tops[k][1] - 12, b: box[k]};
      });
  }
  (g.lines || []).forEach(function(ln, k){
    var d = ln.pts.map(function(p, j){ return (j ? 'L' : 'M') + X(+p[0]).toFixed(1) + ' ' + Y(+p[1]).toFixed(1); }).join('');
    s += '<path d="' + d + '" fill="none" stroke="var(--ink)" stroke-width="2.2"' + (k ? ' stroke-dasharray="7 5"' : '') + '/>';
    if (!ln.label) return;
    if (apart) s += '<text x="' + apart[k].x + '" y="' + apart[k].y + '" text-anchor="middle" font-weight="700">' + esc(ln.label) + '</text>';
    else if (crowd){ var top = ln.pts.reduce(function(m, p){ return +p[1] > +m[1] ? p : m; }); s += '<text x="' + X(+top[0]) + '" y="' + (Y(+top[1]) - 12) + '" text-anchor="middle" font-weight="700">' + esc(ln.label) + '</text>'; }
    else { var e = ln.pts[ln.pts.length - 1]; s += '<text x="' + (X(+e[0]) + 6) + '" y="' + (Y(+e[1]) + fs * 0.35) + '" font-weight="700">' + esc(ln.label) + '</text>'; }
  });
  xl.forEach(function(t, k){ s += '<text x="' + (L + pw / 2) + '" y="' + (H - 10 - (xl.length - 1 - k) * fs * 1.45) + '" text-anchor="middle">' + esc(t) + '</text>'; });
  yl.forEach(function(t, k){ s += '<text transform="translate(' + (fs + k * fs * 1.45) + ' ' + (Tp + ph / 2) + ') rotate(-90)" text-anchor="middle">' + esc(t) + '</text>'; });
  return s + '</svg>';
}

function graph(it, v, small){
  if (it.graph.kind === "line") return lineGraph(JSON.parse(M.fill(JSON.stringify(it.graph), v)), small);
  // kind "decay": activity against time, drawn as a smooth curve through 200 points
  var g = it.graph, A0 = +M.fill(g.A0, v), T = +M.fill(g.T, v), tmax = +M.fill(g.tmax, v);
  var ymax = Math.ceil(A0 / 200) * 200; if (ymax < A0 * 1.05) ymax += 200;
  var pts = []; for (var i = 0; i <= 200; i++){ var t = tmax * i / 200; pts.push([t, A0 * Math.pow(2, -t / T)]); }
  return lineGraph({xlabel: M.fill(g.xlabel, v), ylabel: M.fill(g.ylabel, v), xmax: tmax, xstep: tmax / 10, ymax: ymax, ystep: 200, lines: [{pts: pts}]}, small);
}

return {esc: esc, rich: rich, fbRich: fbRich, workLine: workLine, fmtNum: fmtNum, graph: graph};
})();
