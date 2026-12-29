/* Star check marking engine. One rule set for every question; see data/questions/README.md.
   Works in the browser (window.LKMark) and in Node (require) so every item can be tested. */
(function (root) {
  "use strict";

  // ---------- templates ----------
  function fill(text, vars) {
    if (text == null) return text;
    return String(text).replace(/(\b[Aa] )?\{(\w+)\}/g, function (m, a, k) {
      if (!vars || !(k in vars)) return m;
      var v = String(vars[k]);
      return a ? (anSound(v) ? a.charAt(0) + 'n ' : a) + v : v;
    });
  }
  /** "a {x}" becomes "an" when the value filled in starts with a vowel sound: "an electric heater", "an 8 V supply", "an 11 Ω resistor". */
  function anSound(v) {
    var w = v.trim().toLowerCase();
    if (/^\d/.test(w)) { var d = w.match(/^[\d ,]*\d/)[0].replace(/[ ,]/g, ''); return w.charAt(0) === '8' || (/^1[18]/.test(w) && (d.length - 2) % 3 === 0); }
    if (/^(uni|use|usu|ura|eu|one\b|once)/.test(w)) return false;
    return /^([aeio]|u|hour|honest)/.test(w);
  }
  function variantOf(item, vi) {
    if (!item.variants || !item.variants.length) return {};
    return item.variants[((vi % item.variants.length) + item.variants.length) % item.variants.length];
  }

  // ---------- typed answers ----------
  var SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-" };
  function normText(s) {
    s = String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");   // Müller -> muller
    s = s.replace(/²/g, "2").replace(/³/g, "3");   // m² reads like m^2 and m2
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, function (d) { return "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(d[0]) >= 0 ? d.split("").map(function (c) { return "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c); }).join("") : d; });   // ¹⁴C reads like 14C
    s = s.replace(/(beta|β)\s*\+/g, "$1 plus").replace(/(beta|β)\s*[-−–]/g, "$1");   // beta+ is a positron, never plain beta; beta− is plain beta
    s = s.replace(/[‐-―\-_/]/g, " ");          // hyphens and slashes count as spaces
    s = s.replace(/(\d)\.(?=\d)/g, "$1\u2024");   // keep a decimal point (1.0 kg must never read as 10 kg)
    s = s.replace(/[^a-z0-9\u03b1-\u03c9\u2024 ]/g, "");         // drop punctuation (keep Greek letters: α, β, γ)
    s = s.replace(/\s+/g, " ").trim();
    s = s.replace(/^(the|a|an) /, "");
    return s;
  }
  // Letter slips: insert, delete, change, or swap two neighbouring letters (each counts as 1).
  function lev(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) { d[i] = [i]; }
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      var c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[m][n];
  }
  function slipsAllowed(word) { return word.length >= 8 ? 2 : word.length >= 4 ? 1 : 0; }
  // Same words in the same order, each within its letter-slip allowance. Numbers must match exactly.
  function phraseMatch(given, target) {
    var g = given.split(" "), t = target.split(" ");
    if (g.length !== t.length) return false;
    for (var i = 0; i < t.length; i++) {
      if (/\d/.test(t[i]) || /\d/.test(g[i])) { if (g[i] !== t[i]) return false; continue; }
      if (g[i] !== t[i] && g[i] + "s" !== t[i] && t[i] + "s" !== g[i] && NOT_A_SLIP.indexOf(g[i]) >= 0) return false;   // "decreased" is never a slip for "increased", even inside a longer answer
      if (lev(g[i], t[i]) > slipsAllowed(t[i])) return false;
    }
    return true;
  }
  // Filler a student may put round an answer: "it is up thrust", "I think it triples", "because it slows down".
  // An answer with only filler added counts as the same answer, for listed right and wrong answers alike
  // (fresh blind check, 29 Dec: "it is up thrust" scored where "up thrust" was refused).
  var FILLER_START = /^(?:(?:i think|i believe|i would say|the answer is|answer|because|its|it is|it|they are|this is|that is|so|the|a|an) )+/, FILLER_END = /(?: (?:i think|probably))+$/;
  function core(a) { return a.replace(FILLER_START, "").replace(FILLER_END, ""); }
  function matchesList(answer, list) {
    var a = normText(answer), a2 = a.replace(/ /g, ""), c = core(a), c2 = c.replace(/ /g, "");
    if (!a) return null;
    for (var i = 0; i < (list || []).length; i++) {
      var t = normText(list[i]), t2 = t.replace(/ /g, "");
      if (a === t || a2 === t2) return { exact: true, to: list[i] };
    }
    for (i = 0; i < (list || []).length; i++) {
      t = core(normText(list[i])); t2 = t.replace(/ /g, "");
      if (c && (c === t || c2 === t2)) return { exact: true, to: list[i] };
    }
    for (i = 0; i < (list || []).length; i++) {
      if (phraseMatch(a, normText(list[i]))) return { exact: false, to: list[i] };
    }
    return null;
  }
  // ---------- sound-alike spellings ----------
  // A rough "sounds like" key for English spellings: nootron ~ neutron, bekerel ~ becquerel.
  function soundKey(word) {
    var w = String(word).toLowerCase().replace(/[^a-z]/g, "");
    if (!w) return "";
    w = w.replace(/ph/g, "f").replace(/gh/g, "g").replace(/ck|cq|qu|q/g, "k").replace(/c(?=[eiy])/g, "s").replace(/c/g, "k")
         .replace(/x/g, "ks").replace(/z/g, "s").replace(/w(?=[aeiou])/g, "").replace(/([bcdfgjklmnprstvz])h/g, "$1")
         .replace(/y/g, "i");
    w = w.replace(/([a-z])\1+/g, "$1");                 // double letters
    w = w.charAt(0) + w.slice(1).replace(/[aeiou]+/g, "a"); // every vowel sound alike after the first letter
    w = w.replace(/^[aeiou]+/, "a");
    return w.replace(/a$/, "");                          // a trailing vowel ("neutrone")
  }
  function phraseKey(s) { return normText(s).split(" ").map(soundKey).join(" "); }
  // Physics words a sound-alike must never be steered towards (the item's own reject list is added to these).
  var CONFUSABLE = ["fission", "fusion", "ion", "ions", "iron", "isotope", "isomer", "neutron", "neutral", "proton", "photon", "electron",
    "nucleus", "nuclei", "nucleon", "atom", "alpha", "beta", "gamma", "activity", "half life", "count rate", "mass", "mass number",
    "atomic number", "proton number", "nucleon number", "becquerel", "gray", "sievert", "hertz", "decay", "radiation", "ionising",
    "irradiation", "contamination", "moderator", "control rod", "shielding", "shell", "shells", "orbit", "orbits", "energy level",
    "energy levels", "background", "geiger", "film", "atomic mass", "nucleus", "element", "elements", "electrons", "neutrons", "protons"];
  // Real words that are one letter from an answer but never a slip for it (off-course words, so not used to block "Did you mean?").
  var NOT_A_SLIP = CONFUSABLE.concat(["inactivity", "decayed", "acidity", "captivity", "stable", "actively", "reactivity", "light", "night", "fight", "sight", "tight", "might", "bright", "ball", "hall", "walk", "well", "wail", "neutrino", "neutrinos", "moment", "moments", "momentum", "internal", "external", "isotone", "isotones", "positron", "positrons", "photons", "nucleons", "modulator", "modulators",
    "increase", "increases", "increased", "decrease", "decreases", "decreased",
    "bolt", "bolts", "race", "rat", "rats", "rage", "snaps", "late", "rare", "alternative", "iron", "irons", "elastic", "increasing", "decreasing", "accelerating", "decelerating", "stretched", "unstretched", "loaded", "unloaded", "balanced", "unbalanced", "thrust", "upthrust", "acceleration", "round", "around", "height", "deceleration", "reflection", "reflections", "refraction", "refractions", "reflected", "refracted", "reflect", "refract", "violent", "conduction", "convection", "conductor", "conductors", "convector", "conducted", "convected", "emitter", "emitters", "absorber", "absorbers", "plastic", "water"]);
  function soundSuggest(item, answer) {
    if (item.soundalike === false) return null;
    var k = phraseKey(answer);
    if (!k.replace(/ /g, "")) return null;
    var acc = (item.accept || []).filter(function (a) { return phraseKey(a) === k; });
    if (!acc.length) return null;
    var accN = (item.accept || []).map(normText);
    var others = (item.reject || []).concat(CONFUSABLE).filter(function (w) { return accN.indexOf(normText(w)) < 0; });
    if (others.some(function (w) { return phraseKey(w) === k; })) return null;
    return acc[0];
  }
  function wordIn(w, toks) {
    return toks.some(function (t) {
      if (t === w || t === w + "s" || t + "s" === w) return true;
      if (/\d/.test(w) || /\d/.test(t) || NOT_A_SLIP.indexOf(t) >= 0) return false;
      return lev(t, w) <= slipsAllowed(w);
    });
  }
  function keyWords(item, a) {
    var toks = a.split(" ");
    if ((item.reject_words || []).some(function (w) { return toks.indexOf(normText(w)) >= 0; })) return false;
    return item.accept_if.some(function (set) { return set.every(function (w) { return wordIn(normText(w), toks); }); });
  }
  function markTyped(item, answer) {
    var a = normText(answer);
    if (!a) return { ok: false, blank: true };
    // exact reject first, then exact accept, then slips (a reject beats a slip match)
    var rej = matchesList(answer, item.reject), acc = matchesList(answer, item.accept);
    var rw = function (r) { return (item.reject_why || {})[r.to]; };
    if (rej && rej.exact) return { ok: false, rejected: rej.to, why: rw(rej) };
    if (acc && acc.exact) return { ok: true, matched: acc.to };
    // both only slips: the closer one wins ("modarator" is 1 from moderator, 2 from modulator); a tie goes to the reject
    if (rej && acc && lev(a, normText(acc.to)) < lev(a, normText(rej.to))) rej = null;
    if (rej) return { ok: false, rejected: rej.to, why: rw(rej) };
    if (acc && NOT_A_SLIP.indexOf(a) >= 0) return { ok: false };   // a real physics word (e.g. "radiation") is never a slip for another ("irradiation")
    if (acc) return { ok: true, matched: acc.to, slip: true };
    // Key-word marking (accept_if): right if every word of any one set appears (slips allowed), and no word of
    // reject_words does ("not the same" is wrong). Catches the many ways students phrase a right answer.
    if (item.accept_if && keyWords(item, a)) return { ok: true, matched: "key words" };
    var sug = soundSuggest(item, answer);
    if (sug) return { ok: false, suggest: sug };
    return { ok: false };
  }

  // ---------- numbers ----------
  function parseNumber(s) {
    if (s == null) return NaN;
    s = String(s).trim();
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, function (m) { return "^" + m.split("").map(function (c) { return SUP[c]; }).join(""); });
    s = s.replace(/\s+/g, "").replace(/,(?=\d{3}(\D|$))/g, "").replace(/[−–—]/g, "-");
    s = s.replace(/[x×*]10\^?\(?(-?\d+)\)?/i, "e$1");      // 1.6 × 10^3, 1.6x10³
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return NaN;
    return parseFloat(s);
  }
  function sigFigs(s) {
    s = String(s).trim().replace(/^[-+]/, "").replace(/[x×*]10.*$/i, "").replace(/e.*$/i, "");
    var digits = s.replace(".", "").replace(/^0+/, "");
    if (s.indexOf(".") < 0) digits = digits.replace(/0+$/, "") || "0";
    return digits.length;
  }
  // Counts (particles, half-lives, turns, passengers...) are whole numbers: only the exact answer is right, so 234 never passes for 235.
  var COUNT_UNIT = /^(|(more )?(alpha|beta) particles|(more )?(electrons|protons|neutrons|nucleons)|fissions|half-lives|turbines|passengers|turns|times|waves|(small )?squares|cells|lamps|resistors)$/;
  function isCount(item, v) {
    if (item.exact) return true;
    if (item.tol || !Number.isInteger(v.answer)) return false;
    var u = item.unit || {};
    if (u.ask) return false;
    return COUNT_UNIT.test(String(fill(u.show || "", v)).trim().toLowerCase());
  }
  function tolerance(item, v) {
    if (isCount(item, v)) return 0;
    var t = item.tol || {};
    if (t.abs_from_tmax) return Number(fill("{tmax}", v)) / t.abs_from_tmax;
    if (t.abs != null) return t.abs;
    return Math.abs(v.answer) * (t.rel != null ? t.rel : 0.005);
  }
  function unitList(item, v) {
    var u = item.unit || {};
    if (!u.ask) return null;
    if (u.accept) return u.accept;
    if (u.accept_from && u.accept_map) return u.accept_map[v[u.accept_from]] || [];
    return [];
  }
  // Units: capitals only matter where they change the meaning: m/M (milli/mega) and p/P (pico/peta)
  // must match exactly, so mW is never MW; otherwise "hz", "j" or "Kg" still count.
  function unitSame(a, u) {
    if (a === u) return true;
    if (a.toLowerCase() !== u.toLowerCase()) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== u[i] && "mMpP".indexOf(a[i]) >= 0) return false;
    // "ns" and "nm" are nanoseconds and nanometres, so N s and N m need the capital N
    if (/^[nN][ ·⋅.*]?[sm]$/.test(a) && a[0] !== u[0]) return false;
    return true;
  }
  function markNumeric(item, vi, resp) {
    var v = variantOf(item, vi);
    resp = resp || {};
    var raw = resp.value, shown = item.unit && !item.unit.ask && item.unit.show ? String(fill(item.unit.show, v)).trim() : "";
    if (shown && raw != null) {   // "15%" or "43 s" typed into a box that already shows the unit
      var t = String(raw).trim();
      if (t.toLowerCase().slice(-shown.length) === shown.toLowerCase() && !isNaN(parseNumber(t.slice(0, -shown.length)))) raw = t.slice(0, -shown.length);
    }
    var x = parseNumber(raw);
    var res = { ok: false, answer: v.answer, numberOk: false, unitOk: true, sfOk: true };
    if (isNaN(x)) { res.blank = !String(resp.value || "").trim(); res.unreadable = !res.blank; return res; }
    res.numberOk = Math.abs(x - v.answer) <= tolerance(item, v) + Math.abs(v.answer) * 1e-9 + 1e-300;
    if (!res.numberOk && item.either_sign) res.numberOk = Math.abs(-x - v.answer) <= tolerance(item, v) + Math.abs(v.answer) * 1e-9 + 1e-300;   // "deceleration" given as -8 or 8
    if (item.sf) res.sfOk = sigFigs(raw) === item.sf;
    var ul = unitList(item, v);
    if (ul) {
      var u = String(resp.unit || "").trim().replace(/\.$/, "");
      res.unitOk = ul.some(function (a) { return unitSame(a, u); });
    }
    res.ok = res.numberOk && res.unitOk && res.sfOk;
    if (!res.numberOk && !isCount(item, v)) { res.tenPower = powerOfTen(x, v.answer, tolerance(item, v)); if (res.tenPower) res.tenWhy = tenMsg(res.tenPower, item.unit && item.unit.show != null ? String(fill(item.unit.show, v)) : (unitList(item, v) || [])[0]); }
    return res;
  }
  /** A typed number that is right apart from a power of ten (a missed ms to s, kJ to J...): the power, such as 3 or -3, else 0.
      Feedback only: it never changes the mark (24 Dec, John: say when an answer is out by a factor of ten). */
  function powerOfTen(x, want, tol) {
    if (!isFinite(x) || !x || !want) return 0;
    var k = Math.round(Math.log10(Math.abs(x / want)));
    if (!k || Math.abs(k) > 12) return 0;
    var back = x / Math.pow(10, k), t = tol != null ? tol : Math.abs(want) * 0.005;
    return Math.abs(back - want) <= t + Math.abs(want) * 1e-9 ? k : 0;
  }
  /** unit, if given, is the answer's unit: the prefix advice only fits a unit that can take a prefix (not °C, % or counts per minute) */
  function tenMsg(k, unit) {
    var pre = !(k % 3) && (unit == null || /^\s*(?:[kMGTmµμunpc]?)(?:m|g|J|W|V|A|Ω|s|Hz|N|Pa|C|eV|Wh|t|l|L)(?![a-zA-Z])/.test(String(unit)));
    var n = Math.pow(10, Math.abs(k)), times = n >= 1e6 ? "10" + String(Math.abs(k)).replace(/./g, function (d) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]; }) : n.toLocaleString("en-GB").replace(/,/g, " ");
    return "Your digits are right, but your answer is " + times + " times too " + (k > 0 ? "big" : "small") + (pre ? ". Check the units: a prefix such as milli or kilo may need converting." : ". Check where the decimal point goes, and any powers of ten.");
  }

  // ---------- choices ----------
  function markMcq(item, resp) { var o = item.options[resp]; return { ok: !!(o && o.ok), why: o && o.why }; }
  function markMulti(item, resp) {
    resp = resp || [];
    var want = item.options.map(function (o, i) { return o.ok ? i : -1; }).filter(function (i) { return i >= 0; });
    var ok = resp.length === want.length && want.every(function (i) { return resp.indexOf(i) >= 0; });
    return { ok: ok, why: resp.map(function (i) { return item.options[i] && item.options[i].why; }).filter(Boolean) };
  }
  function markTwoTier(item, resp) {
    resp = resp || [];
    var a = item.tier1.options[resp[0]], b = item.tier2.options[resp[1]];
    return { ok: !!(a && a.ok && b && b.ok), tier1: !!(a && a.ok), tier2: !!(b && b.ok), why: [a && a.why, b && b.why].filter(Boolean) };
  }
  // Two columns (e.g. what it contains | its charge): one pick per column, all must be right.
  function markColumns(item, resp) {
    resp = resp || [];
    var parts = item.columns.map(function (c, k) { var o = c.options[resp[k]]; return { ok: !!(o && o.ok), why: o && !o.ok ? o.why : null }; });
    return { ok: parts.every(function (p) { return p.ok; }), parts: parts, why: parts.map(function (p) { return p.why; }).filter(Boolean) };
  }
  // Complete a nuclide symbol: top (mass number) and bottom (atomic number) typed as whole numbers.
  function markNuclide(item, vi, resp) {
    var v = variantOf(item, vi), want = v.answer; resp = resp || {};
    var A = String(resp.A == null ? "" : resp.A).trim(), Z = String(resp.Z == null ? "" : resp.Z).trim();
    var num = function (t) { t = t.replace(/[−–—]/g, "-").replace(/\s+/g, ""); return /^[-+]?\d+$/.test(t) ? +t : NaN; };
    var a = num(A), z = num(Z);
    var res = { ok: a === want.A && z === want.Z, answer: want, why: [] };
    if (!res.ok && v.common) v.common.forEach(function (c) { if (c.A === a && c.Z === z) res.why.push(c.why); });
    if (!res.ok && item.errors) {
      if (a === want.Z && z === want.A) res.why.push(item.errors.swap);
      else {
        if (a === v.N) res.why.push(item.errors["A=N"]);
        if (z === v.N) res.why.push(item.errors["Z=N"]);
      }
    }
    return res;
  }
  // Put in order: resp lists statement indices in the order placed. item.statements are stored in the right order;
  // item.accept may list other orders physics also allows (each an array of indices). Right only if every place is right.
  function markOrder(item, resp) {
    var n = item.statements.length, ways = item.accept && item.accept.length ? item.accept : [item.statements.map(function (_, i) { return i; })];
    resp = resp || [];
    var best = ways[0], bestHits = -1;
    ways.forEach(function (w) { var h = w.filter(function (x, i) { return resp[i] === x; }).length; if (h > bestHits) { bestHits = h; best = w; } });
    var places = best.map(function (x, i) { return resp[i] === x; });
    return { ok: resp.length === n && bestHits === n, places: places, order: best, why: [] };
  }
  function markSpot(item, resp) {
    resp = resp || {};
    var lineOk = resp.line === item.wrong;
    var f = item.fix.options[resp.fix];
    return { ok: lineOk && !!(f && f.ok), lineOk: lineOk, fixOk: !!(f && f.ok), why: f && f.why };
  }

  /**
   * The answer as saved with a result (docs/hub.md, "Answers"): the option chosen or the number typed, never words.
   * Options, statements and lines are numbered from 0 in the data file's order, never the shuffled order on screen,
   * so a number always means the same option. Returns null for nothing to save: skipped, typed words, "I don't know".
   */
  function savedAnswer(item, resp) {
    if (!item || resp == null || resp === "") return null;
    var n = function (x) { return x == null || x === "" || isNaN(+x) ? null : String(+x); };
    var list = function (a, gap) { if (!Array.isArray(a) || !a.length) return null; var o = a.map(function (x) { return n(x) == null ? gap : n(x); }); return o.every(function (x) { return x === gap; }) ? null : o.join(","); };
    var out = null;
    switch (item.type) {
      case "mcq": out = n(resp); break;
      case "multi": out = Array.isArray(resp) && resp.length ? resp.filter(function (x) { return n(x) != null; }).map(Number).sort(function (a, b) { return a - b; }).join(",") || null : null; break;
      case "twotier": case "columns": out = list(resp, "-"); break;
      case "order": out = list(resp, "-"); break;
      case "spot":
        if (typeof resp !== "object" || n(resp.line) == null) return null;           // "I don't know" at the line: nothing
        out = "L" + n(resp.line) + (n(resp.fix) != null ? " F" + n(resp.fix) : ""); break;   // the diagnostic asks for the line only
      case "numeric":
        var v = String(resp.value == null ? "" : resp.value).trim(), u = String(resp.unit == null ? "" : resp.unit).trim();
        out = v ? v + (u ? " " + u : "") : null; break;
      case "nuclide":
        var A = String(resp.A == null ? "" : resp.A).trim(), Z = String(resp.Z == null ? "" : resp.Z).trim();
        out = A || Z ? A + "/" + Z : null; break;
      default: return null;                                                           // typed words are never saved
    }
    // the same test the Sheet's script uses: a digit, 24 characters or fewer, at most 5 letters
    if (!out || !/\d/.test(out) || out.length > 24 || (out.match(/\p{L}/gu) || []).length > 5) return null;
    return out;
  }
  function markItem(item, vi, resp) {
    switch (item.type) {
      case "mcq": return markMcq(item, resp);
      case "multi": return markMulti(item, resp);
      case "twotier": return markTwoTier(item, resp);
      case "typed": return markTyped(item, resp);
      case "numeric": return markNumeric(item, vi, resp);
      case "spot": return markSpot(item, resp);
      case "columns": return markColumns(item, resp);
      case "nuclide": return markNuclide(item, vi, resp);
      case "order": return markOrder(item, resp);
    }
    throw new Error("Unknown item type " + item.type);
  }

  // ---------- missed questions come back; the improving page ----------
  // What a question mainly asks for, so a sister question asks for the same kind of thing.
  function kindOf(it) {
    if (it.graph) return "graph";
    if (it.type === "numeric" || it.type === "nuclide" || (it.type === "spot" && /\d/.test((it.lines || []).join(" ")))) return "calculation";
    if (it.type === "typed") return "definition";
    return "explain";
  }
  // Days before a missed question comes back (coordinator, 22 Dec: 2 days, easy to change).
  var MISS_WAIT_DAYS = 2;
  function famOf(id) { return String(id).replace(/#.*$/, "").replace(/[abc]$/, ""); }
  // Every question a student has been asked, from saved result rows (row.asked = [["S56-21#2", 0], ...], row.t = ms).
  // Returns {id: {t, ok, v}} with the latest answer to each question (v = version shown, or null).
  function history(rows) {
    var h = {};
    (rows || []).forEach(function (r) {
      (r.asked || []).forEach(function (a) {
        var id = String(a[0]).replace(/#.*$/, ""), v = /#(\d+)$/.test(a[0]) ? +RegExp.$1 : null;
        if (!h[id] || (r.t || 0) >= h[id].t) h[id] = { t: r.t || 0, ok: !!a[1], v: v };
      });
    });
    return h;
  }
  // Questions on this star last answered wrong at least waitDays ago (John, 22 Dec: they come back with changed numbers).
  // A question's star is in its id, unless that star has since joined another (LK_JOINED in stars.js).
  function starOf(id) { var s = id.slice(0, id.indexOf("-")); return ((typeof LK_JOINED !== "undefined" && LK_JOINED) || {})[s] || s; }
  function missedDue(rows, star, now, waitDays) {
    var h = history(rows), out = [];
    if (waitDays == null) waitDays = MISS_WAIT_DAYS;
    Object.keys(h).forEach(function (id) {
      var e = h[id];
      if (starOf(id) === star && !e.ok && now - e.t >= waitDays * 864e5) out.push({ id: id, v: e.v, t: e.t });
    });
    return out.sort(function (a, b) { return a.t - b.t; });
  }
  // The question again with changed numbers if it has other versions; otherwise a sister on the same spec point,
  // of the same kind, that the student hasn't seen and that doesn't give its answer away (not_with).
  function comeback(pool, miss, seen, rnd) {
    rnd = rnd || Math.random; seen = seen || {};
    var it = pool.filter(function (x) { return x.id === miss.id; })[0];
    if (!it) return null;
    var n = it.variants ? it.variants.length : 0;
    if (n > 1) {
      var vs = []; for (var i = 0; i < n; i++) if (i !== miss.v) vs.push(i);
      return { item: it, variant: vs[Math.floor(rnd() * vs.length)], same: true };
    }
    var k = kindOf(it), fam = famOf(it.id);
    var ok = function (x) {
      return x.star === it.star && x.spec === it.spec && x.use.indexOf("check") >= 0 && !seen[x.id] && famOf(x.id) !== fam &&
        (x.not_with || []).indexOf(fam) < 0 && (it.not_with || []).indexOf(famOf(x.id)) < 0;
    };
    var sis = pool.filter(function (x) { return ok(x) && kindOf(x) === k; });
    if (!sis.length) sis = pool.filter(ok);
    if (!sis.length) return null;
    return { item: sis[Math.floor(rnd() * sis.length)], variant: Math.floor(rnd() * 1000), same: false };
  }
  // Everything a check needs to bring missed questions back: {back: [...], seen: {id: true}}.
  function comebacks(pool, rows, star, now, waitDays, rnd) {
    var h = history(rows), seen = {}; Object.keys(h).forEach(function (id) { seen[id] = true; });
    var back = missedDue(rows, star, now, waitDays).map(function (m) { return comeback(pool, m, seen, rnd); }).filter(Boolean);
    return { back: back, seen: seen };
  }
  // The improving page for one weak spec point: up to three practice questions of different kinds and families the
  // student hasn't seen, then any missed question on that point back with changed numbers (or a sister).
  function improveSet(pool, star, spec, seen, missed, rnd) {
    rnd = rnd || Math.random; seen = seen || {};
    var back = (missed || []).filter(function (m) { var it = pool.filter(function (x) { return x.id === m.id; })[0]; return it && it.spec === spec; })
      .map(function (m) { return comeback(pool, m, seen, rnd); }).filter(Boolean).slice(0, 1);
    var avoid = {}; back.forEach(function (b) { avoid[famOf(b.item.id)] = true; });
    var cand = shuffle(pool.filter(function (x) { return x.star === star && x.spec === spec && x.use.indexOf("check") >= 0 && !seen[x.id]; }), rnd);
    if (cand.length < 3) cand = cand.concat(shuffle(pool.filter(function (x) { return x.star === star && x.spec === spec && x.use.indexOf("check") >= 0 && seen[x.id]; }), rnd));
    var practice = [], kinds = {};
    var clash = function (c) { return practice.concat(back).some(function (o) { return (c.not_with || []).indexOf(famOf(o.item.id)) >= 0 || (o.item.not_with || []).indexOf(famOf(c.id)) >= 0; }); };
    [true, false].forEach(function (newKind) {
      cand.forEach(function (c) {
        if (practice.length >= 3 || avoid[famOf(c.id)] || clash(c) || (newKind && kinds[kindOf(c)])) return;
        avoid[famOf(c.id)] = true; kinds[kindOf(c)] = true; practice.push({ item: c, variant: Math.floor(rnd() * 1000) });
      });
    });
    return { practice: practice, back: back };
  }

  // ---------- building a Star check ----------
  // One question per spec point, 4 to 6 in all. Skips items seen in the last 14 days where it can.
  function buildCheck(pool, star, specs, opts) {
    // A random draw can strand itself on not_with clashes; try again rather than give a short check.
    opts = opts || {};
    // With a mix, a few full draws are tried and the one closest to the mix is kept.
    var best = [], want = opts.length || 10, bestOff = 1e9, full = 0;
    var off = function (c) {
      if (!opts.mix) return 0;
      var g = [0, 0, 0]; c.forEach(function (q) { g[Math.min(3, Math.max(1, q.item.level || 2)) - 1]++; });
      return Math.abs(g[0] - opts.mix[0]) + Math.abs(g[1] - opts.mix[1]) + Math.abs(g[2] - opts.mix[2]);
    };
    for (var t = 0; t < 40 && (best.length < want || (opts.mix && bestOff > 0 && full < 8)); t++) {
      var c = buildOnce(pool, star, specs, opts), o = off(c);
      if (c.length >= want) full++;
      if (c.length > best.length || (c.length === best.length && o < bestOff)) { best = c; bestOff = o; }
    }
    return best;
  }
  function buildOnce(pool, star, specs, opts) {
    var seen = opts.seen || {}, rnd = opts.random || Math.random;
    // First check on a star: 10 questions (John, 16 Dec). Review checks are shorter (opts.length).
    var len = opts.length || 10;
    var bySpec = {};
    specs.forEach(function (s) {
      var fresh = pool.filter(function (it) { return it.star === star && it.spec === s && it.use.indexOf("check") >= 0 && !seen[it.id]; });
      if (!fresh.length) fresh = pool.filter(function (it) { return it.star === star && it.spec === s; });
      bySpec[s] = shuffle(fresh.slice(), rnd);
    });
    // Never two versions of the same question (S51-03a and S51-03c) in one check.
    // opts.level (1-3) prefers that difficulty first, then the nearest.
    var out = [], used = {}, k = 0, guard = 0;
    var fam = function (it) { return it.id.replace(/[abc]$/, ""); };
    // Items whose text shows another's answer list each other in not_with (question families, e.g. "S53-14"): never in one check.
    var clash = function (c) { return out.some(function (o) {
      return (c.not_with || []).indexOf(fam(o.item)) >= 0 || (o.item.not_with || []).indexOf(fam(c)) >= 0; }); };
    if (opts.level) specs.forEach(function (s) { bySpec[s].sort(function (a, b) { return Math.abs(a.level - opts.level) - Math.abs(b.level - opts.level); }); });
    // Missed questions that are due come back first (opts.back, from comeback()), at most 2 in 5 places.
    (opts.back || []).slice(0, Math.max(1, Math.floor(len * 0.4))).forEach(function (b) {
      if (b && b.item.star === star && !used[fam(b.item)] && !clash(b.item)) { used[fam(b.item)] = true; out.push({ item: b.item, variant: b.variant, back: true }); }
    });
    // opts.mix = [recall, apply, stretch]: how many of each level (1, 2, 3), from CosmosStars.mixOf. Spec point cover and give-away pairs come
    // first; within a spec point the pick is a level that still has places, else the nearest level that does. Returning questions count to their own level.
    var left = opts.mix ? opts.mix.slice() : null;
    var lv = function (it) { return Math.min(3, Math.max(1, it.level || 2)) - 1; };
    var need = function (it) {
      if (!left) return 0;
      var l = lv(it), d = 9;
      if (left[l] > 0) return 0;
      for (var j = 0; j < 3; j++) if (left[j] > 0) d = Math.min(d, Math.abs(j - l));
      return d === 9 ? 0 : d;
    };
    if (left) out.forEach(function (o) { left[lv(o.item)]--; });
    // Best usable question in one spec point's list: the lowest need, first in the shuffled list on a tie.
    var bestIn = function (list) {
      var best = null;
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        if (used[fam(c)] || clash(c)) continue;
        // A level that still has the most places left goes first, so plentiful levels don't crowd out scarce ones.
        var n = need(c) * 100 - (left ? left[lv(c)] : 0); if (!best || n < best.n) best = { c: c, i: i, n: n };
      }
      return best;
    };
    var take = function (list, b) { list.splice(b.i, 1); used[fam(b.c)] = true; if (left) left[lv(b.c)]--; out.push({ item: b.c, variant: Math.floor(rnd() * 1000) }); };
    // Without a mix: spec points in turn. With one: every spec point once, then the place goes to whichever spec point has the best-fitting
    // question, taking spec points in turn on a tie so the check stays spread.
    while (out.length < len && guard++ < 200) {
      var b = null, from = null, bj = 0;
      if (!left || k < specs.length) { from = bySpec[specs[k % specs.length]]; b = bestIn(from); k++; }
      else {
        for (var j = 0; j < specs.length; j++) {
          var l2 = bySpec[specs[(k + j) % specs.length]], c2 = bestIn(l2);
          if (c2 && (!b || c2.n < b.n)) { b = c2; from = l2; bj = j; }
        }
        if (!b) break;
        k += bj + 1;
      }
      if (b) take(from, b);
    }
    return shuffle(out, rnd);
  }
  function shuffle(a, rnd) {
    rnd = rnd || Math.random;
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  // Stop early after 2 wrong of the first 2.
  /** Stop a check only once a pass is impossible (John): even all the questions left right can't reach pct% of n. */
  function shouldStop(results, n, pct) {
    if (!n || pct == null || results.length >= n) return false;
    var right = results.filter(Boolean).length;
    return 100 * (right + n - results.length) < pct * n;
  }

  var api = { savedAnswer: savedAnswer, soundKey: soundKey, phraseKey: phraseKey, soundSuggest: soundSuggest, CONFUSABLE: CONFUSABLE, NOT_A_SLIP: NOT_A_SLIP, fill: fill, variantOf: variantOf, normText: normText, lev: lev, markTyped: markTyped,
              parseNumber: parseNumber, sigFigs: sigFigs, markNumeric: markNumeric, markItem: markItem, markOrder: markOrder, MISS_WAIT_DAYS: MISS_WAIT_DAYS, kindOf: kindOf, history: history, missedDue: missedDue, comeback: comeback, comebacks: comebacks, improveSet: improveSet,
              buildCheck: buildCheck, shuffle: shuffle, shouldStop: shouldStop, powerOfTen: powerOfTen, tenMsg: tenMsg };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.LKMark = api;
})(this);
