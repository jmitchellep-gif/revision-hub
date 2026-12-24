/* Equations never break across lines (John: "any equations always must be on one line"). Every space next to an operator,
   or one word from one, is kept: each such run of text is set in one span that doesn't wrap. A sentence end still lets a line
   break. Runs on the page as it changes. Shared by any page that loads it. */
(function () {
  var OPS = /^[=+−×÷→≈<>≤≥-]$/, SKIP = "script, style, svg, textarea, input, select, .eq, .eqg, .eqw, .eqloose, .nuc, code";
  function glueNode(t) {
    var s = t.data; if (!/\s/.test(s) || !/[=−+×÷→≈<>≤≥-]/.test(s)) return;
    // words, with whether a real (breakable) space follows each one; a no-break space already joins its neighbours
    var w = s.split(/(\s+)/), tok = [], sp = [];
    for (var i = 0; i < w.length; i++) { if (i % 2) sp.push(w[i]); else tok.push(w[i]); }
    var op = function (i) { return i >= 0 && i < tok.length && OPS.test(tok[i].replace(/[(),.]/g, "")); };
    var end = function (i) { return /[.:;!?]$/.test(tok[i]); };
    var real = function (g) { return /[^\u00A0]/.test(sp[g]); };
    var hard = function (g) { return /[\n\r]/.test(sp[g]); };   // a new line ends an equation
    var keep = function (i) { return tok[i] !== "" && tok[i + 1] !== "" && (op(i) || op(i + 1) || ((op(i - 1) || op(i + 2)) && !end(i))); };
    var join = function (g) { return !real(g) || (keep(g) && !hard(g)); };
    var any = false; for (var g = 0; g < sp.length; g++) if (real(g) && !hard(g) && keep(g)) { any = true; break; }
    if (!any) return;
    var f = document.createDocumentFragment(), buf = "", run = null;
    var flush = function () { if (buf) { (run || f).appendChild(document.createTextNode(buf)); buf = ""; } };
    for (var k = 0; k < tok.length; k++) {
      var kp = k < sp.length && join(k) && ((keep(k) && !hard(k)) || (run !== null));
      if (kp && !run) { flush(); run = document.createElement("span"); run.className = "eqg"; run.style.whiteSpace = "nowrap"; }
      buf += tok[k];
      if (run && !kp) { flush(); f.appendChild(run); run = null; }
      if (k < sp.length) buf += sp[k];
    }
    flush(); if (run) f.appendChild(run);
    // one wrapper, so a flex or grid parent still sees one piece of text, not one item per span
    var wrap = document.createElement("span"); wrap.className = "eqw"; wrap.style.minWidth = "0"; wrap.appendChild(f); wrap._orig = s;
    t.parentNode.replaceChild(wrap, t);
  }
  function glue(root) {
    var it = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null), list = [], n;
    while ((n = it.nextNode())) if (n.parentElement && !n.parentElement.closest(SKIP)) list.push(n);
    list.forEach(glueNode);
  }
  // An equation longer than the space it is in may still wrap, rather than push the page sideways. Such text needs shorter
  // wording or symbols: tools/check-page.js reports it.
  var again = false;
  function fit(n) {
    n = n || 0; again = false;
    var W = document.documentElement.clientWidth;
    document.querySelectorAll(".eqw").forEach(function (w) {
      var long = [].some.call(w.querySelectorAll(".eqg"), function (e) {
        var box = w.parentElement; while (box && getComputedStyle(box).display.indexOf("inline") === 0) box = box.parentElement;
        var r = e.getBoundingClientRect(), room = Math.min(box ? box.clientWidth : W, W - 24);
        return r.width > room + 1 || r.right > W;
      });
      if (!long) return;
      // a heading steps down towards the body size (never under 17px) before it lets an equation break
      var hd = w.closest("h1,h2,h3"), fs = hd ? parseFloat(getComputedStyle(hd).fontSize) : 0;
      if (hd && fs > 17) { hd.style.fontSize = Math.max(17, fs - 2) + "px"; again = true; return; }
      // back to the text as it was, in one span the joiner leaves alone
      var t = document.createElement("span"); t.className = "eqloose"; t.textContent = w._orig;
      w.parentNode.replaceChild(t, w);
    });
    if (again && n < 6) fit(n + 1);
  }
  window.LKGlue = glue;
  var busy = false;
  function soon() { if (!busy) { busy = true; requestAnimationFrame(function () { busy = false; glue(document.body); fit(); }); } }
  function start() { glue(document.body); fit(); addEventListener("resize", function () { fit(); }); new MutationObserver(function (ms) { if (ms.some(function (m) { return m.addedNodes.length && !(m.target.classList && m.target.classList.contains("eqg")); })) soon(); }).observe(document.body, { childList: true, subtree: true, characterData: true }); }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
