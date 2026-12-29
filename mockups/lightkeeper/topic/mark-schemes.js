/* "Which points does this answer score?" on mark-schemes.html. One made-up answer to the critical angle question; the student ticks the points it makes, then Done
   shows which points score and why. Nothing is saved. The rows grow to hold the reasons after Done; on a phone, where Done is under them, the score and Try again move above the first row and the page goes there. */
(function () {
  'use strict';
  // [the scheme's point, does the answer score it, why]
  var P = [
    ['shine a ray (of light) through the curved side, at the middle of the flat side', true, 'It doesn’t say “of light”, but that’s in brackets.'],
    ['increase the angle of incidence slowly / gradually', true, 'It says “slowly”. Either word scores.'],
    ['until the refracted ray is along the flat side/eq', true, '“The ray comes out along the flat side” means the same.'],
    ['measure the angle between the incident ray and the <strong>normal</strong>', false, 'The scheme rejects the angle between the ray and the flat side.'],
    ['beyond this angle there is <u>total internal reflection</u>', false, 'It has to say “total internal reflection” or “TIR”.'],
    ['repeat <strong>AND</strong> find the mean', false, 'It says repeat, but not find the mean.'],
    ['max. 2 for details that improve accuracy, e.g. narrow ray, darkened room', true, 'The dark room scores one mark. “Be careful” is ignored.']];
  var TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
  var CROSS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var list = document.getElementById('tk'), go = document.getElementById('go'), score = document.getElementById('sc'), right = P.filter(function (p) { return p[1]; }).length;
  function start() {
    list.className = 'mtk'; list.parentNode.classList.remove('scored'); score.textContent = ''; go.textContent = 'Done'; go.disabled = true;
    list.innerHTML = P.map(function (p, i) {
      return '<li><button class="tick" id="t' + i + '" aria-pressed="false" aria-labelledby="p' + i + '">' + TICK + '</button><label for="t' + i + '" id="p' + i + '">' + p[0] + '</label><span class="vd"></span>' +
        '<p class="wy" aria-hidden="true"><b>' + (p[1] ? 'This scores.' : 'This doesn’t score.') + '</b> ' + p[2] + '</p></li>';
    }).join('');
  }
  function finish() {
    var agree = 0;
    [].forEach.call(list.children, function (li, i) {
      var b = li.querySelector('.tick'), ok = (b.getAttribute('aria-pressed') === 'true') === P[i][1], v = li.querySelector('.vd');
      b.disabled = true; if (ok) agree++;
      v.className = 'vd ' + (ok ? 'ok' : 'no'); v.innerHTML = '<span>' + (ok ? 'You were right' : P[i][1] ? 'You missed this' : 'You gave a mark') + '</span>' + (ok ? TICK : CROSS);
      li.querySelector('.wy').removeAttribute('aria-hidden');
    });
    list.classList.add('done'); list.parentNode.classList.add('scored'); if (innerWidth <= 640) go.parentNode.scrollIntoView(); else if (go.getBoundingClientRect().top < 70 || list.getBoundingClientRect().top < 64) list.parentNode.scrollIntoView(); go.textContent = 'Try again';
    score.innerHTML = '<b>This answer scores ' + right + ' out of 5.</b> You were right on ' + agree + ' of the ' + P.length + ' points.';
  }
  list.addEventListener('click', function (e) { var b = e.target.closest('.tick'); if (!b || b.disabled) return; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); go.disabled = !list.querySelector('[aria-pressed=true]'); });
  go.addEventListener('click', function () { if (list.classList.contains('done')) start(); else finish(); });
  start();

  /* a numbered pin goes to its rule, and the rule's number goes back; both are framed, with the words it is about, and the page moves only if the other end is out of sight */
  document.getElementById('main').addEventListener('click', function (e) {
    var a = e.target.closest('.pin'); if (!a) return; e.preventDefault();
    var n = a.getAttribute('href').slice(2), to = document.querySelector(a.getAttribute('href')), pin = to.classList.contains('rb') ? to.querySelector('.pin') : to;
    [].forEach.call(document.querySelectorAll('.on'), function (x) { x.classList.remove('on'); });
    document.getElementById('r' + n).classList.add('on'); document.getElementById('s' + n).classList.add('on'); document.getElementById('b' + n).classList.add('on');
    var r = to.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 10) to.scrollIntoView({ block: 'center' });
    pin.focus({ preventScroll: true });
  });
})();
