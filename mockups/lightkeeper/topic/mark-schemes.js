/* "Which points does this answer score?" on mark-schemes.html. One made-up answer to the firework question; the student ticks the points it makes, then Done
   shows which points score and why. Nothing is saved. The rows grow to hold the reasons after Done; on a phone, where Done is under them, the score and Try again move above the first row and the page goes there. */
(function () {
  'use strict';
  // [the scheme's point, does the answer score it, why]
  var P = [
    ['(observed) frequency decreases', true, '“A lower frequency” means the same.'],
    ['speed of <strong>waves</strong> constant', false, 'The speed of what? It could mean the firework. Write “the speed of the <b>waves</b> stays constant”.'],
    ['wavefronts behind firework spread out/eq', true, '“Get more spread out” means the same.'],
    ['causing an increased wavelength (at the observer)', true, '“The wavelength is longer” means the same.'],
    ['reference to <span class="nw">f = speed ÷ wavelength</span>', false, 'The equation isn’t in the answer.']];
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
    list.classList.add('done'); list.parentNode.classList.add('scored'); if (list.getBoundingClientRect().top < 64 || innerWidth <= 640) go.parentNode.scrollIntoView(); go.textContent = 'Try again';
    score.innerHTML = '<b>This answer scores ' + right + ' out of 4.</b> You were right on ' + agree + ' of the ' + P.length + ' points.';
  }
  list.addEventListener('click', function (e) { var b = e.target.closest('.tick'); if (!b || b.disabled) return; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); go.disabled = !list.querySelector('[aria-pressed=true]'); });
  go.addEventListener('click', function () { if (list.classList.contains('done')) start(); else finish(); });
  start();
})();
