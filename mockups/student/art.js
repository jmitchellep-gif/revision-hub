/* Drawings made in code: icons, topic symbols, star stages, the round windows onto the night sky, the sky behind the page heads,
   and figures for the key ideas. Colours are classes in student.css. */
window.Art = (function () {
  'use strict';
  function svg(w, h, body, cls, label) { return '<svg class="' + (cls || 'ic') + '" viewBox="0 0 ' + w + ' ' + h + '" ' + (label ? 'role="img" aria-label="' + label + '"' : 'aria-hidden="true"') + '>' + body + '</svg>'; }
  var I = {
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>', cup: '<path d="M5 9h11v6a4 4 0 01-4 4H9a4 4 0 01-4-4zM16 10.500h1.500a2.500 2.500 0 010 5H16M8.500 3.500v2.500M12 3.500v2.500"/>',
    undo: '<path d="M8.500 5L4 9.500 8.500 14M4 9.500h10.500a5 5 0 010 10H9"/>', redo: '<path d="M15.500 5L20 9.500 15.500 14M20 9.500H9.500a5 5 0 000 10H15"/>',
    go: '<path d="M9 5l7 7-7 7"/>', arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>', down: '<path d="M5 9l7 7 7-7"/>', back: '<path d="M15 5l-7 7 7 7"/>',
    tick: '<path d="M4.5 12.5l5 5L20 6.5"/>', cross: '<path d="M6 6l12 12M18 6L6 18"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    calc: '<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M8.500 7h7M8.500 12h.01M12 12h.01M15.500 12h.01M8.500 16.500h.01M12 16.500h.01M15.500 16.500h.01"/>',
    paper: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>', lab: '<path d="M9 3h6M10 3v6l-5.500 9.500a1.800 1.800 0 001.600 2.500h11.800a1.800 1.800 0 001.600-2.500L14 9V3M7.500 15h9"/>',
    calcs: '<path d="M4 8h7M7.500 4.500v7M14 8h6M4.500 14.500l5 5M9.500 14.500l-5 5M14 17h6"/><path d="M17 13.800h.01M17 20.200h.01"/>', graph: '<path d="M4 3v17h17"/><path d="M7 16l4-5 3.500 2.500L20 6"/>', bench: '<path d="M12 3v11.500a3.500 3.500 0 11-4 0V5a2 2 0 014 0"/><path d="M16 6h4M16 10h3M16 14h4"/>', pen: '<path d="M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19z"/><path d="M14 6.500l3.500 3.500"/>', skill: '<path d="M4 20h16M5 20v-6h4v6M10 20V9h4v11M15 20V4h4v16"/>', book: '<path d="M12 6c-2-1.500-5-2-9-2v14c4 0 7 .500 9 2 2-1.500 5-2 9-2V4c-4 0-7 .500-9 2zM12 6v14"/>'
  };
  function icon(n) { return svg(24, 24, I[n]); }
  function topic(t) { return '<img class="tp" src="img/topic-' + t + '.webp" alt="" width="40" height="40">'; }

  /* a star's stage: dotted ring, dot, four points, eight points, dashed ring when it is due for review */
  function points(n, R, r, c) { var p = []; for (var i = 0; i < n * 2; i++) { var a = Math.PI * i / n - Math.PI / 2, q = i % 2 ? r : R; p.push((c + q * Math.cos(a)).toFixed(2) + ' ' + (c + q * Math.sin(a)).toFixed(2)); } return 'M' + p.join('L') + 'z'; }
  function stage(x) {
    if (!Stu.story() && !x.stage && (x.tries || x.tested)) x = { stage: 1, fading: x.fading };     // tried: Started, like the word beside it
    if (window.COSMOS_DASHBOARD && x.stage === 2) x = { stage: 1, fading: x.fading };
    /* story off: a ring that fills, no stars */
    if (!Stu.story() && !x.fading) { var a = [0, 120, 240][x.stage] * Math.PI / 180, big = x.stage === 2 ? 1 : 0; return svg(32, 32, x.stage === 3 ? '<circle class="f" cx="16" cy="16" r="12.500"/><path class="tk" d="M10.500 16.500l4 4 7.500-8.500"/>' : '<circle cx="16" cy="16" r="11.500"/>' + (x.stage ? '<path class="f" d="M16 16V4.500A11.500 11.500 0 ' + big + ' 1 ' + (16 + 11.5 * Math.sin(a)).toFixed(2) + ' ' + (16 - 11.5 * Math.cos(a)).toFixed(2) + 'z"/>' : ''), 'ic sg'); }
    if (x.fading) return svg(32, 32, '<circle cx="16" cy="16" r="13" stroke-dasharray="4.500 3.670"/><path d="M21.500 13a6.300 6.300 0 10.600 5M22 9v4.500h-4.500"/>', 'ic sg');
    return svg(32, 32, ['<circle cx="16" cy="16" r="11" stroke-dasharray=".1 4.930" stroke-width="2.800"/>', '<circle class="f" cx="16" cy="16" r="5.500"/>',
      '<path class="f" d="' + points(4, 13, 4, 16) + '"/>', '<path class="f" d="' + points(8, 14, 4.500, 16) + '"/>'][x.stage], 'ic sg');
  }
  /* the same stages as a window onto the night sky, for the big moments */
  function night(x, cls) {
    var dots = [[18, 30], [92, 22], [102, 70], [26, 88], [74, 104], [44, 14], [12, 60], [88, 92]].map(function (d, i) { return '<circle class="nd" cx="' + d[0] + '" cy="' + d[1] + '" r="' + (i % 3 ? .9 : 1.400) + '"/>'; }).join('');
    var u = 'n' + x.stage + (x.fading ? 'f' : ''), body = ['<g class="cloud"><ellipse cx="54" cy="64" rx="30" ry="14"/><ellipse cx="68" cy="52" rx="22" ry="12"/><ellipse cx="46" cy="52" rx="16" ry="9"/></g>',
      '<circle class="ember" cx="60" cy="60" r="24"/><circle class="core" cx="60" cy="60" r="8"/>',
      '<circle class="halo" cx="60" cy="60" r="34"/><path class="core" d="' + points(4, 34, 5, 60) + '"/><circle class="core" cx="60" cy="60" r="9"/>',
      '<circle class="halo big" cx="60" cy="60" r="50"/><path class="core" d="' + points(4, 48, 6, 60) + '"/><path class="core" transform="rotate(45 60 60)" d="' + points(4, 27, 6, 60) + '"/><circle class="core" cx="60" cy="60" r="13"/>'][x.stage];
    return svg(120, 120, '<defs><radialGradient id="sky-' + u + '" cx=".5" cy=".45" r=".6"><stop offset="0" class="s1"/><stop offset="1" class="s2"/></radialGradient><radialGradient id="halo-' + u + '"><stop offset="0" class="h1"/><stop offset="1" class="h2"/></radialGradient><filter id="soft"><feGaussianBlur stdDeviation="5"/></filter></defs>' +
      '<circle cx="60" cy="60" r="58" fill="url(#sky-' + u + ')"/>' + dots + '<g class="sun">' + body.replace(/class="halo( big)?"/g, 'class="halo" fill="url(#halo-' + u + ')"').replace('class="ember"', 'class="halo" fill="url(#halo-' + u + ')"') + '</g>' + (x.fading ? '<circle class="due" cx="60" cy="60" r="54" stroke-dasharray="9 7.150"/>' : '') + '<circle class="rim" cx="60" cy="60" r="58"/>', 'night st' + x.stage + (x.fading ? ' fading' : '') + ' ' + (cls || ''));
  }
  /** Five dots, filled to the average, with the number beside them. */
  function dots(v, label) {
    if (v == null) return '<span class="conf none" role="img" aria-label="' + label + ', not rated">–</span>';
    var n = v % 1 ? v.toFixed(1) : String(v), h = '';
    for (var i = 0; i < 5; i++) h += '<i><b style="width:' + Math.round(100 * Math.max(0, Math.min(1, v - i))) + '%"></b></i>';
    return '<span class="conf" role="img" aria-label="' + label + ', ' + n + ' out of 5"><span class="ds">' + h + '</span><span class="n">' + n + '</span></span>';
  }
  var LOGO = '<svg class="logo" viewBox="0 0 44 40" aria-hidden="true"><g transform="rotate(-24 22 20)"><ellipse class="o" cx="22" cy="20" rx="20" ry="11"/><ellipse class="o" cx="22" cy="20" rx="11" ry="6"/><circle class="d" cx="22" cy="20" r="4"/><circle class="m" cx="41" cy="17" r="3.400"/></g></svg>';

  /** A big picture for a star's steps: its own figure where there is one, or the topic's emblem. */
  var PIC = { S67: 'img/passenger-airbag.webp' };
  function picture(id, t) { return '<img class="pic' + (PIC[id] ? ' own' : '') + '" src="' + (PIC[id] || 'img/topic-' + t + '-big.webp') + '" alt="">'; }

  /* the teacher view's sky: orbits, a planet and the Sun */
  function sky() { return '<div class="sky" aria-hidden="true"></div>'; }

  /* figures for key ideas. Arrows are drawn to scale: 6000 N is exactly three times as long as 2000 N */
  function arrow(x, y, len, cls) { var d = len < 0 ? -1 : 1, e = x + len; return '<path class="ar ' + cls + '" d="M' + x + ' ' + y + 'H' + (e - 9 * d) + '"/><path class="ah ' + cls + '" d="M' + e + ' ' + y + 'l' + (-15 * d) + ' -8v16z"/>'; }
  function crash() {
    function one(y, img, head, time, force, len) {
      return '<text class="fh" x="0" y="' + (y + 18) + '">' + head + '</text><image href="img/' + img + '" x="0" y="' + (y + 28) + '" width="262" height="150" preserveAspectRatio="xMidYMid slice"/>' +
        '<text class="fr" x="528" y="' + (y + 62) + '">Stops in ' + time + '</text>' + arrow(288 + 240, y + 96, -len, 'force') + '<text class="fb fr" x="528" y="' + (y + 134) + '">' + force + '</text>';
    }
    return '<figure class="fig"><svg viewBox="-2 -20 536 442" role="img" aria-label="Two crashes with the same change in momentum, 600 kg m/s. Without an airbag the passenger stops in 0.10 s and the average force is 6000 N. With an airbag it takes 0.30 s and the force is 2000 N."><text class="ft" x="0" y="6">Same change in momentum: 600 kg m/s</text>' +
      one(38, 'passenger-no-airbag.webp', 'Without an airbag', '0.10 s', '6000 N', 240) + one(232, 'passenger-airbag.webp', 'With an airbag', '0.30 s', '2000 N', 80) + '</svg></figure>';
  }
  var FIG = { 'P1.26': crash, 'P1.28': crash };
  return { icon: icon, topic: topic, stage: stage, night: night, picture: picture, dots: dots, LOGO: LOGO, sky: sky, figure: function (p) { return FIG[p] ? FIG[p]() : ''; } };
})();
