/* Graph paper for the trial lab page: one line on whole squares, drawn as SVG. Colours are classes in lab.css. */
window.LabGraph = (function () {
  'use strict';
  /** The smallest axis that holds the biggest value: [top, one big square]. */
  function axis(max, steps) { return steps.find(function (s) { return s[0] >= max - 1e-9; }) || steps[steps.length - 1]; }
  /** o: w, h, cls, yName, yUnit, top, big, xTop, pts, area, end (shape), label */
  function draw(o) {
    var L = 62, R = 14, T = o.title === false ? 12 : 34, B = 50, W = o.w - L - R, H = o.h - T - B, xt = o.xTop || 10, i, s = '';
    var X = function (t) { return L + W * t / xt; }, Y = function (v) { return T + H - H * v / o.top; }, n = Math.round(o.top / o.big);
    for (i = 0; i <= xt * 2; i++) s += '<path class="g' + (i % 2 ? ' s' : '') + '" d="M' + X(i / 2).toFixed(1) + ' ' + T + 'v' + H + '"/>';
    for (i = 0; i <= n * 2; i++) s += '<path class="g' + (i % 2 ? ' s' : '') + '" d="M' + L + ' ' + Y(i * o.big / 2).toFixed(1) + 'h' + W + '"/>';
    s += '<path class="axis" d="M' + L + ' ' + T + 'v' + H + 'h' + W + '"/>';
    var every = W / xt < 24 ? 2 : 1;
    for (i = 0; i <= xt; i += every) s += '<text class="num" x="' + X(i).toFixed(1) + '" y="' + (T + H + 18) + '" text-anchor="middle">' + i + '</text>';
    for (i = 0; i <= n; i++) s += '<text class="num" x="' + (L - 8) + '" y="' + (Y(i * o.big) + 5.5).toFixed(1) + '" text-anchor="end">' + +(i * o.big).toFixed(2) + '</text>';
    s += '<text class="ax" x="' + (L + W / 2) + '" y="' + (o.h - 6) + '" text-anchor="middle">Time (s)</text><text class="ax" transform="translate(16 ' + (T + H / 2) + ') rotate(-90)" text-anchor="middle">' + o.yName + ' (' + o.yUnit + ')</text>';
    if (o.title !== false) s += '<text class="ttl" x="' + L + '" y="21">' + o.title + '</text>';
    var p = o.pts, d = p.map(function (q, k) { return (k ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1); }).join('');
    if (o.area && p.length > 1) s += '<path class="area" d="' + d + 'L' + X(p[p.length - 1][0]).toFixed(1) + ' ' + Y(0) + 'L' + X(p[0][0]).toFixed(1) + ' ' + Y(0) + 'z"/>';
    if (p.length > 1) s += '<path class="line-' + o.cls + '" d="' + d + '"/>';
    if (o.end) { var e = p[p.length - 1], x = X(e[0]), y = Y(e[1]); s += o.end === 'square' ? '<rect class="end-' + o.cls + '" x="' + (x - 5.5) + '" y="' + (y - 5.5) + '" width="11" height="11"/>' : '<circle class="end-' + o.cls + '" cx="' + x + '" cy="' + y + '" r="6"/>'; }
    return '<svg class="gp" viewBox="0 0 ' + o.w + ' ' + o.h + '" width="' + o.w + '" height="' + o.h + '" role="img" aria-label="' + o.label + '">' + s + '</svg>';
  }
  return { draw: draw, axis: axis };
})();
