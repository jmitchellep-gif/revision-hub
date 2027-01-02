/* Shared star-page views for every topic: Learn cards, exam questions with guided marking, and the timed topic review.
   One file for all topics. Loaded after the topic page's own script (uses esc, ic, S, DEMO, renderNav from it), plus:
   <topic>-stars.js (COSMOS_TOPIC), <topic>-learn.js (COSMOS_LEARN), <topic>-exam.js (COSMOS_EXAM, released papers only,
   from tools/topic/gen_exam.py), ../questions/mark.js (LKMark) and ../questions/<topic>-data.js (Star check items).
   Results are kept in this browser only (localStorage, one key per topic: "lk-rad-results" for Radioactivity);
   demo data only, never real students. */
(function(){
"use strict";
var LEARN = window.COSMOS_LEARN || {}, EXAM = window.COSMOS_EXAM || [], M = window.LKMark;
var PG = window.COSMOS_PAGE || {}, TOPIC = PG.name || (window.COSMOS_TOPIC || {}).topic || "Radioactivity", SLUG = PG.slug || TOPIC.toLowerCase().replace(/[^a-z]+/g, "-");
var Q = (window.LK_QUESTIONS || {})[SLUG] || {items: []};
var RKEY = SLUG === "radioactivity" ? "lk-rad-results" : "lk-" + SLUG + "-results";
var $ = function(s){ return document.querySelector(s); };
var STAR = {}; S.forEach(function(s){ STAR[s.id] = s; });

/* ---------- shared bits ---------- */
// [[A|Z|X]] -> stacked nuclide; a chain of symbols with + or → never breaks across lines (John, 16 Dec)
// The exam bank stores maths as LaTeX ($...$). Turn the bits it uses into plain text: nuclides become [[A|Z|X]]
// (drawn stacked below), powers become superscripts, symbols become their characters.
var SUP0 = "\u0001", SUP1 = "\u0002", SUB0 = "\u0003", SUB1 = "\u0004";
function delatex(t, fr){
  t = String(t == null ? "" : t);
  t = t.replace(/\\ce\{((?:[^{}]|\{[^{}]*\})*)\}/g, "$1").replace(/\$/g, "").replace(/->/g, "→");
  var SYM = {times: "×", rightarrow: "→", longrightarrow: "→", Omega: "Ω", alpha: "α", beta: "β", gamma: "γ", ldots: "…", cdot: "·", approx: "≈",
    degree: "°", circ: "°", mu: "μ", lambda: "λ", Delta: "Δ", pm: "±", quad: " ", qquad: "  ", square: "□", checkmark: "✓", pi: "π", div: "÷",
    sin: "sin ", cos: "cos ", rho: "ρ", theta: "θ"};
  t = t.replace(/\^\{?\\circ\}?/g, "°").replace(/\^°/g, "°");
  t = t.replace(/\\boxed\{\\phantom\{[^}]*\}\}/g, "□").replace(/\\(?:mathrm|text)\{([^}]*)\}/g, "$1").replace(/\\(?:mathrm|text)(?=[A-Z])/g, "");
  // a fraction on the page is set as Pearson prints it, one over the other (fr); elsewhere written on one line
  t = t.replace(/\\d?frac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/g, function(_, a, b){ if (fr) return "\u0005" + a + "\u0006" + b + "\u0007"; return (/\s/.test(a) ? "(" + a + ")" : a) + " / " + (/\s/.test(b) ? "(" + b + ")" : b); });
  t = t.replace(/\\sqrt\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g, function(_, a){ return /^[\w.]+$/.test(a) ? "√" + a : "√(" + a + ")"; }).replace(/\\sqrt\s*([\w.]+)/g, "√$1");
  t = t.replace(/\\([A-Za-z]+)/g, function(m, w){ return SYM[w] || m; });
  t = t.replace(/\\[,;: ]/g, " ").replace(/\{\}/g, "");
  // nuclide: ^{A}_{Z}X, also ^{A}_Z X, blanks to fill (……, □) and a symbol written just after
  t = t.replace(/\^\{([^{}]+)\}_(?:\{\s*([^{}]+?)\s*\}|(-?\d+))\s*([A-Z][a-z]?|[αβγnepX](?![a-z]))?/g, function(_, a, z1, z2, x){ return "[[" + a.trim() + "|" + (z1 || z2) + "|" + (x || "?") + "]]"; });
  t = t.replace(/\^([^\s{}]+?)_([^\s{}]+?)(?=[A-Za-zαβγ])([A-Z][a-z]?|[αβγnepX])/g, function(_, a, z, x){ return "[[" + a + "|" + z + "|" + x + "]]"; });
  t = t.replace(/\^([…□]+)/g, "$1");
  t = t.replace(/\^\{\s*([-+])\s*\}/g, function(_, a){ return SUP0 + (a === "-" ? "−" : "+") + SUP1; });
  t = t.replace(/\^\{(-?[\d.]+)\}|\^(-?\d+|[a-z]\b)/g, function(_, a, b){ return SUP0 + (a || b).replace("-", "−") + SUP1; });
  // subscripts after a symbol (V_p, N_s, v_{max}); blanks to fill (____) are left alone
  t = t.replace(/([A-Za-zλρθ])_(?:\{([^{}_]+)\}|([A-Za-z0-9])(?![A-Za-z0-9_]))/g, function(_, x, a, b){ return x + SUB0 + (a || b) + SUB1; });
  t = t.replace(/\b([VIEv])_([a-z]{2,}|LDR)\b/g, function(_, x, a){ return x + SUB0 + a + SUB1; });   // V_LDR, I_out, E_useful
  return t.replace(/\{([^{}]*)\}/g, "$1");
}
function rich(t){
  t = esc(delatex(t, true)).replace(/\u0005([^\u0006]*)\u0006([^\u0007]*)\u0007/g, '<span class="frac"><span>$1</span><span>$2</span></span>').replace(/\u0001([^\u0002]*)\u0002/g, "<sup>$1</sup>").replace(/\u0003([^\u0004]*)\u0004/g, "<sub>$1</sub>");
  var NUC = "\\[\\[[^\\]]+\\]\\]", TERM = "(?:(?:\\d+|[a-z]) )?(?:" + NUC + "|\\?)";
  t = t.replace(new RegExp("(?:" + TERM + ")(?:\\s*(?:\\+|→)\\s*" + TERM + ")+", "g"), function(m){ return '<span class="eq">' + m + '</span>'; });
  t = t.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\+\+([^+]+)\+\+/g, '<u class="msu">$1</u>');   // Pearson's underlining: this exact word
  // an equation never breaks across lines (John): a formula or value given in square brackets stays whole, and so do the sides of "="
  t = t.replace(/(^|[^\[])\[([^\[\]]{2,120} = [^\[\]]{1,120})\](?!\])/g, function(m, a, f){ var r = f.replace(/^.*? = /, "").replace(/<[^>]+>/g, ""), v = /^[\d−\-]/.test(r) && !r.split(/\s+/).some(function(w){ return /[a-z]{3,}/i.test(w); });
    return a + (v ? "[" + f.replace(/ (\S+) = (.*)$/, function(_, w, r){ return ' <span class="nobr">' + w + " = " + r + "]</span>"; }).replace(/^(?!.*nobr)/, "") : '<span class="eq weq">[' + f + "]</span>"); }).replace(/(\S) = (?=[^\s_])/g, "$1&nbsp;=&nbsp;");
  // a number never parts from its unit at a line end; "m / s" printed as "m/s"
  t = t.replace(/\b([mk]?m) \/ (s|h)\b/g, "$1/$2").replace(/(\d) ?x ?(?=\d)/g, "$1 × ").replace(/\b(mm|cm|km|m|s)([23])\b/g, "$1<sup>$2</sup>").replace(/ × (?=10)/g, "&nbsp;×&nbsp;").replace(/(\S) ([×÷]) (?=\S)/g, "$1&nbsp;$2&nbsp;").replace(/([\d)²³⁰-⁹]) \/ (?=\S)/g, "$1&nbsp;/&nbsp;").replace(/(\d) (?=\d{3}\b)/g, "$1&nbsp;").replace(/(\S) (?=\([a-zA-Zµ]{1,3}\))/g, "$1&nbsp;").replace(/(\d) (?=(?:[kMmµ]?(?:m\/s|m|s|A|V|W|J|N|g|Hz|Pa|C)|kg|Ω|°C?|K|h|cm|mm|km|N m|N cm|minutes|years|days)(?![A-Za-z]))/g, "$1&nbsp;");
  return t.replace(/\[\[([^\]|]+)\|([^\]|]+)\|([^\]|]+)\]\]/g, function(_, a, z, x){
    return '<span class="nuc" aria-label="' + x + '-' + a + ', atomic number ' + z + '"><span class="nst"><span>' + a + '</span><span>' + z + '</span></span>' + x + '</span>'; });
}
// a picture cut from the paper: its own paragraph [[fig:<paper>/<id>|<width>|<alt>]], loaded only when it scrolls near
var FIGRE = /^\s*\[\[fig:([\w\-]+\/[\w\-]+)\|(\d+)\|([^\]]*)\]\]\s*$/;
// a picture never links away (John, 24 Dec: a click on a graph to circle an answer opened a new tab). A picture students
// answer or draw on takes only those clicks; any other picture shown smaller than its real size opens larger on this page
function figHTML(m){ return '<figure class="qfig"><img src="fig/' + m[1] + '.webp" alt="' + esc(m[3]) + '" style="width:' + m[2] + 'px" loading="lazy" decoding="async" draggable="false"></figure>'; }
function zoomable(im){ var f = im.closest(".qfig"); return !!f && !document.body.classList.contains("pen-on") && !f.classList.contains("slotfig") && !im.closest(".drawbox, .pdoc, .figzoom") && im.naturalWidth > 0 && im.getBoundingClientRect().width * 1.25 < Math.min(parseFloat(im.style.width || im.naturalWidth), innerWidth - 40) && !(im.closest(".dfig") && drawGet(im.closest(".dfig").dataset.draw).length); }
document.addEventListener("mouseover", function(e){ var im = e.target; if (im.tagName === "IMG" && im.closest(".qfig")) im.classList.toggle("zoomin", zoomable(im)); });
document.addEventListener("click", function(e){ var im = e.target; if (im.tagName !== "IMG" || !im.closest(".qfig") || !zoomable(im)) return;
  var z = document.createElement("div"); z.className = "modal figzoom"; z.style.display = "flex";
  z.innerHTML = '<img src="' + im.getAttribute("src") + '" alt="' + esc(im.alt) + '">';
  var shut = function(){ z.remove(); document.removeEventListener("keydown", key, true); }, key = function(k){ if (k.key === "Escape"){ k.stopPropagation(); shut(); } };
  z.onclick = shut; document.addEventListener("keydown", key, true); document.body.appendChild(z); });
function noFigs(t){ return String(t || "").replace(/\[\[fig:[^\]]*\]\]/g, "").replace(/^\s+/, ""); }
function para(t){ var ps = String(t || "").split(/\n{2,}/).filter(function(x){ return !/^\s*\(Source:[^)]*\)\s*$/.test(x) && !/ with (dashed |empty )?boxes for /.test(x); }); return ps.map(function(p, i){ var m = FIGRE.exec(p); return m ? figHTML(m) : isTable(p) ? tableHTML(p) : isEq(p, ps[i - 1]) ? '<p><span class="eq weq">' + rich(p) + '</span></p>' : lines(p); }).join(""); }
// a word or symbol equation printed as a paragraph of its own ("Use the formula" then the formula) stays on one line
function isEq(p, before){ var t = delatex(p).replace(/[\u0001-\u0004]/g, "").trim(); if (/\n|_{2,}/.test(t) || !/ = /.test(t)) return false;
  return /(use|using) (the|this) (formula|equation)s?[:.]?\s*$/i.test(String(before || "").trim()) && t.length <= 110 || t.length <= 48 && /^[A-Za-zΔ][A-Za-z0-9 ×÷\/]{0,40} = [^=.?;:,]{1,40}$/.test(t) && /[×÷\/]/.test(t); }
// a paragraph's lines; a run of "- " lines (a method, a list of steps) becomes a list
function lines(p){
  var out = "", txt = [], items = [];
  var flushT = function(){ if (txt.length) out += '<p>' + txt.map(rich).join("<br>") + '</p>'; txt = []; };
  var flushL = function(){ if (items.length) out += '<ul class="qlist">' + items.map(function(i){ return '<li>' + rich(i) + '</li>'; }).join("") + '</ul>'; items = []; };
  p.split("\n").forEach(function(l){ var m = /^\s*[-•]\s+(.*)$/.exec(l); if (m){ flushT(); items.push(m[1]); } else { flushL(); txt.push(l); } });
  flushT(); flushL(); return out;
}
// tables typed out in the exam bank as Markdown ("| a | b |", then "|---|---|")
function isTable(p){ var L = p.trim().split("\n"); return L.length > 1 && L.every(function(l){ return /^\s*\|.*\|\s*$/.test(l); }); }
function tableHTML(p){
  var L = p.trim().split("\n").map(function(l){ return l.trim().replace(/^\||\|$/g, "").split("|").map(function(c){ return c.trim(); }); });
  var sep = L.length > 1 && L[1].every(function(c){ return /^:?-{3,}:?$/.test(c); }), head = sep ? L[0] : null, body = sep ? L.slice(2) : L;
  // the bank's first row isn't always a heading: a two-column label and value ("Input voltage | 230 V") or a box of
  // words with no numbers anywhere is plain data
  var noDigits = L.every(function(r){ return r.every(function(c){ return !/\d/.test(c); }); });
  if (head && ((head.length === 2 && /\d/.test(head[1])) || noDigits)) { body = [head].concat(body); head = null; }
  var cell = function(tag, c){ return '<' + tag + (c ? '' : ' class="blank"') + '>' + rich(c) + '</' + tag + '>'; };
  return '<div class="qtabw"><table class="qtab">' + (head ? '<thead>' + headHTML(head, cell) + '</thead>' : '') +
    '<tbody>' + body.map(function(r){ return '<tr>' + r.map(function(c){ return cell("td", c); }).join("") + '</tr>'; }).join("") + '</tbody></table></div>';
}
// a two-row heading the bank flattened into one ("Current in A: 1 | 2 | 3 | Mean"): the group heading goes
// over the short headings that follow it, the other headings span both rows
function headHTML(head, cell){
  var g = -1, m;
  var GR = /^(.+?)(?::\s*(\S.{0,9})|\s+(1))$/;   // "Current in A: 1", or "Charge in nC 1" followed by "2"
  head.forEach(function(c, i){ if (g < 0 && (m = GR.exec(c)) && i + 1 < head.length && (m[2] ? /^(\d+|mean|average|\S+ \d+)$/i.test(head[i + 1]) : head[i + 1] === "2")) g = i; });
  if (g < 0) return '<tr>' + head.map(function(c){ return cell("th", c); }).join("") + '</tr>';
  var parts = GR.exec(head[g]), end = g + 1;
  parts[2] = parts[2] || parts[3];
  var w0 = parts[2].split(" ")[0].toLowerCase();
  while (end < head.length && (/^(\d+|mean|average)$/i.test(head[end]) || (/\s\d+$/.test(head[end]) && head[end].split(" ")[0].toLowerCase() === w0))) end++;
  var sub = [parts[2]].concat(head.slice(g + 1, end)), span = function(c){ return '<th rowspan="2">' + rich(c) + '</th>'; };
  return '<tr>' + head.slice(0, g).map(span).join("") + '<th colspan="' + sub.length + '">' + rich(parts[1]) + '</th>' + head.slice(end).map(span).join("") + '</tr>' +
    '<tr>' + sub.map(function(c){ return cell("th", c); }).join("") + '</tr>';
}
// the stem, then any earlier part this one uses: its question and the mark scheme's answer to it
function contextHTML(p){
  return (p.stem ? '<div class="stem">' + para(p.stem) + '</div>' : '') + (p.prev || []).map(function(q){
    return '<div class="prev"><div class="plab">Part ' + esc(q.label) + '</div>' + para(q.text) + (q.ans ? '<p class="pans"><b>Answer</b> ' + rich(q.ans) + '</p>' : '') + '</div>'; }).join("");
}
function cap(t){ t = String(t || ""); return t.charAt(0).toUpperCase() + t.slice(1); }
function today(){ var d = new Date(); return ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()] + " " + d.getDate() + " " + ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]; }
function results(){ try { return JSON.parse(LK_JOIN(localStorage.getItem(RKEY))) || []; } catch (e) { return []; } }
function saveResult(r){ if (WHOLE_KEY(r)) return saveTo(WHOLE_KEY(r), r); var a = results(); r.t = r.t || Date.now(); r.id = r.id || r.t + "-" + Math.random().toString(36).slice(2, 7); a.push(r); try { localStorage.setItem(RKEY, JSON.stringify(a)); } catch (e) {} }
window.COSMOS_RESULTS = results;
// on a whole paper (topic/paper.html) each star's rows go to its own topic's results; a part with no star is not saved
function WHOLE_KEY(r){ if (!(window.COSMOS_PAGE || {}).whole) return null;
  var st = (window.LK_STARS_ALL || []).filter(function(x){ return x.id === r.star; })[0], slug = st && (window.LK_TOPIC_PAGES || {})[st.t];
  return slug ? (slug === "radioactivity" ? "lk-rad-results" : "lk-" + slug + "-results") : "none"; }
function saveTo(key, r){ if (key === "none") return; var a; try { a = JSON.parse(LK_JOIN(localStorage.getItem(key))) || []; } catch (e) { a = []; }
  r.t = r.t || Date.now(); r.id = r.id || r.t + "-" + Math.random().toString(36).slice(2, 7); a.push(r); try { localStorage.setItem(key, JSON.stringify(a)); } catch (e) {} }
function getGuided(){ try { return localStorage.getItem("lk-guided") !== "off"; } catch (e) { return true; } }
function setGuided(v){ try { localStorage.setItem("lk-guided", v ? "on" : "off"); } catch (e) {} }
function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function back(id, word){ if ((window.COSMOS_PAGE || {}).whole && id === "map") return '<a class="backlink" href="' + homeHref() + '">' + ic("left") + 'Back</a>';
  var sm = window.siteMap && siteMap(id); if (sm) return '<a class="backlink" href="' + sm + '">' + ic("left") + esc(word === "Topic map" ? TOPIC : word) + '</a>';
  return '<a class="backlink" href="#' + id + '">' + ic("left") + esc(word) + '</a>'; }
// where a whole paper's page goes back to: the page the student came from (the shell remembers it), else the student site's papers
function homeHref(at){ var h = document.getElementById("homeLink"), u = h && !/home-plain\.html$/.test(h.getAttribute("href")) ? h.href : "";
  var T = (window.COSMOS_PAGE || {}).test, dflt = T ? "test" + (T.back ? "/" + T.back : "") : "papers";
  if (!u) return at ? "" : "../../student/dashboard.html#exams/" + dflt;
  return /\/student\/dashboard\.html/.test(u) ? u.split("#")[0] + "#exams/" + (at || dflt) : u; }
// the end of a run of questions: back to the student site's Exams page for this topic when the student came from there
function runEnd(){ var u = homeHref(String(PG.t || "")); return /\/student\//.test(u) ? {href: u, word: "Back to Exams"} : {href: "#map", word: "Back to " + TOPIC}; }
function head(s, word){
  return '<div class="headrow"><div class="grow">' + back(s.id, s.name) + '<h1 class="title">' + esc(word) + '</h1><div class="pts">' + s.pts.map(function(p){ return p.id; }).join(" · ") + '</div></div></div>';
}

/* ---------- key words for a mark-scheme point (Guided hints) ---------- */
var STOP = ("a an the of to in is it its and or but for on at by with as are be that this than then so has have each one all no not any from " +
  "idea e.g eg ie i.e allow accept ignore reject owtte mp1 mp2 mp3 mp4 mp5 mp6 mp7 mp8 mp9 mp10 plus marks mark max use used using will can " +
  "which who what when how there their they them more less very also only some evidence evaluation however presented means correct answer " +
  "calculation substitution rearrangement value statement reference mention suitable owtte ecf dop condone award given shown seen").split(" ");
function words(t){ return delatex(t).replace(/[\u0001-\u0004]/g, "").toLowerCase().replace(/\(\d\)/g, " ").replace(/[^a-z0-9\-−]+/g, " ").split(" ").filter(function(w){ return w.length > 2 && STOP.indexOf(w) < 0; }); }
function stem(w){ return w.replace(/(ing|ed|es|s)$/, ""); }
function keyWords(point){ var seen = {}, out = []; words(point).forEach(function(w){ var k = stem(w); if (!seen[k]){ seen[k] = 1; out.push(w); } }); return out.slice(0, 6); }
function hasWord(answer, w){ var A = words(answer).map(stem); return A.indexOf(stem(w)) >= 0; }
// Checked key words (data/exam/keywords/<topic>.json, via p.kw): each is a list of accepted forms;
// a form is used when all its words are in the answer. Without them, words are picked from the scheme line.
var KSTOP = ["the", "a", "an", "of", "to", "in", "is", "and", "than", "will", "be"];
function toks(t){ return delatex(t).toLowerCase().replace(/\b([a-z])\.([a-z])\.?/g, "$1$2").split(/[^a-z0-9]+/).filter(function(w){ return w && KSTOP.indexOf(w) < 0; }).map(stem); }
// key words only where they've been written for the part (data/exam/keywords/<topic>.json); none rather than guessed ones
function kwFor(p, i){ return p.kw ? (p.kw[i] || []) : []; }
// an equation form ("V = IR", "R = V / I", "power = current × voltage") counts only when the answer has that same
// equation: the same quantities joined by the same operation, either way round (V = RI, IR = V). Other forms count
// when all their words are in the answer. Hints only: they never award a mark.
function eqNorm(t){ return " " + delatex(String(t || "")).replace(/[\u0001-\u0004]/g, "").toLowerCase().replace(/potential difference|p\.d\./g, "voltage").replace(/\b(energy|charge) (transferred|flow(ed)?|moved)\b/g, "$1").replace(/\belectrical power\b/g, "power").replace(/\s+(times|multiplied by)\s+/g, " × ").replace(/\s+divided by\s+/g, " / ")
    .replace(/\b([a-z])\s*[x.]\s*([a-z])\b/g, "$1×$2").replace(/\b([a-z]) (?=[a-z]\b)/g, "$1×").replace(/\s+[x×*·]\s+|[×*·]/g, "*").replace(/÷/g, "/").replace(/\s*([=*\/])\s*/g, "$1").replace(/\s+/g, " ") + " "; }
function eqVariants(f){
  var n = eqNorm(f).trim(), m = /^([a-z]+)=(.+)$/.exec(n); if (!m) return [];
  var L = m[1], R = m[2], rhs = [];
  if (/\//.test(R)) rhs = [R];
  else { var fs = /\*/.test(R) ? R.split("*") : /^[a-z]{2}$/.test(R) ? R.split("") : [R];
    if (fs.length === 2){ rhs = [fs[0] + "*" + fs[1], fs[1] + "*" + fs[0]]; if (fs[0].length === 1 && fs[1].length === 1) rhs.push(fs[0] + fs[1], fs[1] + fs[0]); }
    else rhs = [R]; }
  var out = []; rhs.forEach(function(r){ out.push(L + "=" + r, r + "=" + L); });
  if (fs && fs.length === 2) [[fs[0], fs[1]], [fs[1], fs[0]]].forEach(function(ab){ out.push(ab[0] + "=" + L + "/" + ab[1], L + "/" + ab[1] + "=" + ab[0]); });
  return out;
}
function kwUsed(ans, forms){
  var A = toks(ans), E = eqNorm(ans);
  return forms.some(function(f){
    if (/=/.test(f)) return eqVariants(f).some(function(v){ var i = E.indexOf(v); return i >= 0 && !/[a-z0-9]/.test(E.charAt(i - 1)) && !/[a-z0-9]/.test(E.charAt(i + v.length)); });
    var F = toks(f); return F.length && F.every(function(w){ return A.indexOf(w) >= 0; }); });
}
// keeps each equation in a scheme line on one line: the spaces round = + − × ÷ / don't break. In a chain of working
// ("Δf = 54.8 × 2 / 3.00 = 10.59") a line may break only before a later =, so each step stays whole
function glueOps(h){ var n = 0; return String(h).replace(/&nbsp;=&nbsp;/g, " = ").replace(/…(?=[×x])/g, "…\u2060").replace(/([\w.]+)<sup>([^<]*)<\/sup>/g, '<span class="nobr">$1<sup>$2</sup></span>')
    .split(/(;\s)/).map(function(c){ n = 0;   // each clause ("…; Δf = …") is its own chain
      return c.replace(/([A-Za-z]{3,}|\S?) ([=+×÷\/−-]) (?=(\S))/g, function(m, w, op, nx){ if (op === "/" && w.length >= 3) return m;   // "rearrangement / evaluation"
        return w + (op === "=" && n++ ? " =&nbsp;" : "&nbsp;" + op + "&nbsp;"); }); }).join("")
    // then each glued run (operands joined by &nbsp;op&nbsp;) is held in one unbreakable span, powers of ten included
    .replace(/(?:=&nbsp;)?(?:<span class="nobr">[^<]*<sup>[^<]*<\/sup><\/span>|<sub>[^<]*<\/sub>|[^\s<>;,&])+(?:&nbsp;[=+×÷\/−-]&nbsp;(?:<span class="nobr">[^<]*<sup>[^<]*<\/sup><\/span>|<sub>[^<]*<\/sub>|[^\s<>;,&])+)+/g, '<span class="nobr">$&</span>')
    // a later "= value" with no operator in it still moves as one ("= 10.59…×10³")
    .replace(/ =&nbsp;((?:<span class="nobr">[^<]*<sup>[^<]*<\/sup><\/span>|<sub>[^<]*<\/sub>|[^\s<>;,&])+)/g, ' <span class="nobr">=&nbsp;$1</span>')
    .replace(/<\/span>([;,])/g, "$1</span>"); }   // a clause's ; stays with its equation
function msName(p, i){ var f = (window.COSMOS_ONFIG || {})[p.id]; return f && f.ms ? f.ms[i] || "" : ""; }
function cleanPoint(t){ return String(t).replace(/\bPOT error\b/g, "power of ten error").replace(/(^|[\s(:,])-(?=\d)/g, "$1−").replace(/\s*(?:^|(?<=[^\d.]))\(\d\)\s*$/, "").replace(/^MP\d+[.:)]?\s*/i, ""); }
function maxMarks(p){ return p.marks; }
// A scheme line ending "(1)" is a mark point. Other lines ("any two from:", "ignore ...", "e.g. ...") are the
// examiners' notes: shown, never ticked. A part with no "(1)" lines at all keeps every line tickable.
function weight(m){ var w = /(?:^|[^\d.])\(([1-9])\)\s*$/.exec(m); return w ? +w[1] : 1; }
// a scheme's "max N from" groups (data/exam/mark-groups.json): each group counts at most its cap
function marksFor(p, ticks){ var n = 0, g = (p.groups || []).map(function(){ return 0; });
  Object.keys(ticks).forEach(function(k){ if (!ticks[k] || !isPoint(p, +k)) return; var w = weight(p.ms[k]), j = -1;
    (p.groups || []).forEach(function(r, x){ if (+k >= r[0] && +k <= r[1]) j = x; });
    if (j < 0) n += w; else g[j] += w; });
  (p.groups || []).forEach(function(r, x){ n += Math.min(r[2], g[x]); }); return Math.min(p.marks, n); }
var PTRE = /(?:^|[^\d.])\([1-9]\)\s*$/;   // "(1)" after a space, never "0.59(2)"
function isPoint(p, i){ var pts = p.ms.filter(function(m){ return PTRE.test(m); }).length; return !pts || PTRE.test(p.ms[i]); }

/* ---------- Learn ---------- */
function renderLearn(s){
  var cards = s.pts.map(function(p){
    var c = LEARN[p.id]; if (!c) return "";
    var steps = c.ex.steps.map(function(l){ var i = l.indexOf(" = "); return i < 0 ? '<div class="wl"><span class="wr">' + rich(l) + '</span></div>' : '<div class="wl"><span class="wlhs">' + rich(l.slice(0, i)) + '</span><span class="weq">=</span><span class="wr">' + rich(l.slice(i + 3)) + '</span></div>'; }).join("");
    return '<section class="box lcard"><div class="lhead"><span class="pid">' + p.id + '</span><h2>' + esc(p.k) + '</h2></div>' +
      '<ul class="key">' + c.key.map(function(k){ return '<li>' + rich(k) + '</li>'; }).join("") + '</ul>' +
      '<div class="worked"><div class="k">Worked example</div><p class="q">' + rich(c.ex.q) + '</p><div class="work">' + steps + '</div></div>' +
      '<div class="mistake"><div class="k">' + ic("warn") + 'Common mistake</div><p>' + rich(c.wrong) + '</p><p class="right">' + ic("tick") + rich(c.right) + '</p></div></section>';
  }).join("");
  $("#main").innerHTML = head(s, "Learn: " + s.name) + '<div class="lgrid">' + cards + '</div>' +
    '<div class="after"><a class="btn main" href="' + checkUrl(s.id, "check") + '">Start the check</a>' + (hasLab(s) ? '<a class="btn" href="' + labUrl(s.lab[0], "learn", s.id) + '">Learn it in the lab</a>' : '') + '</div>';
}

/* ---------- Exam questions: list ---------- */
// Double Award (4SD0) students sit Paper 1P only and have no Physics-only stars, so they never see those parts
function route(){ var q = (location.search.match(/[?&]route=(4PH1|4SD0)/) || [])[1]; if (q) return q; try { return localStorage.getItem("lk-route") === "4SD0" ? "4SD0" : "4PH1"; } catch (e) { return "4PH1"; } }
function partsOf(id){ var da = route() === "4SD0"; return EXAM.filter(function(p){ return p.star === id && !(da && (p.pp === "2P" || p.po)); }); }
function onPaper(p){ if ((window.COSMOS_ONFIG || {})[p.id]) return false;   // typed in place instead (on-figure.js)
  return p.onpaper != null ? !!p.onpaper : p.type === "sketch or draw"; }
function lastFor(pid){ var r = results().filter(function(x){ return x.part === pid; }); return r[r.length - 1]; }
/* LEVELS (John, 28 Dec, from his difficulty ratings): a key idea's exam questions as All, Easier (rated 1-2), Middle (3) or
   Harder (4-5). The level chosen is kept for the visit; after two full-mark answers in a row at a level, the next question
   offered is from the level above (a low mark never moves anyone down). A question rated 5 is never locked, but is offered
   next only once the key idea is lit (coordinator, 28 Dec). */
var LEVELS = [["all", "All"], ["easier", "Easier"], ["middle", "Middle"], ["harder", "Harder"]];
function levelOf(p){ var d = p.d || Math.round(ease(p)); return d <= 2 ? "easier" : d === 3 ? "middle" : "harder"; }
function levelWord(k){ return LEVELS.filter(function(x){ return x[0] === k; })[0][1]; }
function levelNow(id){ try { return sessionStorage.getItem("lk-level-" + SLUG + "-" + id) || "all"; } catch (e) { return "all"; } }
function setLevel(id, k){ try { sessionStorage.setItem("lk-level-" + SLUG + "-" + id, k); } catch (e) {} }
function inLevel(ps, k){ return k === "all" ? ps : ps.filter(function(p){ return levelOf(p) === k; }); }
// the next question at this level: untried first, a 5 only once the key idea is lit; after two full marks in a row, the level above
function levelNext(s, ps, p){
  var k = levelNow(s.id); if (k === "all") return null;
  var mine = inLevel(ps, k), at = mine.map(function(x){ return x.id; }).indexOf(p.id);
  var tried = mine.filter(function(x){ return lastFor(x.id); }).map(function(x){ var l = lastFor(x.id); return l; }).sort(function(a, b){ return (b.t || 0) - (a.t || 0); });
  var up = k !== "harder" && tried.length >= 2 && tried.slice(0, 2).every(function(l){ return l.got === l.of; }), to = up ? LEVELS[LEVELS.map(function(x){ return x[0]; }).indexOf(k) + 1][0] : k;
  var lit = litStar(s.id);
  function fresh(l){ return l.filter(function(x){ return x.id !== p.id && !lastFor(x.id) && (x.d !== 5 || lit); }); }
  var above = up ? fresh(inLevel(ps, to)) : [], here = fresh(mine.slice(at + 1).concat(mine.slice(0, Math.max(at, 0))));
  // the level above has nothing new to offer: stay at this level; this level used up: back to the key idea (no endless loop)
  if (above.length) return {part: above[0], up: to};
  return {part: here[0] || null, up: ""};
}
function renderExamList(s){
  var all = partsOf(s.id), k = levelNow(s.id), ps = inLevel(all, k);
  var seg = '<div class="lvls" role="group" aria-label="Level">' + LEVELS.map(function(x){ var n = inLevel(all, x[0]).length;
    return n || x[0] === "all" ? '<a class="btn" href="#' + s.id + '/exam/' + x[0] + '"' + (x[0] === k ? ' aria-current="true"' : '') + '>' + x[1] + '<span class="n">' + n + '</span></a>' : ''; }).join("") + '</div>';
  var rows = ps.map(function(p){
    var l = lastFor(p.id);
    return '<a class="prow" href="#' + s.id + '/exam/' + encodeURIComponent(p.id) + '"><span class="src">' + esc(p.paper) + ' · Q' + esc(p.label) + ' · ' + esc(cap(p.cmd || p.type)) + ' · ' + levelWord(levelOf(p)) + (p.opts.length ? ' · marked for you' : '') + '</span>' +
      '<span class="txt">' + glueOps(rich(noFigs(p.text).split("\n")[0])).replace(/(\d) (?=(?:[kMmµn]?(?:Ω|V|A|W|J|N|m|s|g|Hz|Pa|C|K)|°C)(?![\w]))/g, "$1\u00a0") + '</span><span class="mk"><b>' + p.marks + '</b>mark' + (p.marks > 1 ? "s" : "") + '</span>' +
      (l ? '<span class="done">' + ic("tick") + l.got + '/' + l.of + '</span>' : '') + '</a>';
  }).join("");
  $("#main").innerHTML = head(s, "Exam questions: " + s.name) +
    '<p class="lead">' + ps.length + ' questions from past papers.</p>' + seg +
    '<div class="plist">' + rows + '</div>';
}

/* ---------- Going straight through (student site, 24 Dec): #go/all = the whole topic, #go/S51 = one key idea,
   #go/P5.4 = one specification point (a practical's page), #go/S1.3 = one core skill point (part-skills tags). Next question follows the run, in runOrder. */
var RUNKEY = "lk-run-" + SLUG;
function runParts(what){
  if (what === "all") return [].concat.apply([], S.map(function(s){ return partsOf(s.id); }));
  if (STAR[what]) return partsOf(what);
  if (/^P\d+\.\d+P?$/.test(what)) return [].concat.apply([], S.map(function(s){ return partsOf(s.id); })).filter(function(p){ return p.spec === what; });
  if (/^S\d+\.\d+$/.test(what)) return [].concat.apply([], S.map(function(s){ return partsOf(s.id); })).filter(function(p){ return (p.sk || []).indexOf(what) >= 0; });
  return [];
}
/* The order a run takes (revision plan rule 5, John's agreed plan rules, docs/plans/revision-plan-rules.md): flagged
   or badly answered parts (under half marks) come first once due again, two days after the last try (as missed Check
   questions return); then parts not yet tried; then the rest, the longest ago first; flagged parts not yet due last.
   So nothing repeats until the others on the key idea are used. Paper order is kept within each group. */
/* EASIEST FIRST (John, rule 13 part 2): with a target grade of 5 or below, parts not yet tried go easiest first: those most
   candidates got right in the examiners' report, or by the type of question where the report gives no band. */
var COME_BACK_MS = 2 * 86400000;
var BAND_EASE = {"over 75": 0, "50 to 75": 1, "25 to 50": 2, "partial only": 2.5, "under 25": 3};
var TYPE_EASE = {"multiple choice": 0.5, "recall or definition": 0.8, "graph or data reading": 1.2, "calculation": 1.5, "explanation (1 to 4 marks)": 1.5, "sketch or draw": 1.5,
  "deduce and conclude": 2, "experimental method": 2, "explanation": 2.2, "extended response": 3};
// John's ratings (28 Dec, 1 easiest to 5 hardest) where a part has one; the examiners' band, then the type of question, where not
function ease(p){ if (p.d) return p.d + p.marks / 100; var b = BAND_EASE[(p.er || {}).band]; return (b != null ? b : TYPE_EASE[p.type] != null ? TYPE_EASE[p.type] : 1.5) + p.marks / 12; }
function easyFirst(){ try { var t = typeof targetOf === "function" ? targetOf() : +((JSON.parse(localStorage.getItem("lk-profile")) || {}).target); return t > 0 && t <= 5; } catch (e) { return false; } }
/* LEVEL 5 (coordinator, 28 Dec; John can change it): never locked, but a run offers a part rated 5 only once its key idea is lit;
   until then it waits at the end */
function litStar(id){ try { var st = typeof starState === "function" ? starState(id) : null; return !!(st && (st.lit || st.stage >= 2)); } catch (e) { return false; } }
function runOrder(ps){ var now = Date.now(), ez = easyFirst(), lit = {};
  return ps.map(function(p, i){ var l = lastFor(p.id), f = flagOf(p.id), want = (f && !f.done) || (l && l.got * 2 < l.of), due = !l || now - (l.t || 0) >= COME_BACK_MS;
    var wait = !l && p.d === 5 && !(p.star in lit ? lit[p.star] : (lit[p.star] = litStar(p.star)));
    return {p: p, i: i, g: want && l ? (due ? 0 : 3) : wait ? 3 : !l ? 1 : 2, t: l ? l.t || 0 : 0, e: ez ? ease(p) : 0}; })
    .sort(function(a, b){ return a.g - b.g || (a.g === 1 ? a.e - b.e : 0) || (a.g === 2 ? a.t - b.t : 0) || a.i - b.i; }).map(function(x){ return x.p; }); }
function startRun(what){
  var ps = runOrder(runParts(what)); if (!ps.length) return false;
  try { sessionStorage.setItem(RUNKEY, JSON.stringify({what: what, ids: ps.map(function(p){ return p.id; })})); } catch (e) {}
  var p = ps[0];
  location.replace("#" + p.star + "/exam/" + encodeURIComponent(p.id)); return true;
}
function runFor(pid){
  var r = null; try { r = JSON.parse(sessionStorage.getItem(RUNKEY)); } catch (e) {}
  if (!r || !r.ids) return null;
  var i = r.ids.indexOf(pid); if (i < 0) return null;
  var byId = {}; EXAM.forEach(function(p){ byId[p.id] = p; });
  var nx = null; for (var j = i + 1; j < r.ids.length && !nx; j++) nx = byId[r.ids[j]] || null;
  var num = stepsOn() ? numbered(r).map(function(p){ return p.id; }).indexOf(pid) : i;
  return {what: r.what, at: num + 1, of: r.ids.length, next: nx};
}
/* NUMBERED QUESTIONS, a preview (2 Jan 2027, mockups/frame/steps.js): only with ?steps=on. A question's number never changes: paper order, easiest first
   where a run goes easiest first, level 5 last. "Next question" after marking still follows runOrder, so it goes past what is done. */
function stepsOn(){ try { return sessionStorage.getItem("cosmos-steps") === "on"; } catch (e) { return false; } }
function numbered(r){ var ez = easyFirst(); return runParts(r.what).filter(function(p){ return r.ids.indexOf(p.id) >= 0; }).map(function(p, i){ return {p: p, i: i, g: p.d === 5 ? 1 : 0, e: ez ? ease(p) : 0}; })
  .sort(function(a, b){ return a.g - b.g || a.e - b.e || a.i - b.i; }).map(function(x){ return x.p; }); }
window.COSMOS_RUN = function(){
  var id = decodeURIComponent((location.hash.split("/exam/")[1] || "")).replace(/~.*$/, ""), star = location.hash.slice(1).split("/")[0], r = null;
  try { r = JSON.parse(sessionStorage.getItem(RUNKEY)); } catch (e) {}
  if (!r || !r.ids || r.ids.indexOf(id) < 0) r = {what: star, ids: partsOf(star).map(function(p){ return p.id; })};
  if (r.ids.indexOf(id) < 0) return null;
  return {what: r.what, id: id, list: numbered(r).map(function(p){ var l = lastFor(p.id), f = flagOf(p.id); return {id: p.id, star: p.star, got: l ? l.got : 0, of: l ? l.of : 0, flag: !!(f && !f.done)}; })};
};

/* ---------- Exam questions: answer and mark one part ---------- */
var EX = {};   // state per part id: {ans, pick, committed, ticks:{}, done, fix}
function exState(pid){ return EX[pid] || (EX[pid] = {ans: "", pick: null, committed: false, ticks: {}, done: false, fix: ""}); }
// answers on single question pages last through a reload in this visit, like the paper's
try { var EXK = "lk-ex-now-" + (window.COSMOS_PAGE || {}).slug, EX0 = JSON.parse(sessionStorage.getItem(EXK) || "{}"); Object.keys(EX0).forEach(function(k){ EX[k] = EX0[k]; }); } catch (e) {}
function keepEx(){ try { var o = {}; Object.keys(EX).forEach(function(k){ var x = EX[k]; o[k] = {ans: x.ans, fin: x.fin, pick: x.pick, committed: x.committed, ticks: x.ticks, done: x.done, fix: x.fix, sure: x.sure, claim: x.claim, jn: x.jn, jres: x.jres}; }); sessionStorage.setItem(EXK, JSON.stringify(o)); } catch (e) {} }
window.addEventListener("pagehide", keepEx); document.addEventListener("visibilitychange", function(){ if (document.visibilityState === "hidden") keepEx(); });

/* ---------- calculations that mark themselves (data/exam/answers/<topic>.json, via p.ans) ---------- */
// Full marks only when the final value is exactly one the scheme gives or allows (any way of writing that number;
// sign ignored, as the schemes allow) or inside a range the scheme states (John, 21 Dec). Never on "Show that" parts.
// Anything else: the student sees the scheme and marks their method.
// a typed final answer as a number. A comma counts only as a thousands separator ("12,500"); anything else with a
// comma ("1,5") is not read, so the student is asked for a decimal point rather than marked on a guess.
// a unit typed after the number ("0.91 C", "8.3 m/s^2") is dropped; "× 10" is not a unit
var UNITRE = /([\d.)⁰¹²³⁴⁵⁶⁷⁸⁹])\s*((?![xX×]\s*10)(?![eE][-+]?\d)[A-Za-zΩμµ°%][A-Za-zΩμµ°%\/\s\^²³·\-]*\d?)$/;
// "= 4.4 V", "V = 4.4", "+4.4" and "4.4 V." are the same answer (recheck, 26 Dec); units in words become symbols
var UPHRASE = [[/\bmetres? per second squared\b/gi, "m/s^2"], [/\bmetres? per second\b/gi, "m/s"], [/\bkilometres?\b|\bkilometers?\b/gi, "km"], [/\bcentimetres?\b/gi, "cm"],
  [/\bmillimetres?\b/gi, "mm"], [/\bmilliamps?\b|\bmilliamperes?\b/gi, "mA"], [/\bmillinewtons?\b/gi, "mN"], [/\bnanometres?\b|\bnanometers?\b/gi, "nm"], [/\bmillivolts?\b/gi, "mV"], [/\bkilopascals?\b/gi, "kPa"], [/\bkilojoules?\b/gi, "kJ"], [/\bkilowatts?\b/gi, "kW"], [/\bdegrees? (celsius|centigrade)\b/gi, "°C"],
  [/\bper ?cent\b/gi, "%"], [/º/g, "°"], [/^\s*per second\b/gi, "s^-1"], [/(\d\s*)per second\b/gi, "$1s^-1"], [/\bcounts? ?(\/|per) ?s(ec(ond)?)?\b/gi, "counts per second"], [/\bcps\b/gi, "counts per second"],
  [/\bJ ?kg\^?-1 ?°C\^?-1\b|J ?kg\^?-1 ?°C\^?-1/g, "J/kg °C"], [/\bN ?kg\^?-1/g, "N/kg"], [/\bkg ?m\^?-3/g, "kg/m^3"], [/\bg ?cm\^?-3/g, "g/cm^3"]];
function finClean(t){ t = String(t || "").trim().replace(/^[A-Za-zΩλθ_\s]{0,14}=\s*/, "").replace(/^=\s*/, "").replace(/^\+\s*/, "").replace(/\s*\.\s*$/, "");
  UPHRASE.forEach(function(x){ t = t.replace(x[0], x[1]); }); return t; }
function stripUnit(t){ return finClean(t).replace(UNITRE, "$1"); }
function unitTyped(t){ var m = UNITRE.exec(finClean(t)); return m ? m[2].trim() : ""; }
// a unit the student typed must be the scheme's own (8750 Bq is not marked by the website; they self-mark)
/* A unit typed another way still counts (fresh review, 26 Dec): words (volts, metres), m/s², ms^-2, a missing capital
   where it changes nothing (as questions/mark.js unitSame: m/M and p/P must match), a prefix (79.4 kPa for 79 400 Pa)
   and % for a fraction. unitFactor gives what the typed number is multiplied by to be in the scheme's unit, or 0. */
var UWORD = {volt: "V", volts: "V", amp: "A", amps: "A", ampere: "A", amperes: "A", ohm: "Ω", ohms: "Ω", joule: "J", joules: "J", watt: "W", watts: "W",
  newton: "N", newtons: "N", metre: "m", metres: "m", meter: "m", meters: "m", second: "s", seconds: "s", sec: "s", secs: "s", hertz: "Hz", coulomb: "C", coulombs: "C",
  kelvin: "K", pascal: "Pa", pascals: "Pa", gram: "g", grams: "g", kilogram: "kg", kilograms: "kg", min: "minutes", mins: "minutes", minute: "minutes",
  degree: "°", degrees: "°", deg: "°", year: "years", yr: "years", yrs: "years", y: "years", becquerel: "Bq", becquerels: "Bq"};
function unitNorm(u){ u = String(u || "").trim().replace(/²/g, "^2").replace(/³/g, "^3").replace(/µ/g, "μ").replace(/[−–]/g, "-").replace(/[·⋅*]/g, " ");
  u = u.replace(/[A-Za-z]+/g, function(w){ return UWORD[w.toLowerCase()] || (w.length > 3 && UWORD[w.toLowerCase().replace(/s$/, "")]) || w; }).replace(/\s+/g, "");
  return u.replace(/\/s\/s$/, "/s^2").replace(/([^\/])s\^?-1$/, "$1/s").replace(/([^\/])s\^?-2$/, "$1/s^2").replace(/\/s2$/, "/s^2").replace(/^(.+)\/(m|cm)\^?([23])$/, "$1/$2^$3").replace(/(c?m)([23])$/, "$1^$2"); }
function unitSame(a, u){ if (a === u) return true; if (a.toLowerCase() !== u.toLowerCase()) return false;
  for (var i = 0; i < a.length; i++) if (a[i] !== u[i] && "mMpP".indexOf(a[i]) >= 0) return false;
  return !(/^[nN][sm]$/.test(a) && a[0] !== u[0]); }   // nm and ns are nanometres and nanoseconds, never N m or N s
var UPRE = {k: 1e3, M: 1e6, G: 1e9, m: 1e-3, "μ": 1e-6, u: 1e-6, n: 1e-9, c: 1e-2}, UBASE = ["m", "s", "A", "V", "W", "J", "N", "Pa", "Hz", "C", "g", "Bq", "Ω"];
function unitSplit(u){ var m = /^(.+?)(\^([23]))?$/.exec(u), b = m[1], pw = +(m[3] || 1);
  if (UBASE.indexOf(b) < 0 && b.length > 1 && UPRE[b[0]] && UBASE.indexOf(b.slice(1)) >= 0) return [Math.pow(UPRE[b[0]], pw), b.slice(1) + (m[2] || "")];
  return [1, u]; }
function unitFactor(p, t){ var ty = unitTyped(t), sc = unitNorm(p.ans.u); if (!ty) return 1; ty = unitNorm(ty);
  if (ty === "%") return sc === "%" ? 1 : sc === "" ? 0.01 : 0;
  if (unitSame(ty, sc)) return 1;
  if (unitAlt(ty, sc)) return unitAlt(ty, sc);
  var a = unitSplit(ty), b = unitSplit(sc); return a[1] === b[1] && a[1] !== ty || a[1] === b[1] && b[1] !== sc ? a[0] / b[0] : 0; }
function unitOk(p, t){ return unitFactor(p, t) > 0; }
// the same quantity written another way: [typed, scheme's unit, factor] (second check of the answers, 26 Dec)
var UALT = [["C", "°C", 1], ["degC", "°C", 1], ["oC", "°C", 1], ["J/kgC", "J/kg°C", 1], ["J/kg/C", "J/kg°C", 1], ["J/kg/°C", "J/kg°C", 1], ["J/kgK", "J/kg°C", 1],
  ["N/m^2", "Pa", 1], ["kN/m^2", "kPa", 1], ["N/cm^2", "Pa", 1e4], ["kpa", "kPa", 1], ["Ns", "kgm/s", 1], ["ml", "cm^3", 1], ["mL", "cm^3", 1], ["gcm^-3", "g/cm^3", 1],
  ["/s", "Hz", 1], ["s^-1", "Hz", 1], ["Nm", "Ncm", 100], ["Ncm", "Nm", 0.01], ["minutes", "s", 60], ["s", "minutes", 1 / 60], ["hours", "s", 3600], ["h", "s", 3600],
  ["km/s", "m/s", 1e3], ["cm/s", "m/s", 1e-2], ["m/s", "km/s", 1e-3], ["cm/s", "km/s", 1e-5], ["km/h", "m/s", 1 / 3.6], ["cm/s^2", "m/s^2", 1e-2], ["m/s^2", "cm/s^2", 100]];
function unitAlt(ty, sc){ for (var i = 0; i < UALT.length; i++) if (UALT[i][0] === ty && UALT[i][1] === sc) return UALT[i][2]; return 0; }
// the student's answer as they wrote it, with the unit they typed or else the scheme's
function finWithUnit(p, t, nice){ var u = unitTyped(t) || p.ans.u || ""; return (nice ? finalNice(t) : esc(stripUnit(t))) + (u ? " " + rich(u) : ""); }
var SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
function numText(t){
  t = stripUnit(t).replace(/[−–]/g, "-").replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, function(x){ return "^" + x.replace(/⁻/g, "-").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function(c){ return SUP.indexOf(c); }); });
  // a single comma that can't be a thousands group ("4,4", "0,911") is read as a decimal point; "1,234" stays a group
  if (/,/.test(t)){ if (/^\(?-?\)?\d{1,3}(,\d{3})+(\.\d+)?(\s*[x×*X]\s*10|\s*e|$)/i.test(t) && !/^\(?-?\)?0,/.test(t)) t = t.replace(/,/g, "");
    else if (/^[^,]*,[^,]*$/.test(t) && !/\./.test(t)) t = t.replace(",", "."); else return null; }
  // minus signs are ignored, as the mark schemes do (John, 21 Dec)
  return t.replace(/\s/g, "").replace(/[×*X]/g, "x").replace(/^\(?-?\)?/, "");
}
function parseNum(t){
  t = numText(t); if (t == null) return null;
  var f = /^(\d*\.?\d+)\/(\d*\.?\d+)$/.exec(t);   // a fraction, "22/5", read as its value (coordinator, 26 Dec)
  if (f) return +f[2] ? parseFloat(f[1]) / parseFloat(f[2]) : null;
  var m = /^(\d*\.?\d+)(?:x10\^?\(?([-+]?\d+)\)?|e([-+]?\d+))?$/i.exec(t);
  return m ? parseFloat(m[1]) * Math.pow(10, +(m[2] || m[3] || 0)) : null;
}
function isFrac(t){ var n = numText(t); return n != null && /\//.test(n); }
// a comma in an answer that isn't right: the student most likely meant a decimal point ("860,465", "0,91")
function commaSlip(p, t){ return /,/.test(String(t || "")) && !finalRight(p, t); }
// significant figures written: "0.91111" has 5, "8.3e-7" has 2, "24000" has 2
function sigFigs(t){ var m = /^(\d*\.?\d+)/.exec(String(t)); if (!m) return 0; var d = m[1];
  return /\./.test(d) ? d.replace(".", "").replace(/^0+/, "").length : d.replace(/^0+/, "").replace(/0+$/, "").length || 1; }
function roundSf(v, n){ return v === 0 ? 0 : +v.toPrecision(n); }
function same(a, b){ return Math.abs(a - b) <= Math.abs(b) * 1e-9; }
// right: exactly a listed value; or inside a stated range; or the same as a listed value of 3+ figures at whatever
// precision the student wrote (0.91111 for 0.911; 0.91 is listed already), never below 2 figures
function finalRight(p, t, loose){
  var v = parseNum(t), k = p.ans ? unitFactor(p, t) : 0; if (v == null || !k) return false; v *= k;
  if (p.ans.pos && /^\s*\(?\s*[-−–]/.test(String(t))) return false;   // a minus sign only counts against where the scheme says so
  var inR = function(r){ return v >= parseFloat(r[0]) * (1 - 1e-9) - 1e-12 && v <= parseFloat(r[1]) * (1 + 1e-9) + 1e-12; };
  if (unitNorm(p.ans.u) === "%" && !unitTyped(t) && v <= 1 && v > 0){ v *= 100; }   // 0.69 for 69% (an efficiency as a fraction)
  if (p.ans.r && inR(p.ans.r) || (p.ans.rr || []).some(inR)) return true;   // rr: more ranges, from the scheme's "accept" lines
  var sv = sigFigs(numText(t)); if (k !== 1) sv = Math.max(sv, 2);
  if (isFrac(t)){ if (/significant figure|decimal place|standard form/i.test(p.text || "")) return !!loose && valueRight(p, v, 9); sv = 9; }
  return p.ans.v.some(function(a){ var av = parseFloat(a), sa = sigFigs(a);
    if (same(v, av)) return true;
    if (sa < 3 || sv < 2) return false;
    return sv > sa ? p.ans.pt == null && same(roundSf(v, sa), av) : same(roundSf(av, sv), v); }) || !!loose && valueRight(p, v, sv);
}
/* Schemes with a separate mark for rounding (pt: the value point): an unrounded value is right, so it opens the value
   mark, but it never takes full marks by itself (second check, 26 Dec: 2.67 locked the mark it had earned) */
function valueRight(p, v, sv){ return p.ans.pt != null && sv >= 3 && p.ans.v.some(function(a){ var sa = sigFigs(a);
  return sv > sa && same(roundSf(v, sa), parseFloat(a)); });
}
function finalLabel(p){ var m = /([^\n]*?)\s*=\s*_{2,}[^\n]*$/.exec(p.text.trim()); return m && m[1] && m[1].length < 40 ? delatex(m[1]).replace(/[\u0001-\u0004]/g, "") : "Final answer"; }
function finalNice(t){ var v = parseNum(t); t = stripUnit(t); return v == null ? esc(t) : rich(String(t).replace(/\s*[x×*]\s*10\s*\^?\s*\(?([-−]?\d+)\)?/i, " × 10^{$1}").replace(/e([-+]?\d+)$/i, " × 10^{$1}").replace(/\^\{−/, "^{-")); }
/* A typed final answer whose digits are right but out by a power of ten (John, 26 Dec, shortlist idea 1): said in the
   feedback, never a change to the marks. LKMark.powerOfTen and tenMsg in questions/mark.js (the question bank thread). Not
   for answers whose sign matters, whole-number counts, or ranges. */
function tenOff(p, t){
  if (!p.ans || p.ans.pos || !window.LKMark || !LKMark.powerOfTen || !String(t || "").trim() || finalRight(p, t, true)) return "";
  if (!p.ans.u && p.ans.v.every(function(a){ return /^\d+$/.test(a); })) return "";
  var v = parseNum(t), k = unitFactor(p, t); if (v == null || !k) return "";
  if (unitNorm(p.ans.u) === "%" && !unitTyped(t) && v <= 1 && v > 0) v *= 100;
  for (var i = 0; i < p.ans.v.length; i++){ var n = LKMark.powerOfTen(v * k, parseFloat(p.ans.v[i])); if (n) return LKMark.tenMsg(n, unitTyped(t) || p.ans.u || ""); }
  return "";
}
function finalHTML(p, st, lock){
  if (!p.ans) return "";
  var ten = lock ? tenOff(p, st.fin) : "";
  var uu = lock && unitTyped(st.fin) || p.ans.u, u = uu ? '<span class="unit">' + rich(uu) + '</span>' : '';
  return '<div class="inrow fin"><label for="fin">' + esc(finalLabel(p)) + ' =</label>' +
    (lock ? '<b>' + (String(st.fin || "").trim() ? finalNice(st.fin) : '<span class="none">no final answer</span>') + '</b>' + u
          : '<input class="tx num" id="fin" data-fin inputmode="decimal" autocomplete="off" value="' + esc(st.fin || "") + '">' + u) + '</div>' +
    (ten ? '<p class="hint ten">' + esc(ten) + '</p>' : '');
}

// the question side (set-up, earlier parts, the question) and the answer side (options, or the answer box)
function questionHTML(p, st, lock){ return askHTML(p) + answerHTML(p, st, lock); }
// split a part's own text into its set-up (left column) and the question being asked (right column):
// the ask starts after the last picture or table; a long text with neither splits at the command word
function pictureOpts(p){ return p.opts.length && p.opts.every(function(o){ return !o[1]; }); }
function splitAsk(p){
  var t = p.ans ? p.text.replace(/\n+[^\n]*=\s*_{2,}[^\n]*$/, "") : p.text, ps = t.split(/\n{2,}/), k = -1, cw = String(p.cmd || "").split(" ")[0].toLowerCase();
  ps.forEach(function(x, i){ if (/\[\[fig:|^\s*\|/.test(x)) k = i + 1; });
  while (k > 0 && k < ps.length && /^\s*(diagram|figure|graph|table|photograph)\s*\d*\s*$/i.test(ps[k])) k++;
  if (cw && (k < 0 ? t.length > 700 : ps.slice(k).join(" ").length > 500)) ps.forEach(function(x, i){ if (i >= k && x.trim().toLowerCase().indexOf(cw) === 0) k = i; });
  // drawing on paper: the picture to draw on (and the line introducing it) goes with the question
  if (onPaper(p) && k > 0 && k < ps.length && /\[\[fig:/.test(ps[k - 1])){ k--; if (k > 0 && !/\[\[fig:|^\s*\|/.test(ps[k - 1]) && ps[k - 1].length < 200) k--; }
  if (k <= 0 || k >= ps.length) return ["", t];
  return [ps.slice(0, k).join("\n\n"), ps.slice(k).join("\n\n")];
}
function askHTML(p){ return contextHTML(p) + '<div class="qtext" data-check="question">' + para(p.ans ? p.text.replace(/\n+[^\n]*=\s*_{2,}[^\n]*$/, "") : p.text) + '</div>'; }
function answerHTML(p, st, lock){
  var h = "";
  if (p.opts.length){
    h += '<div class="opts' + (pictureOpts(p) ? ' letters' : '') + '">' + p.opts.map(function(o){
      var cls = st.pick === o[0] ? " on" : "", mark = "";
      if (lock){ if (o[0] === p.key){ cls += " right"; mark = ic("tick"); } else if (st.pick === o[0]){ cls += " wrong"; mark = ic("cross"); } }
      return '<button class="opt' + cls + '" data-pick="' + o[0] + '"' + (lock ? ' disabled' : '') + '><b>' + o[0] + '</b><span>' + rich(o[1]) + '</span>' + mark + '</button>'; }).join("") + '</div>';
  } else {
    h += onPaper(p) ? (lock ? '<div class="ans locked"><span class="none">' + (!soloTools(p) ? 'Drawn on paper.' : soloInked(p) ? (SPACE.test(p.text) ? 'Your drawing is with the question.' : 'Drawn on the diagram.') : SPACE.test(p.text) ? 'Nothing drawn.' : 'Nothing drawn on the diagram.') + '</span></div>' : '')
       : lock ? '<div class="ans locked">' + (getGuided() ? highlight(st.ans, p) : (String(st.ans).trim() ? esc(st.ans).replace(/\n/g, "<br>") : '<span class="none">No answer written.</span>')) + '</div>'
              : '<textarea class="ans" data-ans' + (p.marks >= 4 ? ' data-long' : '') + ' rows="' + Math.min(10, 2 + p.marks * 2) + '" aria-label="' + (p.ans ? "Your working" : "Your answer") + '" spellcheck="true">' + esc(st.ans) + '</textarea>';
    h += finalHTML(p, st, lock);
  }
  return h;
}
// mark the student's own words that match a scheme point (underline, never a tick: a matching word is not a right idea)
function highlight(ans, p){
  if (!String(ans).trim()) return '<span class="none">No answer written.</span>';
  var keys = []; p.ms.forEach(function(m, i){ if (isPoint(p, i)) kwFor(p, i).forEach(function(forms){ forms.forEach(function(f){ if (!/=/.test(f) || kwUsed(ans, [f])) keys = keys.concat(toks(f)); }); }); });
  return esc(ans).split(/(\s+)/).map(function(tok){ var w = tok.toLowerCase().replace(/[^a-z0-9\-−]/g, ""); return w.length > 2 && keys.indexOf(stem(w)) >= 0 ? '<mark>' + tok + '</mark>' : tok; }).join("").replace(/\n/g, "<br>");
}
/* A calculation's answer mark (whole-site review, 26 Dec: wrong answers were taking full marks). Where the scheme gives
   the final value, the last mark point is the answer mark: it can be ticked only if the typed final answer is one the
   scheme accepts, or once the student says "I think I'm right" (an answer worked from their own earlier value, ECF, or a
   form we don't read). Method marks stay theirs to judge (John, 21 Dec). */
function ansPoint(p){ if (!p.ans) return -1; if (p.ans.pt != null) return p.ans.pt; var l = -1; p.ms.forEach(function(m, i){ if (isPoint(p, i)) l = i; }); return l; }   // pt: the evaluation point where it isn't the last (gen_exam)
// nothing typed at all: no lock, Done asks whether it was answered on paper instead (fresh review, 26 Dec: two prompts were one too many)
/* John, 26 Dec: a wrong final answer earns the working marks only, with no way to claim the answer mark, typed or
   not (so "Did you answer on paper?" can't get round it). Where the scheme allows an error carried forward (ans.ecf),
   the student reads the scheme and says whether it applies: "I carried an earlier answer forward". */
// for the record of how much work is done, not marks (live.js, 31 Dec): an answer given, or one marked that was written on paper
function worked(marks, pen, again){ if (window.COSMOS_HUB && COSMOS_HUB.answered) COSMOS_HUB.answered(marks, !!pen, !!again); }
function finTyped(st){ return !!String(st.fin || "").trim() && parseNum(st.fin) != null; }
function ansLocked(p, st){ var i = ansPoint(p); return i >= 0 && !st.auto && !(st.claim && p.ans.ecf && finTyped(st)) && !st.ticks[i] && !finalRight(p, st.fin, true); }
// nothing typed at all: ticks are fine if it was answered on paper, so Done asks once (same review)
// nothing typed: blank, or nothing a word or number could be ("x", "-", "?"); a picture drawn on (single questions) with nothing drawn
function blankish(t){ t = String(t || ""); return !/[A-Za-z]{2}|\d/.test(t); }
function nothingTyped(p, st){ if (p.opts.length || p.join) return false;
  if (onPaper(p)) return !RV && soloTools(p) && !soloInked(p);
  return blankish(st.ans) && blankish(st.fin); }
function markAttrs(h, k){ return h.replace(/data-tick="/g, 'data-btick="' + k + ':').replace(/data-done/g, 'data-bdone="' + k + '"').replace(/data-recheck/g, 'data-brecheck="' + k + '"').replace(/data-claim/g, 'data-bclaim="' + k + '"').replace(/data-guided/g, "data-guided-r"); }
// one follow-up button where Check or Done was: Next question, or back to the star after the last one (the back link above stays)
function afterBtns(s, nx, run, pid, got, of){ return afterBtns0(s, nx, run) + (pid ? flagBtn(pid, s.id, got, of) : ''); }
function afterMark(s, nx, run, pid, got, of){ return {flag: flagBtn(pid, s.id, got, of), next: afterBtns0(s, nx, run)}; }
var NEXT_WORD = "";   // "Next: a Middle question" when two full marks move the student up a level
function afterBtns0(s, nx, run){ return nx ? '<a class="btn main" href="#' + nx.star + '/exam/' + encodeURIComponent(nx.id) + '">' + esc(NEXT_WORD || "Next question") + '</a>' : run ? '<a class="btn main" href="' + runEnd().href + '">' + esc(runEnd().word) + '</a>' : '<a class="btn main" href="#' + s.id + '">Back to ' + esc(s.name) + '</a>'; }
// after: the Next question / Back buttons, shown in the pinned bar where Done was once the part is finished
/* HOW TO READ A MARK SCHEME (John, 28 Dec): what bold, brackets and the scheme's other words mean, listing only what this scheme uses.
   It opens by itself the first time a student marks with a scheme, and after that when they press it. Wording agreed with the thread
   "Teach 6-mark answers with exemplars" (/mnt/project-files/long-answers/how-to-read-a-mark-scheme.md). The 4PH1 schemes have no key of
   their own; bold is Pearson's key-word bold, put back from the original schemes (data/exam/scheme-emphasis.json). */
var MS_KEY = [
  [/\+\+[^+]+\+\+/, "underlined", "this exact word must be there"],
  [/\*\*(?!and\*\*)[^*]+\*\*/i, "bold", "your answer must make this point clearly. Using these exact words is the safest way"],
  // not a part label "(b)(ii)", a unit or letter "(s)", "(A)", or a marker's note "(allow pulsar)"
  [/\((?!\d\)|(?:[a-h]|i{1,3}|iv|vi{0,3}|[A-Z]|[a-z]{1,3}\d?|m\/s2?|ms-?\d|\d[^)]*)\))(?!\s*(?:allow|accept|condone|ignore|reject|ecf|max)\b)[^)]*[A-Za-z]{3}[^)]*\)/i, "(brackets)", "you don\u2019t need to say what\u2019s in the brackets"],
  // "/" between words, not a unit (m/s) or a division in an equation
  [/(?:^|\n)(?![^\n]*=)[^\n]*(?:[A-Za-z)]{2} ?\/ ?(?!s\b|s2|h\b|kg\b|m\b|m2|m3|cm|°C|K\b)[A-Za-z(]{2})|\bor\b/, "/ or \u201cor\u201d", "either one scores"],
  [/\bAND\b/, "AND", "both parts are needed"],
  [/\bany (one|two|three|four|five|six|seven|\d)\b/i, "any five from", "only that many of the points count"],
  [/\bmax\.? ?(?:\d|one\b|two\b|three\b|four\b|five\b)|\b\d marks? max\b|\(max\b/i, "max. 2", "no more than that many marks from this part"],
  [/\bidea (of|that|the)\b/i, "idea of", "your own words are fine"],
  [/\be\.\s?g\.?/i, "e.g.", "examples, not the only right answers"],
  [/\b(allow|accept|condone)\b/i, "allow, accept, condone", "this scores as well"],
  [/\bignore\b/i, "ignore", "no mark, but it does no harm"],
  [/\breject\b/i, "reject", "wrong: if you write it, you don\u2019t get that mark"],
  [/\beq\b/i, "eq", "equivalent: your own words score if they mean the same"],
  [/\bowtte\b/i, "owtte", "or words to that effect: your own words score if they mean the same"],
  [/\b(O?RA)\b/, "RA", "the same point the other way round scores"],
  [/\becf\b/i, "ecf", "a wrong answer from an earlier part, used correctly here, can still score"],
  [/\bPOT\b/, "POT", "a power of ten error, such as forgetting to change kW to W: you usually lose one mark, not all of them"],
  [/\bMP\d\b/, "MP1, MP2", "marking point 1, marking point 2 and so on"],
  [/\bDOP\b/, "DOP", "this mark only counts if you have the mark before it"]];
window.COSMOS_MS_KEY = function(p, guided){ return msKey({id: p.id, ms: p.ms || [], accepted: p.accepted || [], rejected: p.rejected || []}, guided !== false); };   // [button, key] for other pages (the 6-mark answers page)
var KEY_OPEN = {}, KEY_AUTO = null;     // which parts' keys are open; the very first key a student meets opens by itself
function keySeen(){ try { return !!localStorage.getItem("lk-ms-key"); } catch(e){ return true; } }
var GUIDE = (function(){ try { return new URL("mark-schemes.html", document.currentScript.src).href; } catch (e) { return "mark-schemes.html"; } })();   // the full guide, beside this script (John's yes, 29 Dec)
function msKey(p, g){
  var t = p.ms.join("\n") + (g ? "\n" + p.accepted.concat(p.rejected).join("\n") : "");     // the accepted and rejected lists have their own headings, so only words inside them count
  var rows = MS_KEY.filter(function(k){ return k[0].test(t); });
  if (!rows.length) return ["", ""];
  if (KEY_AUTO === null) { KEY_AUTO = keySeen() ? "" : p.id; if (KEY_AUTO) { KEY_OPEN[p.id] = true; try { localStorage.setItem("lk-ms-key", "1"); } catch(e){} } }
  var on = !!KEY_OPEN[p.id];
  return ['<button class="mskey-b" data-mskey="' + esc(p.id) + '" aria-expanded="' + on + '">How to read this</button>',
    '<dl class="mskey"' + (on ? '' : ' hidden') + '>' + rows.map(function(k){ var own = /^any/.test(k[1]) ? k[0].exec(t)[0] : "";     // "any six from" as this scheme says it
    return '<div><dt>' + (k[1] === "bold" ? '<b>bold</b>' : k[1] === "underlined" ? '<u class="msu">underlined</u>' : esc(/^any/i.test(own) ? (own + " from").toLowerCase() : k[1])) + '</dt><dd>' + esc(k[2]) + '</dd></div>'; }).join("") + '</dl>' +
    '<p class="mskey-go"' + (on ? '' : ' hidden') + '><a href="' + GUIDE + '" target="_blank" rel="noopener">See the full guide<span class="sr"> (opens in a new tab)</span></a></p>'];
}
document.addEventListener("click", function(e){ var a = e.target.closest && e.target.closest(".mskey-go a"); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault(); window.open(a.href, "_blank", "noopener"); }, true);   // its own tab, also inside the one frame (frame.js would move the frame and leave the question)
document.addEventListener("click", function(e){ var b = e.target.closest("[data-mskey]"); if (!b) return; var on = KEY_OPEN[b.dataset.mskey] = b.getAttribute("aria-expanded") !== "true";
  b.setAttribute("aria-expanded", on); var d = b.closest(".mhead").nextElementSibling; if (d && d.matches(".mskey")) { d.hidden = !on; d = d.nextElementSibling; if (d && d.matches(".mskey-go")) d.hidden = !on; } });
function markingHTML(p, st, after){
  var g = getGuided(), got = marksFor(p, st.ticks), K = p.join ? ["", ""] : msKey(p, g);
  var h = '<div class="mhead"><h2>' + (p.join ? 'Marked by the website' : 'Mark it with the mark scheme') + '</h2>' + K[0] +
    (p.join ? '' : '<button class="tog' + (g ? " on" : "") + '" data-guided aria-pressed="' + g + '"><span class="sw"></span>Guided</button>') + '</div>' + K[1];
  if (p.ans && !st.auto && commaSlip(p, st.fin)) h += '<p class="hint">' + finWithUnit(p, st.fin) + ' uses a comma. Write decimals with a decimal point. Tick the working marks you earned.</p>';
  else if (p.ans && !st.auto && st.claim && p.ans.ecf && finTyped(st)) h += st.done ? '<p class="hint">You gave yourself the answer mark for an error carried forward.</p>' : '';
  else if (p.ans && !st.auto && String(st.fin || "").trim() && parseNum(st.fin) == null) h += '<p class="hint">Your final answer isn\'t a number the website can check, so tick the working marks you earned.</p>';
  else if (p.ans && !st.auto && String(st.fin || "").trim()) h += '<p class="hint">' + finWithUnit(p, st.fin, true) + (finalRight(p, st.fin, true) ? ' is right before rounding, so tick the marks you earned.</p>' :
    ' isn\'t the scheme\'s answer, so tick the working marks you earned.</p>');
  else if (p.ans && !st.auto) h += '<p class="hint">No final answer typed, so tick the working marks you earned.</p>';
  if (g && p.kw && !onPaper(p) && p.kw.some(function(k){ return k.some(function(forms){ return kwUsed(st.ans, forms); }); })) h += '<p class="hint">Underlined: key words your answer uses. A word on its own doesn\'t earn the mark; tick a point only if your answer says the whole idea correctly.</p>';
  h += '<ol class="ms">' + p.ms.map(function(m, i){
    if (!isPoint(p, i)) return '<li class="note"><span class="pt">' + glueOps(rich(m)) + '</span></li>';
    var on = !!st.ticks[i], kw = g && !onPaper(p) ? kwFor(p, i) : [], lk = i === ansPoint(p) && ansLocked(p, st) && !st.done;
    return '<li class="' + (on ? "on" : "") + (lk ? " lockd" : "") + '"><button class="tick" data-tick="' + i + '" aria-pressed="' + on + '" aria-label="I made this point"' + (st.done || lk ? " disabled" : "") + '>' + (on ? ic("tick") : "") + '</button>' +
      '<div><span class="pt">' + (msName(p, i) ? '<span class="mut">' + esc(msName(p, i)) + ':</span> ' : '') + (st.done ? earns(p, i, cleanPoint(m)) : glueOps(rich(cleanPoint(m)))) + '</span>' +
      (kw.length ? '<span class="kw">' + kw.map(function(forms){ var y = kwUsed(st.ans, forms); return '<span class="chipw' + (y ? " y" : "") + '">' + rich(forms[0]) + '</span>'; }).join("") + '</span>' : '') +
      (lk && p.ans.ecf && finTyped(st) ? '<button class="btn sm claim" data-claim>I carried an error forward</button>' : '') + '</div></li>';
  }).join("") + '</ol>';
  if (g && (p.accepted.length || p.rejected.length)) h += '<div class="acc">' + (p.accepted.length ? '<p><b>Also accepted:</b> ' + p.accepted.map(rich).join("; ") + '</p>' : '') + (p.rejected.length ? '<p><b>Not accepted:</b> ' + p.rejected.map(rich).join("; ") + '</p>' : '') + '</div>';
  if (g && p.er.errors.length) h += '<div class="didyou"><div class="k">Did you…?</div><ul>' + p.er.errors.map(function(e){ return '<li>' + rich(e) + '</li>'; }).join("") + '</ul><p class="small">Common slips from the examiners\' report.</p></div>';
  if (st.done) h += wordsHTML(p);
  // a single question's reason sits in the pinned bar, so it is seen beside Next question (the overnight check, 24 Dec)
  h += '<div class="mfoot' + (st.sure && !st.done ? ' asking' : '') + (st.done && st.whyRow ? ' haswhy' : '') + '">' + (st.done && st.whyRow ? st.whyRow : '') + '<span class="score"><b>' + got + '</b> of ' + p.marks + ' mark' + (p.marks > 1 ? "s" : "") + '</span>' +
    (st.done ? (after ? (after.flag || '') + (after.next || '') : '') : st.sure ? '' : '<button class="btn done" data-done>Done</button>') +
    // Full marks claimed on a calculation whose final answer didn't match: ask once (John, 21 Dec), inside the pinned bar so it's in view
    (st.sure && !st.done ? '<div class="sure"><p>' + (onPaper(p) ? 'Nothing is drawn' : 'You didn\'t type an answer') + '. Did you answer on paper?</p>' +
      '<div class="acts"><button class="btn" data-recheck>Check again</button><button class="btn done" data-done data-sure>Yes, on paper</button></div></div>' : '') + '</div>';
  return h;
}
/* WORDS THAT KEEP EARNING MARKS (John, 26 Dec: "this is where the marks come every time. Here's how many times it's come up"):
   the same question asked again and again in past papers, and the words its mark schemes credit each time. Data:
   repeat-words.js (COSMOS_REPEATS, made by the thread that found them; parts: id -> [scheme line, row, exact words]).
   Shown only once the part is marked, as it gives the scheme away; the words are underlined in the scheme. */
function repeatsOf(p){ if (p.again) return []; return (window.COSMOS_REPEATS || []).filter(function(r){ return r.parts && r.parts[p.id]; }); }
// the words are found in the scheme's own text, before it is set out, then marked: \u000e and \u000f stand for the marks meanwhile
function earns(p, i, raw){ var t = String(raw), low = t.toLowerCase();
  repeatsOf(p).forEach(function(r){ r.parts[p.id].forEach(function(x){ if (x[0] !== i) return; var w = String(x[2]), k = t.indexOf(w), n = w.length; if (k < 0) k = low.indexOf(w.toLowerCase());
    if (k < 0) { var m = new RegExp(w.split("").map(function(c){ return c.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&"); }).join("(?:\\*\\*|\\+\\+)?"), "i").exec(t); if (m) { k = m.index; n = m[0].length; } }     // Pearson's bold (**word**) may sit inside the words
    if (k < 0 || /[\u000e\u000f]/.test(t.slice(k, k + n))) return;
    t = t.slice(0, k) + "\u000e" + t.slice(k, k + n) + "\u000f" + t.slice(k + n); low = t.toLowerCase(); }); });
  // a mark never spans a tag the setting-out added (a fraction, an equation): it closes before each tag and opens again after
  return glueOps(rich(t)).replace(/\u000e([^\u000f]*)\u000f/g, function(m, x){ return ('<mark class="earn">' + x.replace(/<[^>]+>/g, function(g){ return '</mark>' + g + '<mark class="earn">'; }) + '</mark>').replace(/<mark class="earn"><\/mark>/g, ""); }); }
function wordsHTML(p){
  return repeatsOf(p).map(function(r){ var asked = Object.keys(r.parts).length;
    return '<div class="earns"><div class="k">Words that keep earning marks</div><h3>' + esc(r.q) + '</h3><p class="small">Asked ' + asked + ' time' + (asked === 1 ? '' : 's') + ' in past papers</p>' +
      '<ul>' + r.rows.map(function(x, j){ return '<li><span>' + rich(x.t).replace(/&nbsp;|\u00a0/g, " ") + '</span><span class="n"><b>' + x.n + '</b> of ' + x.of + '</span></li>'; }).join("") + '</ul>' +
      (r.slips && r.slips.length ? '<p class="small nos">Doesn\u2019t score</p><ul class="nos">' + r.slips.map(function(x){ return '<li><span><b>' + esc(x[0]) + '</b> ' + esc(x[1]) + '</span></li>'; }).join("") + '</ul>' : '') + '</div>';
  }).join("");
}
// How candidates did, in the examiners' own approximate terms (never a ranking or percentile)
var BAND = {"over 75": "Examiners' report: more than three quarters of candidates got full marks.",
  "50 to 75": "Examiners' report: between half and three quarters of candidates got full marks.",
  "25 to 50": "Examiners' report: between a quarter and a half of candidates got full marks.",
  "under 25": "Examiners' report: fewer than a quarter of candidates got full marks.",
  "partial only": "Examiners' report: most candidates got only some of the marks."};
function examinerHTML(p){
  if (!p.er.comment) return "";
  return '<div class="examiner"><div class="k">What the examiners said</div><p>' + rich(p.er.comment) + '</p>' + (BAND[p.er.band] ? '<p class="small">' + BAND[p.er.band] + '</p>' : '') + '</div>';
}
/* ATTEMPT AGAIN (John, 28 Dec: "different numbers... just small changes"): once a calculation is marked, the student can try it
   again with slightly changed numbers (data/exam/new-numbers/, made and checked by the question bank thread; p.nn holds the
   versions). John: "The first mark stays on their record, and the subsequent one is more of a practice activity... it shows
   beside it, but it doesn't replace it." So a retry saves nothing. Versions come in order and wrap round (lk-nn counts the
   tries per student and part, so parts sharing set-up numbers show the same version when each is tried once). On a version:
   its own scheme, answer, accepted and rejected lists; no examiners' comment where it quotes a changed number (erh), and no
   examiners' "Did you" line holding a number. One part at a time: later parts keep their original numbers. */
var AGAIN = "~again";
function nnAll(){ try { return JSON.parse(localStorage.getItem("lk-nn")) || {}; } catch (e) { return {}; } }
function nnKey(pid){ return (whoNow() || "") + "|" + pid; }
function againPart(p){
  var n = nnAll()[nnKey(p.id)] || 1, v = p.nn[(n - 1) % p.nn.length], q = Object.create(p);
  q.stem = v.stem; q.text = v.text; q.ms = v.ms; q.ans = v.ans; q.accepted = v.accepted; q.rejected = v.rejected; q.prev = v.prev || p.prev; q.kw = null; q.again = v;
  q.er = v.erh ? {comment: "", band: "", errors: []} : {comment: p.er.comment, band: p.er.band, errors: p.er.errors.filter(function(e){ return !/\d/.test(e); })};
  if (p.groups && v.ms.length !== p.ms.length) q.groups = undefined;
  return q;
}
function againBtn(s, p){ return p.nn && p.nn.length ? '<a class="btn" data-again="' + esc(p.id) + '" href="#' + s.id + '/exam/' + encodeURIComponent(p.id + AGAIN) + '">Attempt again</a>' : ""; }
// the mark on record for this part (the latest saved), shown beside a retry's
function recordMark(pid){ var r = results().filter(function(x){ return x.part === pid && x.kind === "Exam question"; }).pop(); return r ? r.got + ' of ' + r.of : ""; }
function renderPart(s, pid){
  var again = pid.slice(-AGAIN.length) === AGAIN, base = again ? pid.slice(0, -AGAIN.length) : pid;
  var ps = partsOf(s.id), i = ps.map(function(p){ return p.id; }).indexOf(base), p = ps[i];
  if (!p || again && !(p.nn && p.nn.length)){ location.replace("#" + s.id + "/exam" + (p ? "/" + encodeURIComponent(base) : "")); return; }
  if (again && !recordMark(base) && !(EX[base] && EX[base].committed)){ location.replace("#" + s.id + "/exam/" + encodeURIComponent(base)); return; }
  if (again) p = againPart(p);
  var st = exState(pid), mcq = p.opts.length > 0, nx = ps[i + 1], run = runFor(base), lv = null;
  if (!run && levelNow(s.id) !== "all" && LEVELS.map(function(x){ return x[0]; }).indexOf(levelOf(p)) > LEVELS.map(function(x){ return x[0]; }).indexOf(levelNow(s.id))) setLevel(s.id, levelOf(p));   // moved up: the level follows
  if (run) nx = run.next; else if ((lv = levelNext(s, ps, p))) nx = lv.part;   // at a level, Next stays in it (null: back to the key idea)
  NEXT_WORD = lv && lv.up ? "Next: a " + levelWord(lv.up) + " question" : "";
  // a core skill run (#go/S1.10) is named after its skill, not the star the question sits under (student website thread, 26 Dec)
  var skn = run && /^S\d+\.\d+$/.test(run.what) && (window.COSMOS_SKILL_NAMES || {})[run.what];
  var re = run && runEnd(), h = '<div class="headrow parthead"><div class="grow">' + (skn ? '<a class="backlink" href="' + (re ? re.href : "#map") + '">' + ic("left") + 'Exam questions: ' + esc(skn) + '</a>' : re && re.href !== "#map" ? '<a class="backlink" href="' + re.href + '">' + ic("left") + 'Exams</a>' : (window.siteMap && siteMap(s.id) ? back(s.id, s.name) : '<a class="backlink" href="#' + s.id + '/exam">' + ic("left") + 'Exam questions: ' + esc(s.name) + '</a>')) +
    '<h1 class="title">' + esc(p.paper) + ' · Question ' + esc(p.label) + '</h1><div class="pts">' + (run ? run.at + ' of ' + run.of + ' · ' : '') + esc(p.spec) + ' · ' + esc(cap(p.cmd || p.type)) + ' · ' + p.marks + ' mark' + (p.marks > 1 ? "s" : "") + (again ? ' · <b class="nnote">The numbers have been changed</b>' : '') + '</div></div></div>';
  // laptops (John, 22 Dec: no scrolling to answer): the set-up (stem, earlier parts, pictures, tables) on the left,
  // scrolling in its own column if it's long; the question being asked, the answer box and its button on the right.
  // Once the answer is in, the question and answer join the set-up on the left and the right is all marking;
  // when finished, the score and Next question come to the top of the right column.
  var fin = st.committed && (mcq || st.done || st.auto), tx = splitAsk(p), cp = p;
  // multiple choice whose options are pictures or table rows lettered A to D: they all go on the left, the question stays right
  if (mcq && pictureOpts(p)){ var pp = p.text.split(/\n{2,}|\n(?=\[\[fig:)/), side = [], said = [];
    pp.forEach(function(x){ if (/^\s*(\*\*)?[A-D](\*\*)?\s*$/.test(x)) return;   // the pictures carry their own letters
      (/\[\[fig:|^\s*\|/.test(x) ? side : said).push(x); });
    tx = ["\u0005" + side.join("\n\n"), said.join("\n\n")]; }
  // drawing on paper with the picture in the set-up: the picture to draw on goes under the question
  if (onPaper(p) && p.stem && !/\[\[fig:/.test(tx[1])){
    var sp = p.stem.split(/\n{2,}/), n = sp.length;
    if (/\[\[fig:/.test(sp[n - 1]) && !tx[0]){ cp = Object.create(p); cp.stem = sp.slice(0, n - 1).join("\n\n"); tx = ["", tx[1] + "\n\n" + sp[n - 1]]; }
  }
  // join the boxes: the picture takes the wide left column, the question and Check stay on the right
  if (p.join && !st.committed){ var jp = p.text.split(/\n{2,}/), jf = jp.filter(function(x){ return /\[\[fig:/.test(x); });
    if (jf.length){ tx = [jf.join("\n\n"), jp.filter(function(x){ return !/\[\[fig:/.test(x); }).join("\n\n")];
      var sp0 = String(p.stem || "").split(/\n{2,}/), sf = sp0.filter(function(x){ return /\[\[fig:/.test(x); });
      if (sf.length && window.innerWidth >= 1000){ cp = Object.create(p); cp.stem = sp0.filter(function(x){ return !/\[\[fig:/.test(x); }).join("\n\n"); tx[1] = sf.join("\n\n") + "\n\n" + tx[1]; } } }
  var pick = tx[0].charAt(0) === "\u0005"; if (pick) tx[0] = tx[0].slice(1);
  var nf = (tx[0].match(/\[\[fig:/g) || []).length;
  var ctx = contextHTML(cp) + (tx[0] ? '<div class="qtext' + (pick ? ' pickfigs n' + nf : '') + '">' + para(tx[0]) + '</div>' : '');
  var ask = '<div class="qtext" data-check="question">' + para(tx[1]) + '</div>';
  var left = ctx, right = "";
  if (mcq){
    var ok = st.pick === p.key;
    right = '<section class="box qbox abox fitbox" data-cmd="' + esc(String(p.cmd || "").split(" ")[0]) + '">' + ask + answerHTML(p, st, st.committed);
    right += '<div class="acts">' + (st.committed ? afterBtns(s, nx, run, pid, st.pick === p.key ? p.marks : 0, p.marks) : '<button class="btn main" data-commit' + (st.pick ? "" : " disabled") + '>Check</button>') + '</div></section>';
    if (st.committed){ var ex = examinerHTML(p); left = '<div class="verdict ' + (ok ? "ok" : "no") + '">' + ic(ok ? "tick" : "cross") + (ok ? "Right" : "Not this time") + '</div>' + progressHTML(s, st) + partWhyHTML(p, s, st) + left + (ex ? '<div class="mine">' + ex + '</div>' : ''); }
  } else if (!st.committed && p.join){
    right = '<section class="box qbox abox fitbox joinq" data-cmd="' + esc(String(p.cmd || "").split(" ")[0]) + '">' + ask + '<div class="acts"><button class="btn main" data-commit' + (joinGet(p, st).length ? "" : " disabled") + '>Check</button><span class="jslot"></span></div></section>';
  } else if (!st.committed){
    right = '<section class="box qbox abox fitbox" data-cmd="' + esc(String(p.cmd || "").split(" ")[0]) + '">' + ask + answerHTML(p, st, false) + '<div class="acts"><button class="btn main" data-commit>' + (onPaper(p) && !soloTools(p) ? "I've drawn it on paper" : "Commit answer") + '</button>' +
      (onPaper(p) ? '' : '<span class="small">You can\'t change your answer after this.</span>') + '</div></section>';
  } else {
    left += ask + (p.join ? '' : '<div class="mine"><div class="plab">Your answer</div>' + answerHTML(p, st, true) + '</div>') +
      (p.meas && /\b(wavelength|diameter|length|width|height|radius|distance)\b/i.test(p.text) ? '<p class="mnote">A length measured with a ruler on a screen can differ from the mark scheme\u2019s: if your method was right, give yourself the mark and use your own value after it.</p>' : '');
    if (st.auto) right += '<section class="box result ok"><h2>' + ic("tick") + 'Right: full marks</h2>' + examinerHTML(p) + '</section>';
    if (fin) right += progressHTML(s, st);
    st.whyRow = again ? "" : partWhyHTML(p, s, st);
    var am = fin ? afterMark(s, nx, run, base, p.join ? (st.jres || {}).got || 0 : marksFor(p, st.ticks), p.marks) : "";
    if (am && again) am.flag = "";
    if (am && p.nn && p.nn.length && !p.join) am.next = '<div class="againrow">' + againBtn(s, p) + am.next + '</div>';
    if (fin && again){ var rm = recordMark(base); if (rm) right += '<p class="prog nnmark"><span>On your record: <b>' + rm + '</b></span></p>'; }
    right += '<section class="box marking">' + markingHTML(p, st, am) + '</section>';
    if (st.done && !st.auto && p.join) right += '<section class="box">' + examinerHTML(p) + '</section>';
    else if (st.done && !st.auto) right += '<section class="box">' + examinerHTML(p) + '<h2 class="fixh">' + ic("fix") + 'Fix it</h2><p>Rewrite your answer using the points you missed. This doesn\'t change your mark.</p>' +
        '<textarea class="ans" data-fix rows="4" aria-label="Your improved answer">' + esc(st.fix) + '</textarea>' +
        '<div class="acts"><button class="btn" data-savefix>Save</button><span class="small" id="fixsaved">' + (st.fixSaved ? "Saved." : "") + '</span></div></section>';
  }
  // under the strip the paper and question number belong to the panel with the set-up, or to the question's own where there is none
  if (stepsOn()){ if (left) left = h + left; else right = right.replace(/<section class="box[^>]*>/, function(x){ return x + h; }); h = ""; }
  h += '<div class="qsplit' + (left ? '' : ' solo') + '">' + (left ? '<section class="box qbox qside">' + left + '</section>' : '') + '<div class="aside">' + right + '</div></div>';
  // keep each column where the student had scrolled it (ticking and Done re-draw the page), so Next question lands where Done was
  var stage = st.committed ? (fin ? ":fin" : ":mark") : "";
  var kept = PART_KEY === pid + stage, keep = kept ? [".qside", ".aside"].map(function(k){ var e = $(k); return e ? e.scrollTop : 0; }) : [0, 0];
  PART_KEY = pid + stage; PART_NOW = p;
  // a part measured or drawn on its picture gets the ruler, protractor and pen here too (25 Dec), drawing until the answer is in
  SOLO = soloTools(p) ? {q: p.id.replace(/(Q\d+).*/, "$1"), lock: !!st.committed} : null;
  JONE = p.join ? {p: p, st: st, change: function(){ var c = $("[data-commit]"); if (c) c.disabled = !joinGet(p, st).length; }} : null;
  $("#main").innerHTML = h; joinAll();
  // drawing on a picture beside the question (plotting a graph): that column gets the room, so the squares are big enough
  var qs = $(".qsplit"); if (SOLO && !SOLO.lock && qs && document.querySelector(".qsplit .aside .qfig img")) qs.classList.add("drawright");
  if (qs && p.join && !st.committed) qs.classList.add("joinleft");
  fitSplit();
  if (SOLO){ // a picture shown in an earlier part and again in this one is drawn on once, where this part shows it
    var seen = {}; [].slice.call(document.querySelectorAll("#main .qsplit .qfig img")).reverse().forEach(function(im){ var k = im.getAttribute("src"); if (seen[k]) im.closest(".qfig").style.display = "none"; seen[k] = 1; });
    // once the answer is in, the tools and the ruler and protractor go away; the drawing stays on the picture
    if (SOLO.lock) pcase(false); else pcase(true); drawAll(); }
  [".qside", ".aside"].forEach(function(k, j){ var e = $(k); if (e) e.scrollTop = keep[j]; });
  if (window.innerWidth < 1000){ var su = st.sure ? $(".mfoot .sure") : mcq && st.committed ? $(".abox .acts") : null; if (su && stage && !kept || su && st.sure) su.scrollIntoView({block: "center"}); }
  // sizes are only known once the pictures and fonts have loaded (or after 1.2 s: lazy pictures out of view never do)
  document.querySelectorAll(".qsplit img").forEach(function(im){ im.loading = "eager"; });
  var late = false, wait = [].slice.call(document.querySelectorAll(".qsplit img")).filter(function(im){ return !im.complete; }).map(function(im){
    return new Promise(function(ok){ im.addEventListener("load", ok); im.addEventListener("error", ok); }); });
  if (document.fonts) wait.push(document.fonts.ready);
  var at = ++RENDERS;
  Promise.race([Promise.all(wait), new Promise(function(ok){ setTimeout(function(){ late = true; ok(); }, 1200); })]).then(function(){ if ($(".qsplit") && RENDERS === at) arrange(stage && !kept, true); });
  wait.length && Promise.all(wait).then(function(){ if (late && $(".qsplit") && RENDERS === at){ roomy(); if (window.SLOT_ONE) SLOT_ONE(); drawAll(); moreCue(); } });   // a slow picture is fitted in when it comes
  arrange(false);
  var ta = $("[data-ans]"); if (ta) ta.addEventListener("input", function(){ st.ans = ta.value; });
  window.SLOT_ONE = function(){ var m = document.getElementById("main"); if (m && m.querySelector(".qtext")) slotify(m, p, st.ans, st.committed, $("[data-ans]")); };
  SLOT_ONE();
  var fi = $("[data-fin]"); if (fi) fi.addEventListener("input", function(){ st.fin = fi.value; });
  var fx = $("[data-fix]"); if (fx) fx.addEventListener("input", function(){ st.fix = fx.value; st.fixSaved = false; });
}
var PART_KEY = "", PART_NOW = null, RENDERS = 0, SOLO = null;
// a picture given the paper's width but held to a height by its column would be squashed: it keeps its shape instead
function keepShape(){ document.querySelectorAll(".qsplit .qfig img").forEach(function(im){ if (!im.naturalWidth || !im.style.width || im.style.width === "auto") return;
  if (Math.abs(im.clientWidth / im.clientHeight - im.naturalWidth / im.naturalHeight) > 0.03) im.style.width = "auto"; }); }
// anything drawn on this question's pictures (single questions keep one drawing per question and picture: "solo/<Q>/<src>")
function soloInked(p){ try { var a = JSON.parse(localStorage.getItem("lk-draw")) || {}, k = "solo/" + p.id.replace(/(Q\d+).*/, "$1") + "/";
  return Object.keys(a).some(function(x){ return x.indexOf(k) === 0 && (a[x] || []).length; }); } catch (e) { return false; } }
var SPACE = /\[\[fig:[\w\-]+\/[\w\-]+-space\|/;   // the paper's blank answer space (make_answer_space.py), where words can be typed on the drawing too
function soloTools(p){ return !!(p.meas || p.draws || onPaper(p)) && /\[\[fig:/.test([p.stem, p.text].concat((p.prev || []).map(function(q){ return q.text; })).join(" ")); }
// a formula on its own line shrinks to fit a narrow column rather than break (never below 14px; then it may scroll)
/* ---------- answers written in place: on a picture, in a sentence's gap, in an empty table cell or a nuclear equation's box ----------
   The answer box stays the store (its value is the slots' answers, one a line), hidden while the slots are in use. */
function slotKind(p){ var t = String(p.text || "").replace(/\[\[fig:[^\]]*\]\]/g, "");
  return { gaps: /complete the (sentences?|passage)|blank spaces?|in each (space|gap)|fill in/i.test(t),
           table: /complete the table|order, using numbers/i.test(t) && !/tick|✓|\\checkmark|circle|cross/i.test(t),
           boxes: /complete the (nuclear )?equation|in the boxes/i.test(t) }; }
// the picture itself, inside its padding
function contentRect(el){ var b = el.getBoundingClientRect(), c = getComputedStyle(el), l = parseFloat(c.paddingLeft) + parseFloat(c.borderLeftWidth), t = parseFloat(c.paddingTop) + parseFloat(c.borderTopWidth);
  return {left: b.left + l, top: b.top + t, width: b.width - l - parseFloat(c.paddingRight) - parseFloat(c.borderRightWidth), height: b.height - t - parseFloat(c.paddingBottom) - parseFloat(c.borderBottomWidth)}; }
function slotsFor(root, p){ var k = slotKind(p), out = [];
  var fig = (window.COSMOS_ONFIG || {})[p.id];
  if (fig && fig.at){ var im = [].filter.call(document.querySelectorAll(".qfig img"), function(i){ return i.getAttribute("src").indexOf(fig.fig + ".webp") >= 0 && (root === document || root.contains(i)); })[0];
    if (im && !im.complete) im.addEventListener("load", function(){ requestAnimationFrame(fitPage); }, {once: true});
    if (im){ var f = im.closest(".qfig"); f.classList.add("slotfig");
      // on laptops the column holding a picture to write on is widened, so its boxes are readable
      var qs = f.closest(".qsplit"), aq = qs && qs.querySelector(".aside .qtext");
      // an equation to complete (a wide, short picture) goes with the question asked, where the answer is written
      if (aq && !aq.contains(f) && /equation/i.test(im.alt) && im.naturalHeight && im.naturalHeight < im.naturalWidth * 0.5){ var cue = aq.querySelector(".morecue"); aq.insertBefore(f, cue);
        // if the question box is then full, its set-up lines before the command word join the set-up on the left
        var cw = (aq.parentElement.dataset.cmd || "").toLowerCase(), left = qs.querySelector(".qside .qtext:last-of-type") || qs.querySelector(".qside");
        if (cw && left && aq.scrollHeight > aq.clientHeight + 2){ var ps = [].slice.call(aq.querySelectorAll(":scope > p")), ci = -1;
          ps.forEach(function(x, i){ if (ci < 0 && x.textContent.trim().toLowerCase().indexOf(cw) === 0) ci = i; });
          ps.slice(0, Math.max(0, ci)).forEach(function(x){ left.appendChild(x); }); } }
      else if (qs && !(aq && aq.contains(f)) && window.innerWidth >= 1000 && im.getBoundingClientRect().width < parseFloat(im.style.width) * 0.9) qs.classList.add("figwide");
      fig.at.forEach(function(a, j){ var x = f.querySelector('input[data-slot-at="' + j + '"]');
        if (!x){ x = document.createElement("input"); x.className = "slot onfig"; x.dataset.slotAt = j; x.setAttribute("aria-label", a[4] || "Your answer"); x.addEventListener("input", function(){ requestAnimationFrame(fitPage); }); f.appendChild(x); }
        var r = contentRect(im), fr = f.getBoundingClientRect(), bw = a[2] * r.width / 100, bh = a[3] * r.height / 100;
        // covers the printed box and its outline (16 px text); grows with the answer typed, up to a[5] % of the picture
        var w = Math.max(bw + 4, 34, Math.min(r.width * (a[5] || 30) / 100, x.value.length * 9 + 16)), h = Math.max(24, bh + 4);
        x.style.width = w + "px"; x.style.height = h + "px";
        x.style.left = Math.max(0, r.left - fr.left + a[0] * r.width / 100 + (bw - w) / 2) + "px"; x.style.top = (r.top - fr.top + a[1] * r.height / 100 + (bh - h) / 2) + "px";
        x.dataset.name = a[4] || "";
        out.push(x); }); } }
  if (fig && fig.grid){ var gq = root.querySelector(".aside .qtext") || [].slice.call(root.querySelectorAll(".qtext")).pop();
    if (gq && !gq.querySelector(".slotgrid")){ var g = ""; for (var gi = 0; gi < fig.grid[0]; gi++){ g += "<tr>"; for (var gj = 0; gj < fig.grid[1]; gj++) g += (gi ? '<td><input class="slot cell" aria-label="Row ' + gi + ', column ' + (gj + 1) + '"></td>' : '<th><input class="slot cell" aria-label="Heading ' + (gj + 1) + '"></th>'); g += "</tr>"; }
      root.querySelectorAll(".qfig img").forEach(function(x){ if (fig.twice && x.getAttribute("src").indexOf(fig.twice) >= 0) x.closest(".qfig").style.display = "none"; });   // the same results, written out below it
      var gt = document.createElement("table"); gt.className = "slotgrid"; gt.innerHTML = g; gq.insertBefore(gt, gq.querySelector(".morecue")); } }
  if (k.gaps || k.boxes || k.table || fig && fig.grid) [].forEach.call(root.querySelectorAll(".qtext"), function(q){
    var walker = document.createTreeWalker(q, NodeFilter.SHOW_TEXT), n, nodes = [];
    while ((n = walker.nextNode())) if ((k.gaps && /_{2,}|…{2,}|\.{4,}/.test(n.nodeValue)) || (k.boxes && /□/.test(n.nodeValue))) nodes.push(n);
    nodes.forEach(function(n){ var parts = n.nodeValue.split(/(_{2,}|…{2,}|\.{4,}|□)/), fr = document.createDocumentFragment();
      parts.forEach(function(t){ if (/^(_{2,}|…{2,}|\.{4,}|□)$/.test(t) && (t === "□" ? k.boxes : k.gaps)){ var x = document.createElement("input"); x.className = "slot " + (t === "□" ? "box" : "gap"); x.setAttribute("aria-label", t === "□" ? "Number" : "Missing word"); if (t === "□") x.inputMode = "numeric"; fr.appendChild(x); }
        else if (t) fr.appendChild(document.createTextNode(t)); });
      n.parentNode.replaceChild(fr, n); });
    if (k.table) q.querySelectorAll(".qtab td.blank").forEach(function(c){ if (c.querySelector("input.slot")) return; var x = document.createElement("input"); x.className = "slot cell"; x.setAttribute("aria-label", "Missing entry");
      var r0 = c.parentElement.cells[0]; x.dataset.name = r0 && r0 !== c ? r0.textContent.trim() : "Row " + (c.parentElement.rowIndex); c.appendChild(x); });
    out = out.concat([].slice.call(q.querySelectorAll("input.slot:not(.onfig)")).map(function(x){ x.dataset.name = x.dataset.name || boxName(x); return x; })); });
  return out; }
// a box inside a nuclide is named by its particle and place, as the scheme says it: "Np, bottom number"
var PARTICLE = {"α": "Alpha particle", "β": "Beta particle", "γ": "Gamma ray", "n": "Neutron", "p": "Proton", "e": "Electron",
  H: "Hydrogen", He: "Helium", C: "Carbon", N: "Nitrogen", Co: "Cobalt", Kr: "Krypton", Sr: "Strontium", I: "Iodine", Cs: "Caesium", Ba: "Barium", Pb: "Lead", Bi: "Bismuth", Po: "Polonium", Rn: "Radon", Ra: "Radium", Th: "Thorium", Pa: "Protactinium", U: "Uranium", Np: "Neptunium", Pu: "Plutonium", Am: "Americium"};
function boxName(x){ var st = x.closest(".nst"), nu = x.closest(".nuc"); if (!st || !nu) return "";
  var top = st.firstElementChild && st.firstElementChild.contains(x), sym = "";
  for (var n = st.nextSibling; n && !sym; n = n.nextSibling) sym = (n.textContent || "").trim().replace(/[⁺⁻+\-−]+$/, "");
  return (PARTICLE[sym] || sym || "Nucleus") + ", " + (top ? "top" : "bottom") + " number"; }
// root: the part's own box (or the whole page for a single question); ans: its stored answer; lock: once committed
function slotify(root, p, ans, lock, ta){ if (!root || p.opts.length || onPaper(p)) return;
  var pk = (window.COSMOS_ONFIG || {})[p.id]; if (pk && pk.pick){ pickify(root, p, ans, lock, ta, pk); return; }
  var xs = slotsFor(root, p); if (!xs.length) return;
  var v = String(ans || "").split("\n");
  xs.forEach(function(x, i){ if (!x.dataset.filled){ x.value = v[i] || ""; x.dataset.filled = 1; } x.disabled = !!lock; x.autocomplete = "off"; x.spellcheck = false;
    x.oninput = function(){ if (!ta) return; ta.value = xs.map(function(y){ return y.value.trim(); }).join("\n").replace(/\n+$/, ""); ta.dispatchEvent(new Event("input", {bubbles: true})); };
    x.onkeydown = function(e){ if (e.key === "Enter"){ e.preventDefault(); var nx = xs[i + 1]; if (nx) nx.focus(); } }; });
  if (ta) ta.classList.add("slotted"); root.classList.add("hasslots");
  // once committed, the answer shows each box's answer beside what it is, so it can be checked against the scheme
  var al = lock && root.querySelector(".ans.locked");
  if (al && !al.dataset.slots && pk && pk.grid && xs.some(function(x){ return x.value.trim(); })){ al.dataset.slots = 1; var gt = root.querySelector(".qtext .slotgrid"), gc = gt.cloneNode(true);   // the table as they filled it in
    [].forEach.call(gc.querySelectorAll("input"), function(x, i){ x.parentNode.textContent = xs[i].value.trim(); }); al.innerHTML = ""; al.appendChild(gc); gt.style.display = "none"; }
  if (al && !al.dataset.slots){ al.dataset.slots = 1; al.innerHTML = '<ol class="slotans">' + xs.map(function(x, i){ return '<li><span class="mut">' + esc(x.dataset.name || ((x.classList.contains("box") ? "Box " : "Gap ") + (i + 1))) + '</span> ' + (x.value.trim() ? esc(x.value.trim()) : '<span class="none">blank</span>') + '</li>'; }).join("") + '</ol>'; }
  // a picture of the same equation with empty boxes, when the text copy is the one to type in, is left out
  if (xs.some(function(x){ return x.classList.contains("box"); })) root.querySelectorAll(".qfig img").forEach(function(im){ if (/empty (dashed )?boxes|empty box/i.test(im.alt)) im.closest(".qfig").style.display = "none"; }); }
/* circle or tick by clicking, where the paper has the student circle, cross or tick (on-figure.js "pick"):
   cells = values in the question's table (circle), words = a line of words (circle), ticks = the blank cells of a table's
   tick column, grid = boxes on a picture of a table (tick), place = anywhere on a picture (a circle or cross put there).
   The answer box keeps the choices, one a line ("19.34", "geothermal power station: Thermal", "@41.2,63.0"). */
function pickTargets(root, c){ var out = [];
  if (c.pick === "cells") root.querySelectorAll(".qtab tbody td").forEach(function(td){ var t = td.textContent.trim(); if (/^[+\-−]?\d/.test(t)) out.push({el: td, name: t}); });
  if (c.pick === "ticks") root.querySelectorAll(".qtab tbody tr").forEach(function(tr){ var b = tr.querySelector("td.blank, td.pk"); if (b) out.push({el: b, name: tr.cells[0].textContent.trim()}); });
  if (c.pick === "words") root.querySelectorAll(".qtext p").forEach(function(q){
    if (!q.querySelector(".pkw") && /^\s*[a-z]+(\s{2,}[a-z]+)+\s*$/i.test(q.textContent)) q.innerHTML = q.textContent.trim().split(/\s{2,}/).map(function(w){ return '<span class="pkw">' + esc(w) + '</span>'; }).join(" ");
    q.querySelectorAll(".pkw").forEach(function(w){ out.push({el: w, name: w.textContent}); }); });
  var seen = {}; out.forEach(function(t){ seen[t.name] = (seen[t.name] || 0) + 1; });
  // the same value twice in a table is told apart by its row and column ("+36 (glass, Mean)")
  out.forEach(function(t, i){ if (seen[t.name] > 1){ var tr = t.el.closest("tr"), tb = t.el.closest("table"), hr = tb ? tb.querySelectorAll("thead tr") : [], hd = hr[hr.length - 1], ci = t.el.cellIndex - (hd ? tr.cells.length - hd.cells.length : 0),
    rl = tr && tr.cells[0] !== t.el ? tr.cells[0].textContent.trim() : "", cl = hd && hd.cells[ci] ? hd.cells[ci].textContent.trim() : "";
    if (/^\d+$/.test(cl)) cl = "reading " + cl;
    t.name += " (" + ([rl, cl].filter(Boolean).join(", ") || "entry " + (i + 1)) + ")"; } });
  return out; }
function pickFig(root, c){ var im = [].filter.call(root.querySelectorAll(".qfig img"), function(i){ return i.getAttribute("src").indexOf(c.fig + ".webp") >= 0; })[0];
  return im ? {im: im, f: im.closest(".qfig")} : null; }
function pickify(root, p, ans, lock, ta, c){
  var v = String(ans || "").trim(), L = v ? v.split("\n") : [], mark = c.mark || (c.pick === "ticks" || c.pick === "grid" ? "tick" : "circle");
  var save = function(){ v = L.join("\n"); if (ta){ ta.value = v; ta.dispatchEvent(new Event("input", {bubbles: true})); } pickify(root, p, v, lock, ta, c); };
  if (ta) ta.classList.add("slotted"); root.classList.add("hasslots");
  var bind = function(el, name, row){ var on = L.indexOf(name) >= 0;
    el.classList.add("pk", "pk-" + mark); el.classList.toggle("on", on); el.setAttribute("aria-pressed", on); el.setAttribute("aria-label", name);
    if (lock){ el.removeAttribute("tabindex"); el.removeAttribute("role"); el.onclick = el.onkeydown = null; el.classList.add("locked"); return; }
    el.setAttribute("role", "button"); el.tabIndex = 0;
    el.onclick = function(){ var i = L.indexOf(name);
      if (i >= 0) L.splice(i, 1);
      else { if (c.one) L = []; if (row) L = L.filter(function(x){ return x.indexOf(row + ": ") !== 0; }); L.push(name); }
      save(); };
    el.onkeydown = function(e){ if (e.key === "Enter" || e.key === " "){ e.preventDefault(); el.onclick(); } }; };
  if (c.pick === "grid" || c.pick === "place"){ var g = pickFig(root, c); if (!g) return; var im = g.im, f = g.f; f.classList.add("slotfig");
    if (!im.complete){ im.addEventListener("load", function(){ requestAnimationFrame(fitPage); }, {once: true}); return; }
    // the picture to mark must be in view: if the set-up column hides it, it goes with the question asked
    var qs = f.closest(".qside"), aq = root.querySelector(".aside .qtext");
    if (!lock && qs && aq && f.getBoundingClientRect().bottom > qs.getBoundingClientRect().bottom + 1){ aq.insertBefore(f, aq.querySelector(".morecue")); }
    else if (qs && window.innerWidth >= 1000 && im.getBoundingClientRect().width < parseFloat(im.style.width) * 0.9 && f.closest(".qsplit")) f.closest(".qsplit").classList.add("figwide");
    var r = contentRect(im), fr = f.getBoundingClientRect(), X = function(x){ return r.left - fr.left + x * r.width / 100; }, Y = function(y){ return r.top - fr.top + y * r.height / 100; };
    if (c.pick === "grid") c.rows.forEach(function(rn, i){ c.cols.forEach(function(cn, j){ var name = rn + ": " + cn, b = f.querySelector('[data-pk="' + i + "-" + j + '"]');
      if (!b){ b = document.createElement("span"); b.dataset.pk = i + "-" + j; f.appendChild(b); }
      b.style.left = X(c.x[j]) + "px"; b.style.top = Y(c.y[i]) + "px"; b.style.width = (X(c.x[j + 1]) - X(c.x[j])) + "px"; b.style.height = (Y(c.y[i + 1]) - Y(c.y[i])) + "px";
      b.className = "pkbox"; bind(b, name, rn); }); });
    else { var m = f.querySelector(".pkmark"), at = /^@([\d.]+),([\d.]+)$/.exec(L[0] || "");
      im.classList.toggle("pkplace", !lock); im.onclick = lock ? null : function(e){ var rr = contentRect(im), px = 100 * (e.clientX - rr.left) / rr.width, py = 100 * (e.clientY - rr.top) / rr.height;
        if (px < 0 || py < 0 || px > 100 || py > 100) return;   // the white margin round the picture is not part of it
        L = ["@" + px.toFixed(1) + "," + py.toFixed(1)]; save(); };
      // from the keyboard: Enter puts the mark in the middle, the arrow keys move it, Delete takes it away
      if (lock){ im.removeAttribute("tabindex"); im.onkeydown = null; }
      else { im.tabIndex = 0; im.setAttribute("role", "application"); im.setAttribute("aria-label", "Place your " + (mark === "cross" ? "cross" : "circle") + " on the " + (c.what || "picture"));
        im.onkeydown = function(e){ var a0 = /^@([\d.]+),([\d.]+)$/.exec(L[0] || ""), x = a0 ? +a0[1] : 50, y = a0 ? +a0[2] : 50, d = e.shiftKey ? 0.5 : 2;
          var k = {ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d]}[e.key];
          if (k){ x = Math.max(0, Math.min(100, x + k[0])); y = Math.max(0, Math.min(100, y + k[1])); }
          else if (e.key === "Delete" || e.key === "Backspace"){ e.preventDefault(); L = []; save(); im.focus(); return; }
          else if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault(); L = ["@" + x.toFixed(1) + "," + y.toFixed(1)]; save(); im.focus(); }; }
      if (at){ if (!m){ m = document.createElement("span"); f.appendChild(m); } m.className = "pkmark pk-" + mark; m.style.left = X(+at[1]) + "px"; m.style.top = Y(+at[2]) + "px";
        var sz = c.size ? [Math.max(30, c.size[0] * r.width / 100), Math.max(30, c.size[1] * r.height / 100)] : [30, 30];
        m.style.width = sz[0] + "px"; m.style.height = sz[1] + "px"; m.style.margin = (-sz[1] / 2) + "px 0 0 " + (-sz[0] / 2) + "px"; }
      else if (m) m.remove(); } }
  else { var tq = root.querySelector(".qside .qtab"), side = tq && tq.closest(".qside"), aq2 = root.querySelector(".aside .qtext");
    if (!lock && c.pick !== "words" && tq && aq2 && tq.getBoundingClientRect().bottom > side.getBoundingClientRect().bottom - 40){ var wrap = tq.closest(".tabwrap") || tq; aq2.insertBefore(wrap, aq2.querySelector(".morecue")); }
    pickTargets(root, c).forEach(function(t){ bind(t.el, t.name); }); }
  // once committed, the answer says what was chosen, to set against the scheme
  var al = lock && root.querySelector(".ans.locked");
  if (al && !al.dataset.slots){ al.dataset.slots = 1; var verb = mark === "tick" ? "Ticked" : mark === "cross" ? "Your cross" : "Circled";
    al.innerHTML = !L.length ? '<span class="none">Nothing ' + (mark === "tick" ? "ticked" : "marked") + '.</span>'
      : c.pick === "place" ? "Your " + (mark === "cross" ? "cross" : "circle") + " is on the " + esc(c.what || "picture") + " above."
      : '<ol class="slotans">' + (c.pick === "grid" ? c.rows.map(function(rn){ return L.filter(function(x){ return x.indexOf(rn + ": ") === 0; })[0]; }).filter(Boolean)
          : pickTargets(root, c).map(function(t){ return t.name; }).filter(function(n){ return L.indexOf(n) >= 0; })).map(function(x){ return '<li><span class="mut">' + verb + '</span> ' + esc(x) + '</li>'; }).join("") + '</ol>'; } }
function slotAll(){
  if (RV && (RV.started || RV.submitted) && document.querySelector("[data-b]")) document.querySelectorAll(".ritem[data-b]").forEach(function(el){ var b = RV.B[+el.dataset.b]; if (b){ slotify(el, b.part, b.ans, RV.submitted, el.querySelector("[data-bans]")); deadLines(el); blanks(el); } });
}
// the paper's answer line ("energy = ____ J") on a part answered in its own box: the box takes the answer, so the line goes
// answer lines left in the words (beside a drawing, a list of labels, or a part done on paper) show as a neat line, never
// as typed underscores (the review, 24 Dec)
function blanks(el){ var w = document.createTreeWalker(el.querySelector(".qtext") || el, NodeFilter.SHOW_TEXT), n, l = [];
  while ((n = w.nextNode())) if (/_{3,}/.test(n.nodeValue)) l.push(n);
  l.forEach(function(n){ var f = document.createDocumentFragment(); n.nodeValue.split(/(_{3,}\.*)/).forEach(function(x){
    if (/^_{3,}/.test(x)){ var sp = document.createElement("span"); sp.className = "blank"; f.appendChild(sp); } else if (x) f.appendChild(document.createTextNode(x)); });
    n.parentNode.replaceChild(f, n); }); }
function deadLines(el){ if (el.querySelector("input.slot") || el.querySelector(".drawbox") || !el.querySelector("[data-bans]")) return;   // beside a drawing the answer lines say what to type
  el.querySelectorAll(".qtext p").forEach(function(p){ if (p.querySelector("input")) return;
    // line by line (John's check, 24 Dec: a question and its answer line in one paragraph lost the question): only the answer line goes
    var L = p.innerHTML.split(/<br\s*\/?>/i), keep = L.map(function(l){ var t = l.replace(/<[^>]+>/g, "").trim(), n = /^(\[[^\]]*\])\s*[^=\[]{0,80}=\s*_{2,}[^<]*$/.exec(t);
      return n ? n[1] : /^[^=]{0,80}=\s*_{2,}[^<]*$/.test(t) ? null : l; }).filter(function(l){ return l != null; });   // "[a given value] speed = ____ m/s" keeps the value
    if (!keep.length) p.remove(); else if (keep.length < L.length) p.innerHTML = keep.join("<br>"); }); }
function fitEqs(){
  // an equation in a scheme line wider than its box (on a phone) is set smaller, to 14 px; past that it scrolls sideways
  document.querySelectorAll("ol.ms li.mswide").forEach(function(li){ li.classList.remove("mswide"); });
  // first the line takes the full width of its row, under its tick box
  document.querySelectorAll(".ms .pt > .nobr").forEach(function(e){ var li = e.closest("li"); if (e.scrollWidth > e.clientWidth + 1 && li) li.classList.add("mswide"); });
  document.querySelectorAll(".ms .pt > .nobr").forEach(function(e){ e.style.fontSize = ""; if (e.scrollWidth > e.clientWidth + 1) fitEq(e, 14);
    e.classList.toggle("eqscroll", e.scrollWidth > e.clientWidth + 1); });
  document.querySelectorAll(".eq").forEach(function(e){ var weq = e.classList.contains("weq"), p = e.closest("p");
  if (p) p.classList.remove("weqp");
  fitEq(e, weq ? 14 : 13);
  // too long for its column even then: on laptops the formula (with its "Use the formula" line) moves to a row of its own
  // across both columns; elsewhere it takes the card's whole width
  if (e.scrollWidth > e.parentElement.clientWidth + 1 && weq){ if (e.closest(".qsplit")) liftEq(e); else if (p) p.classList.add("weqp"); fitEq(e, 14); }
  // still too long on a phone (one formula, Jan 2023 1P Q11(b)): 12 px for it alone, agreed 23 Dec, so it stays on one line
  if (weq && window.innerWidth < 760 && e.scrollWidth > e.clientWidth + 1) fitEq(e, 12);
  // past that it scrolls sideways in its own line, faded at the edge to show there is more
  e.classList.toggle("eqscroll", e.scrollWidth > e.clientWidth + 1); e.onscroll = function(){ e.classList.toggle("eqend", e.scrollLeft + e.clientWidth >= e.scrollWidth - 2); }; }); }
// shrinks an equation a little at a time until it fits its line, never below lo pixels; a nuclear equation never splits
function fitEq(e, lo){ e.style.fontSize = ""; var room = e.parentElement.clientWidth;
  for (var n = 0; n < 6 && e.scrollWidth > room + 1; n++){ var f = parseFloat(getComputedStyle(e).fontSize); if (f <= lo) break; e.style.fontSize = Math.max(lo, Math.floor(f * room / e.scrollWidth * 9.9) / 10) + "px"; } }
function liftEq(e){ var p = e.closest("p"), q = e.closest(".qsplit"); if (!p || !q || p.parentElement.classList.contains("eqrow")) return;
  if (p.textContent.trim() !== e.textContent.trim()){ var np = document.createElement("p"); np.appendChild(e); p.textContent = p.textContent.replace(/\s+$/, ""); p = np; q.parentElement.insertBefore(np, q); }
  var row = document.createElement("div"); row.className = "eqrow"; var b = p.previousElementSibling;
  if (b && b.tagName === "P" && /(use|using) (the|this) (formula|equation)s?[:.]?\s*$/i.test(b.textContent.trim())) row.appendChild(b);
  row.appendChild(p); q.parentElement.insertBefore(row, q); }
// pinned bars sit just under the page heading, whose height changes when it wraps on a phone
function fitTop(){ var t = document.querySelector(".top"); if (t) document.documentElement.style.setProperty("--toph", t.offsetHeight + "px"); }
// the timer bar keeps to one row: on a narrow window its title gives way before anything is cut
function fitTimer(){ var l = document.querySelector(".timer .lab"); if (!l) return; l.style.display = ""; l.parentElement.classList.remove("nolab");
  if (l.scrollWidth > l.clientWidth + 1){ l.style.display = "none"; l.parentElement.classList.add("nolab"); } }
function fitWork(){ document.querySelectorAll(".work").forEach(function(w){ w.classList.remove("stack"); if (w.scrollWidth > w.clientWidth + 1) w.classList.add("stack"); }); }
function fitPage(){ fitTop(); fitEqs(); fitWork(); fitTimer(); slotAll(); joinAll(); drawAll(); if (window.SLOT_ONE) SLOT_ONE(); }
window.addEventListener("resize", fitPage);
(function(){ var m = document.getElementById("main"); if (m && window.MutationObserver) new MutationObserver(function(){ requestAnimationFrame(fitPage); }).observe(m, {childList: true}); })();
// laptops: a long question moves left when the set-up leaves room; a long answer box gives up height if the question is cut;
// on moving to marking, the left column shows the question and, above all, the student's own answer; wide tables tighten
// join the boxes: the paper's picture shrinks just enough for its column never to scroll
function arrange(toMark, ready){ arrange0(toMark, ready); if (ready) roomy();
  var jq = $(".qsplit.joinleft .qside"), jim = jq && jq.querySelector(".joinfig img"), over = jq ? jq.scrollHeight - jq.clientHeight : 0;
  if (jim && over > 0) jim.style.maxHeight = Math.max(160, jim.getBoundingClientRect().height - over - 16) + "px"; }
// a set-up longer than its panel uses the space beside it (John: no scrolling to answer): first closer lines and pictures a little
// smaller, then a wider panel with two columns, then smaller pictures again, never under 60% of their size. The first that
// fits stays; where none does, the one that hides least, and the More button says so. Pictures that are measured keep their size.
var ROOM = [[""], ["snug", .85], ["snug wide"], ["snug wide two"], ["snug wide two", .85], ["snug wide two", .7], ["snug wide two", .55], ["snug wide", .7]];
function roomy(){ var q = $(".qsplit"), box = $(".fitbox"), side = $(".qside") || box && box.querySelector(".qtext"); if (!q || !side || !box || q.classList.contains("joinleft") || box.querySelector(".slotted,.opt[disabled]")) return;
  var all = ["snug", "wide", "two"]; if (window.innerWidth < 1000){ all.forEach(function(c){ q.classList.remove(c); }); return; }
  var ask = box.querySelector(".qtext"), pics = measuredNow() ? [] : [].slice.call(side.querySelectorAll(".qfig img"));
  pics.forEach(function(im){ if (im.dataset.css0 == null) im.dataset.css0 = im.style.cssText; });
  var set = function(x){ all.forEach(function(c){ q.classList.toggle(c, x[0].split(" ").indexOf(c) >= 0); });
    pics.forEach(function(im){ im.style.cssText = im.dataset.css0; }); if (q.classList.contains("snug") && !x[1]) keepShape(); if (!x[1]) return;
    pics.map(function(im){ return [im, im.getBoundingClientRect().height]; }).forEach(function(y){ y[0].style.maxHeight = Math.max(110, +y[0].dataset.h0 * .6, y[1] * x[1]) + "px"; y[0].style.width = "auto"; }); };
  var hidden = function(){ return [side, ask].reduce(function(n, e){ if (!e) return n; var h = e.scrollHeight - e.clientHeight, w = e.scrollWidth - e.clientWidth; return n + (h > 4 ? h : 0) + (w > 4 ? 2000 + w : 0); }, 0); };
  set(ROOM[0]); pics.forEach(function(im){ im.dataset.h0 = im.getBoundingClientRect().height; });
  var best = 0, least = hidden(); for (var i = 1; i < ROOM.length && least; i++){ set(ROOM[i]); var n = hidden(); if (n < least){ least = n; best = i; } }
  if (i < ROOM.length || best !== i - 1) set(ROOM[best]); fitSplit(); }
function measuredNow(){ var p = SOLO && !SOLO.lock && PART_NOW; return !!(p && p.meas); }
function arrange0(toMark, ready){
  fitEqs(); fitSplit(); keepShape();
  if (window.innerWidth >= 1000){
    document.querySelectorAll(".qsplit .qtab").forEach(function(t){ if (t.scrollWidth > t.parentElement.clientWidth + 1) t.classList.add("tight"); });
    var jl = !!$(".qsplit.joinleft"), qs = $(".qside"), aq = jl ? null : $(".fitbox>.qtext:not(.moved)");   // join the boxes: the question stays beside its picture
    document.querySelectorAll(".pickfigs.n1 img").forEach(function(im){ var w = parseFloat(im.style.width) || im.naturalWidth, room = im.closest(".qtext").clientWidth - 16;
      if (w < room * 0.7){ im.style.width = Math.min(room, w * 2) + "px"; im.style.maxWidth = "none"; } });
    if (ready && qs && aq && aq.scrollHeight > aq.clientHeight + 2 && qs.scrollHeight + aq.scrollHeight + 16 <= parseFloat(getComputedStyle(qs).maxHeight)){ aq.classList.add("moved"); qs.appendChild(aq); }
    // still cut: its pictures go to the foot of the set-up if they fit there
    aq = jl ? null : $(".fitbox>.qtext");
    if (ready && qs && aq && aq.scrollHeight > aq.clientHeight + 2) [].slice.call(aq.querySelectorAll(".qfig:not(.slotfig)")).forEach(function(f){
      var spare = parseFloat(getComputedStyle(qs).maxHeight) - qs.scrollHeight - 16, im = f.querySelector("img");
      if (spare >= Math.min(220, f.offsetHeight)){ qs.appendChild(f); if (im){ im.style.maxHeight = (spare - 60) + "px"; im.style.width = "auto"; } } });
    var lt = $(".fitbox>textarea[data-long]");
    if (ready && aq && lt && aq.scrollHeight > aq.clientHeight + 2) lt.removeAttribute("data-long");
    // then the empty answer box gives up rows (to 3), so the question and its given values are never hidden behind it
    var ta = $(".fitbox>textarea.ans:not(.slotted)"); if (ta && !ta.dataset.rows0) ta.dataset.rows0 = ta.rows;
    while (ready && aq && ta && +ta.rows > 3 && aq.scrollHeight > aq.clientHeight + 2) ta.rows = +ta.rows - 1;
    // still cut, beside a formula row: the given values in square brackets join the formula there
    var er = $(".eqrow:not(.figrow)");
    if (ready && aq && er && aq.scrollHeight > aq.clientHeight + 2) [].slice.call(aq.querySelectorAll(":scope > p")).forEach(function(x){ if (/^\s*\[[^\]]+\]\s*$/.test(x.textContent)) er.appendChild(x); });
    // then set-up lines before the command word ("Each trapped atom has a mass...") move out of the question box
    var cw = aq && aq.parentElement.dataset.cmd || "";
    if (ready && aq && qs && cw && aq.scrollHeight > aq.clientHeight + 2){ var ps = [].slice.call(aq.querySelectorAll(":scope > p")), ci = -1;
      ps.forEach(function(x, i){ if (ci < 0 && x.textContent.trim().toLowerCase().indexOf(cw.toLowerCase()) === 0) ci = i; });
      // above a formula row they lead into it, as on the paper; otherwise they end the set-up
      ps.slice(0, Math.max(0, ci)).forEach(function(x){ if (er) er.insertBefore(x, er.firstChild); else { var jg = qs.querySelector(".qfig.joinfig"); if (jg) jg.parentNode.insertBefore(x, jg); else (qs.querySelector(".qtext:last-of-type") || qs).appendChild(x); } }); }
    // and an answer line ("temperature = ____ K") goes under the answer box, where the answer is written
    if (ready && aq && ta && aq.scrollHeight > aq.clientHeight + 2) [].slice.call(aq.querySelectorAll(":scope > p")).forEach(function(x){ if (/=\s*(_{2,}|…{2,}|\.{4,})/.test(x.textContent) && !x.querySelector("input")){ x.classList.add("ansline"); ta.parentElement.insertBefore(x, ta.nextSibling); } });
    fitSplit();
    if (ta && ta.dataset.rows0) while (+ta.rows < +ta.dataset.rows0 && aq.scrollHeight <= aq.clientHeight){ ta.rows = +ta.rows + 1; if (aq.scrollHeight > aq.clientHeight + 2){ ta.rows = +ta.rows - 1; break; } }
    var q = $(".qside [data-check=question]"), mine = $(".qside .mine");
    if (toMark && qs && q){ var top0 = qs.getBoundingClientRect().top - qs.scrollTop, t = q.getBoundingClientRect().top - top0 - 24;
      if (mine) t = Math.max(t, mine.getBoundingClientRect().bottom - top0 + 24 - qs.clientHeight);
      // a picture marked on (a circle or cross placed) stays in view from its top
      var sf = qs.querySelector(".slotfig"); if (sf && sf.querySelector(".pkmark")) t = Math.min(t, sf.getBoundingClientRect().top - top0 - 12);
      qs.scrollTop = Math.max(0, t); }
  }
  if (window.SLOT_ONE) window.SLOT_ONE();   // typing boxes follow their picture if it moved or resized
  moreCue();
}
// the two columns fill the window below the title, so nothing on the page itself needs scrolling
function fitSplit(){ var q = $(".qsplit"), w = $(".wrap"); if (w) w.classList.toggle("fit", !!q); if (q) q.style.setProperty("--qtop", Math.max(0, q.getBoundingClientRect().top + window.scrollY) + "px"); }
// a column or question box with more below fades at its foot until scrolled to the end, so cut-off text never looks finished,
// with a small arrow pinned at its foot that scrolls on and goes once the end is reached (a fade alone is easy to miss)
var DOWN = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
function moreCue(){
  document.querySelectorAll(".qside,.fitbox>.qtext,.fitbox>.opts").forEach(function(e){
    if (window.innerWidth < 1000) return;
    var cue = [].filter.call(e.children, function(c){ return c.classList.contains("morecue"); })[0];
    if (!cue){ cue = document.createElement("div"); cue.className = "morecue";
      cue.innerHTML = '<button type="button">More' + DOWN + '</button>';
      cue.firstChild.addEventListener("click", function(){ e.scrollBy({top: Math.round(e.clientHeight * 0.7), behavior: "smooth"}); }); }
    e.appendChild(cue);   // kept last, after anything moved in
    // more = the last real content ends below the box's visible foot
    var set = function(){ var last = cue.previousElementSibling, r = e.getBoundingClientRect();
      // and not when 40px or less is left to scroll: the cue would sit on the last line (a graph's axis label) rather than point to more
      e.classList.toggle("more", !!last && last.getBoundingClientRect().bottom > r.bottom - (parseFloat(getComputedStyle(e).paddingBottom) || 0) + 2 && e.scrollHeight - e.clientHeight - e.scrollTop > 14); };
    if (!e._cue){ e._cue = 1; e.addEventListener("scroll", set, {passive: true}); }
    set();
  });
}
window.addEventListener("resize", function(){ fitSplit(); roomy(); moreCue(); });
// save an exam result and note the star's stage before and after, so the result can show what changed
window.COSMOS_SAVE_EXAM = saveExam;
function saveExam(s, st, r){
  var now = window.COSMOS_STAR_NOW;
  st.was = now ? now(s.id) : null; saveResult(r); st.now = now ? now(s.id) : null;
}
function progressHTML(s, st){
  if (!st.now) return "";
  var up = st.was && st.was.word !== st.now.word;
  return '<p class="prog">' + ic(st.now.icon || "star") + '<span>' + esc(s.name) + ': ' + (up ? esc(st.was.word) + ' → <b>' + esc(st.now.word) + '</b>' : '<b>' + esc(st.now.word) + '</b>') +
    (st.now.due ? ' · next review ' + esc(st.now.due) : '') + '</span></p>';
}
// one exam question marked: its reason worked out and saved (or an old one cleared once it is answered right)
var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function dayWords(t){ var d = new Date(t); return DAYS[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()]; }   // "Fri 11 Dec"
// a reattempt, once the part is marked: the answer given last time, under this time's
function oldAnswer(p, b){ if (!(b.done || b.auto || b.blank) || p.opts.length || !RV) return ""; askOld(); var o = answerBefore(p.id, RV.sit); if (!o) return "";
  return '<div class="oldans"><div class="k">Your answer last time · ' + esc(dayWords(o.t)) + '</div><p>' + esc(o.text).replace(/\n/g, "<br>") + '</p></div>'; }
/* WRITTEN ANSWERS KEPT (John, 26 Dec: "the site can save written answers"): lk-answers {part id: [{t, who, sit, text}]},
   newest last, the last 2 per part and student, text up to 1,500 characters; written parts only. Only the student's own
   pages read it (a reattempt shows last time's answer once marked); never the teacher view. Format agreed with the hub thread. */
function answersAll(){ try { return JSON.parse(localStorage.getItem("lk-answers")) || {}; } catch (e) { return {}; } }
function keepAnswer0(p, text, sit, t){ return keepAnswer(p, text, sit, t); }
function keepAnswer(p, text, sit, t){ text = String(text || "").trim(); if (!text || p.opts.length) return;
  var all = answersAll(), w = whoNow() || "", l = (all[p.id] || []).concat({t: t || Date.now(), who: w, sit: sit || "", text: text.slice(0, 1500)});
  var mine = l.filter(function(x){ return (x.who || "") === w; }).slice(-2); all[p.id] = l.filter(function(x){ return (x.who || "") !== w; }).concat(mine);
  try { localStorage.setItem("lk-answers", JSON.stringify(all)); } catch (e) {} }
/* signed in, older answers aren't loaded when the site opens: a reattempt asks the hub for them once and draws them when they come */
var OLD_ASKED = false;
function askOld(){ if (OLD_ASKED || !RV || !RV.test || !TEST || TEST.kind !== "redo" || !(window.COSMOS_HUB && COSMOS_HUB.answers)) return; OLD_ASKED = true;
  var ids = RV.B.filter(function(b){ return !b.part.opts.length; }).map(function(b){ return b.part.id; }).slice(0, 80); if (!ids.length) return;
  try { COSMOS_HUB.answers(ids, RV.started || Date.now(), function(ok){ if (ok && RV && RV.submitted) keepScroll(renderReviewResults); }); } catch (e) {} }
function answerBefore(pid, sit){ var w = whoNow() || ""; return (answersAll()[pid] || []).filter(function(x){ return (x.who || "") === w && (!sit || x.sit !== sit); }).pop() || null; }
function partWhy1(p, s, st){ return partWhy(p, s, st); }
function partWhy(p, s, st){ flagMarked(p.id, s.id, p.opts.length ? (st.pick === p.key ? p.marks : 0) : st.join ? (st.jres || {}).got || 0 : marksFor(p, st.ticks), p.marks); partWhy0(p, s, st); }
function partWhy0(p, s, st){ if (lostMarks(p, st.pick, st.ticks, st.done || st.committed && p.opts.length, false)) lostPut([{part: p.id, star: s.id, why: siteWhy(p, st.pick, st.fin), by: "site"}]);
  else if (lostOf(p.id)) lostPut([{part: p.id, star: s.id, why: "", by: "site"}]); }
function partWhyHTML(p, s, st){ if (!lostMarks(p, st.pick, st.ticks, st.done || st.committed && p.opts.length, false)) return ""; var x = lostOf(p.id); return whyHTML(p.id, x ? x.why : "", null, s.id); }
function partClick(e, s, pid){
  var again = pid.slice(-AGAIN.length) === AGAIN, base = again ? pid.slice(0, -AGAIN.length) : pid, t;
  if ((t = e.target.closest("[data-again]"))){ e.preventDefault(); var all = nnAll(), k = nnKey(t.dataset.again); all[k] = (all[k] || 0) + 1;
    try { localStorage.setItem("lk-nn", JSON.stringify(all)); } catch (x) {}
    delete EX[t.dataset.again + AGAIN]; PART_KEY = ""; var to = t.getAttribute("href");
    if (location.hash === to) renderPart(s, t.dataset.again + AGAIN); else location.hash = to.slice(1); window.scrollTo(0, 0); return; }
  var p = partsOf(s.id).filter(function(x){ return x.id === base; })[0], st = exState(pid);
  if (!p) return;
  if (again){ if (!(p.nn && p.nn.length)) return; p = againPart(p); }
  // a retry is practice: nothing is saved, flagged or kept (John, 28 Dec)
  var saveExam = again ? function(){} : window.COSMOS_SAVE_EXAM, keepAnswer = again ? function(){} : keepAnswer0, partWhy = again ? function(){} : partWhy1;
  if ((t = e.target.closest("[data-pick]"))){ st.pick = t.dataset.pick; renderPart(s, pid); return; }
  if (e.target.closest("[data-commit]")){
    var ta = $("[data-ans]"); if (ta) st.ans = ta.value; var fi = $("[data-fin]"); if (fi) st.fin = fi.value;
    /* nothing written: the mark scheme doesn't just open. Asking for it is no marks, and no points can be claimed after */
    var gave = e.target.closest("[data-gave]"), empty = !p.opts.length && !p.join && !onPaper(p) && nothingTyped(p, st);
    if (empty && !gave){ var ac = e.target.closest(".acts"), nt = ac && ac.querySelector(".small"); if (nt && !ac.querySelector("[data-gave]")){ nt.textContent = "Nothing written yet."; nt.insertAdjacentHTML("afterend", '<button class="btn" data-commit data-gave>I don\'t know</button>'); } if (ta || fi) (ta || fi).focus(); return; }
    st.committed = true; keepAnswer(p, st.ans, "");
    if (empty){ st.done = true; st.ticks = {}; saveExam(s, st, {star: s.id, kind: "Exam question", part: pid, got: 0, of: p.marks, date: today(), auto: false, ans: ansOf(p, st.pick, st.fin)}); partWhy(p, s, st); renderPart(s, pid); return; } if (p.opts.length || p.join || !nothingTyped(p, st) && !(onPaper(p) && !soloTools(p))) worked(p.marks, false, again);
    if (p.ans && finalRight(p, st.fin)){
      st.auto = st.done = true; p.ms.forEach(function(m, i){ if (isPoint(p, i)) st.ticks[i] = true; });
      saveExam(s, st, {star: s.id, kind: "Exam question", part: pid, got: p.marks, of: p.marks, date: today(), auto: true, ans: ansOf(p, null, st.fin)});
    }
    if (p.join){ var jr = joinMark(p, joinGet(p, st)); st.jres = jr; st.ticks = jr.ticks; st.done = true;
      saveExam(s, st, {star: s.id, kind: "Exam question", part: pid, got: jr.got, of: p.marks, date: today(), auto: true}); partWhy(p, s, st); }
    if (p.opts.length){ var ok = st.pick === p.key; saveExam(s, st, {star: s.id, kind: "Exam question", part: pid, got: ok ? p.marks : 0, of: p.marks, date: today(), auto: true, ans: ansOf(p, st.pick)}); }
    if (p.opts.length || st.auto) partWhy(p, s, st);
    renderPart(s, pid); return;
  }
  if (e.target.closest("[data-guided]")){ setGuided(!getGuided()); renderPart(s, pid); return; }
  if (e.target.closest("[data-claim]")){ if (p.ans && p.ans.ecf && finTyped(st)) st.claim = true; renderPart(s, pid); return; }
  if ((t = e.target.closest("[data-tick]"))){ if (+t.dataset.tick === ansPoint(p) && ansLocked(p, st)) return; st.ticks[t.dataset.tick] = !st.ticks[t.dataset.tick]; st.sure = false; renderPart(s, pid); return; }
  if (e.target.closest("[data-recheck]")){ st.sure = false; renderPart(s, pid); return; }
  if ((t = e.target.closest("[data-done]")) && !t.hasAttribute("data-sure") && nothingTyped(p, st) && marksFor(p, st.ticks) > 0){ st.sure = true; renderPart(s, pid); return; }
  if ((t = e.target.closest("[data-done]"))){
    st.done = true; var got = marksFor(p, st.ticks), pen = t.hasAttribute("data-sure") || onPaper(p) && !soloTools(p); if (pen || !nothingTyped(p, st)) worked(p.marks, pen, again);
    saveExam(s, st, {star: s.id, kind: "Exam question", part: pid, got: got, of: p.marks, date: today(), auto: false, ans: ansOf(p, st.pick, st.fin)}); partWhy(p, s, st); renderPart(s, pid); return;
  }
  if (e.target.closest("[data-savefix]")){ st.fixSaved = true; var el = $("#fixsaved"); if (el) el.textContent = "Saved."; return; }
}

/* ---------- Topic review (timed) ---------- */
// Section A: one of our own questions per spec point (multiple choice, typed or calculation), auto-marked.
// Section B: released exam parts, about as many marks again, one star after another. timed at the real papers' rate (examMins), plus extra time.
// The clock stops at Submit; marking is never timed (John, 16 Dec). The timer can be paused (the questions hide) or
// turned off (John, 23 Dec); time running out doesn't end the test: answers first given after it are marked so.
var RV = null, RVS = {};   // the test on screen; the topic review and the paper keep their own, so leaving one never loses the other
function extraTime(){ try { var p = JSON.parse(localStorage.getItem("lk-profile")) || {}; return !!p.extra; } catch (e) { return false; } }
// extra time as a fraction: the profile's own amount when it has one (extraPct), else 25%
function extraPct(){ try { var p = JSON.parse(localStorage.getItem("lk-profile")) || {}; return p.extra ? (+p.extraPct > 0 ? +p.extraPct : 25) : 0; } catch (e) { return 0; } }
function setExtra(pct){ try { var p = JSON.parse(localStorage.getItem("lk-profile")) || {}; p.extra = pct > 0; if (pct > 0) p.extraPct = pct; localStorage.setItem("lk-profile", JSON.stringify(p)); } catch (e) {} }
/* Topic review (John, 26 Dec: 55 to 70 minutes is a full exam, not a review): about 40 minutes, so 33 to 36 marks
   (36 marks is 40 minutes at the papers' rate), never under 30 so the estimated grade still works. About a third
   quick questions, at least one per star; the rest exam parts, one per star first, then chosen so the marks by kind
   of question stay close to the topic's released questions (the same kinds as tools/topic/paper-mix.js). */
var REVIEW_MARKS = 36, REVIEW_MIN = 33; window.COSMOS_REVIEW_MARKS = REVIEW_MARKS;
function partKind(p){ var c = String(p.cmd || "").toLowerCase(), t = p.type || "";
  if (/calculation/.test(t) || /^(calculate|show)/.test(c)) return "calc";
  if (/^complete/.test(c)) return "complete";
  if (/graph|data/.test(t)) return "data";
  if (/^(describe|explain|discuss)/.test(c)) return "explain";
  return "short"; }
function buildReview(){
  var A = [], quick = [];
  S.forEach(function(s){ var pts = shuffle(s.pts.slice()), first = true;
    pts.forEach(function(pt){
      var c = Q.items.filter(function(it){ return it.spec === pt.id && it.use.indexOf("check") >= 0 && /^(mcq|typed|numeric)$/.test(it.type); });
      if (!c.length) return;
      var it = c[Math.floor(Math.random() * c.length)], vi = it.variants ? Math.floor(Math.random() * it.variants.length) : 0;
      (first ? A : quick).push({item: it, vi: vi, order: it.options ? shuffle(it.options.map(function(_, i){ return i; })) : null, resp: null, star: s.id}); first = false;
    }); });
  quick = shuffle(quick);
  while (A.length < Math.round(REVIEW_MARKS / 3) && quick.length) A.push(quick.shift());
  // back in topic order, as before
  var at = {}; S.forEach(function(s, k){ s.pts.forEach(function(pt, n){ at[pt.id] = k * 1000 + n; }); });
  A.sort(function(a, b){ return at[a.item.spec] - at[b.item.spec]; });
  var aim = REVIEW_MARKS - A.length, B = [], bMarks = 0, all = [], want = {}, tot = 0, got = {};
  S.forEach(function(s){ partsOf(s.id).forEach(function(p){ all.push(p); want[partKind(p)] = (want[partKind(p)] || 0) + p.marks; tot += p.marks; }); });
  var pool = {}; S.forEach(function(s){ pool[s.id] = shuffle(partsOf(s.id).filter(function(p){ return p.marks <= 4 && !onPaper(p); })); });
  function take(p, sid){ B.push({part: p, ans: "", pick: null, ticks: {}, done: false}); bMarks += p.marks; got[partKind(p)] = (got[partKind(p)] || 0) + p.marks;
    pool[sid].splice(pool[sid].indexOf(p), 1); }
  // one part per star first, the kind furthest below the topic's share
  function short(k, m){ return (want[k] || 0) / tot * (bMarks + m) - (got[k] || 0); }
  shuffle(S.slice()).forEach(function(s){ if (bMarks >= aim) return;
    var c = pool[s.id].filter(function(p){ return bMarks + p.marks <= aim; }).sort(function(a, b){ return short(partKind(b), b.marks) - short(partKind(a), a.marks); })[0];
    if (c) take(c, s.id); });
  // then fill, keeping the stars level and the kinds close to the topic's mix
  for (var guard = 0; bMarks < aim && guard < 60; guard++){
    var best = null, bs = -1e9;
    S.forEach(function(s){ var n = B.filter(function(b){ return b.part.star === s.id; }).length;
      pool[s.id].forEach(function(p){ if (bMarks + p.marks > aim) return; var sc = short(partKind(p), p.marks) - n * 0.6 + Math.random() * 0.3; if (sc > bs){ bs = sc; best = [p, s.id]; } }); });
    if (!best) break; take(best[0], best[1]);
  }
  var total = A.length + bMarks;
  // a topic with too few short parts: top up with quick questions so the review never falls under REVIEW_MIN
  while (total < REVIEW_MIN && quick.length){ A.push(quick.shift()); total++; }
  A.sort(function(a, b){ return at[a.item.spec] - at[b.item.spec]; });
  return {A: A, B: B, total: total, mins: examMins(total), started: null, endAt: null, submitted: false, timer: null};
}
// whole minutes, rounded up (the student pages show the same: a 36-mark paper with 25% is 45 minutes)
/* Exam time (John, 24 Dec): a whole paper gets its real time (Paper 1P 2 hours for 110 marks, Paper 2P 1 hour 15 minutes
   for 70 marks, the same on every series since 2019 and on the R papers); a paper or test we make, and the topic review,
   get the real papers' rate: 120 minutes for 110 marks. Extra time goes on top. */
var MIN_PER_MARK = 120 / 110; window.COSMOS_MIN_PER_MARK = MIN_PER_MARK;
function examMins(total, id){ var pp = /-(1|2)P-/.exec(id || ""); return pp && !/^TEST-/.test(id) && WHOLE ? (pp[1] === "1" ? 120 : 75) : Math.ceil(total * MIN_PER_MARK - 1e-9); }
function reviewSecs(){ return Math.ceil(RV.mins * (1 + extraPct() / 100) - 1e-9) * 60; }
function fmt(sec){ sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ":" + ("0" + sec % 60).slice(-2); }
function renderReviewIntro(){
  if (!RV || RV.submitted) RV = RVS.review = buildReview();
  var x = extraTime();
  $("#main").innerHTML = '<div class="headrow"><div class="grow">' + back("map", "Topic map") + '<h1 class="title">Topic review: ' + esc(TOPIC) + '</h1><div class="pts">All ' + S.length + ' stars · timed</div></div></div>' +
    '<section class="box rintro"><div class="stats"><div class="stat"><b>' + RV.A.length + '</b><span>quick questions</span></div><div class="stat"><b>' + RV.B.length + '</b><span>real exam question parts</span></div><div class="stat"><b>' + RV.total + '</b><span>marks</span></div><div class="stat"><b>' + Math.round(reviewSecs() / 60) + '</b><span>minutes</span></div></div>' +
    '<p>Timed at the real papers\u2019 rate. No hints. You can pause the timer or turn it off. Afterwards you mark your written answers, with no clock.</p>' +
    xtLabel(x) + '<div class="acts"><button class="btn main" data-start>Start the review</button></div></section>';
}
function aItemHTML(a, k, lock){
  var it = a.item, v = M.variantOf ? M.variantOf(it, a.vi) : (it.variants ? it.variants[a.vi] : {});
  var h = '<div class="ritem" data-a="' + k + '"><div class="rn">' + (k + 1) + '</div><div class="rb">' + (lock ? afterTag("a", k) : '') + '<p class="q">' + rich(M.fill(it.stem, v)) + '</p>';
  if (it.type === "mcq"){
    h += '<div class="opts">' + a.order.map(function(oi){ var o = it.options[oi], on = a.resp === oi, cls = on ? " on" : "", mk = "";
      if (lock){ if (o.ok){ cls += " right"; mk = ic("tick"); } else if (on){ cls += " wrong"; mk = ic("cross"); } }
      return '<button class="opt' + cls + '" data-aopt="' + oi + '"' + (lock ? " disabled" : "") + '><span>' + rich(M.fill(o.t, v)) + '</span>' + mk + '</button>'; }).join("") + '</div>';
  } else if (it.type === "typed"){
    h += '<input class="tx" data-atext value="' + esc(a.resp || "") + '"' + (lock ? " disabled" : "") + ' autocomplete="off" aria-label="Your answer">';
  } else {
    var u = it.unit && it.unit.show ? '<span class="unit">' + esc(M.fill(it.unit.show, v)) + '</span>' : '';
    h += '<div class="inrow"><input class="tx num" data-anum inputmode="decimal" value="' + esc((a.resp && a.resp.value) || "") + '"' + (lock ? " disabled" : "") + ' autocomplete="off" aria-label="Your answer">' + u + '</div>';
  }
  if (lock){ var r = a.res; h += '<p class="fb ' + (r.ok ? "ok" : "no") + '">' + ic(r.ok ? "tick" : "cross") + (r.ok ? "Right. " : "Not this time. ") + rich(M.fill(r.why || it.feedback || "", v)) + '</p>'; }
  return h + '</div></div>';
}
function bItemHTML(b, k, lock){
  var p = b.part, paper = RV.kind === "paper";
  var fl = lock && RV.lostSaved ? flagBtn(p.id, p.star, p.opts.length ? (b.pick === p.key ? p.marks : 0) : marksFor(p, b.ticks || {}), p.marks) : "",
      mk = function(){ var x = fl && b.done ? {flag: fl} : null; if (x) fl = ""; return markAttrs(markingHTML(p, b, x), k); };
  var h = '<div class="ritem' + (paper ? " ppart" : "") + '" data-b="' + k + '"><div class="rn">' + (paper ? esc(p.label.replace(/^\d+/, "")) : RV.A.length + k + 1) + '</div><div class="rb">' + (lock ? afterTag("b", k) : '') +
    (paper ? '<div class="src">' + p.marks + ' mark' + (p.marks > 1 ? "s" : "") + '</div>' + (b.stem ? '<div class="stem">' + para(b.stem) + '</div>' : '')
           : '<div class="src">' + esc(p.paper) + ' · Q' + esc(p.label) + ' · ' + p.marks + ' mark' + (p.marks > 1 ? "s" : "") + '</div>' + contextHTML(p)) +
    '<div class="qtext" data-check="question">' + para(p.ans ? p.text.replace(/\n+[^\n]*=\s*_{2,}[^\n]*$/, "") : p.text) + '</div>' + optDrawHTML(b, k, lock);
  if (p.opts.length){
    h += '<div class="opts">' + p.opts.map(function(o){ var on = b.pick === o[0], cls = on ? " on" : "", mk = "";
      if (lock){ if (o[0] === p.key){ cls += " right"; mk = ic("tick"); } else if (on){ cls += " wrong"; mk = ic("cross"); } }
      return '<button class="opt' + cls + '" data-bopt="' + o[0] + '"' + (lock ? " disabled" : "") + '><b>' + o[0] + '</b><span>' + rich(o[1]) + '</span>' + mk + '</button>'; }).join("") + '</div>';
  } else if (p.join){
    if (lock) h += '<div class="marking">' + mk() + '</div>';
  } else if (onPaper(p)){
    var dr = drawFor(p), line = dr && /=\s*_{2,}/.test(String((p.print || {}).text || ""));
    h += (dr ? drawHTML(p, dr, lock) + (line ? (lock ? (String(b.ans || "").trim() ? '<div class="ans locked">' + esc(b.ans) + '</div>' : '<p class="fb">Not answered</p>')
        : '<textarea class="ans" data-bans rows="2" aria-label="Your answer">' + esc(b.ans || "") + '</textarea>') : '') : '<div class="ans locked onpp"><span class="none">' + (lock ? 'Answered on paper' : 'Answer on paper') + '</span></div>') +
      (lock ? '<div class="marking">' + mk() + '</div>' : '');
  } else if (!lock){
    h += '<textarea class="ans" data-bans rows="' + Math.min(8, 2 + p.marks * 2) + '" aria-label="' + (p.ans ? "Your working" : "Your answer") + '">' + esc(b.ans) + '</textarea>' + finalHTML(p, b, false).replace("data-fin", "data-bfin").replace('id="fin"', 'id="fin' + k + '"').replace('for="fin"', 'for="fin' + k + '"');
  } else {
    h += (String(b.ans || "").trim() || !String(b.fin || "").trim() ? '<div class="ans locked">' + highlight(b.ans, p) + '</div>' : '') + finalHTML(p, b, true) +
      (b.blank || (b.auto && !String(b.ans || "").trim() && !String(b.fin || "").trim()) ? '<p class="fb">Not answered</p>' : b.auto ? '<p class="fb ok">' + ic("tick") + 'Right: full marks</p>' : '') +
      '<div class="marking">' + mk() + '</div>';
  }
  // a written part: shown while it is marked, so it is seen before Done moves on (the review, 24 Dec)
  // no "Reason for lost marks" row in papers, tests or topic reviews (John, 26 Dec: it only makes sense question by question,
  // and at the end of a paper it is a chore); the website still keeps the reasons it can work out itself (lostSaveAll), and
  // the marked results say where the marks went by type of question (marksByType)
  // reattempt questions (John, 26 Dec): once marked, last time's marks beside this time's
  var pv = lock && RV.test && TESTDEF && TESTDEF.prev && TESTDEF.prev[p.id];
  if (pv && (b.done || b.auto || b.blank || p.opts.length && b.pick)) h += '<p class="lastmk">Last time ' + pv[0] + ' out of ' + pv[1] + ', now ' + (p.opts.length ? (b.pick === p.key ? p.marks : 0) : marksFor(p, b.ticks || {})) + ' out of ' + p.marks + '</p>' + oldAnswer(p, b);
  if (fl) h += '<div class="flagrow">' + fl + '</div>';
  return h + '</div></div>';
}
function timerBar(){
  var b = RV.paused ? '<button class="btn main" data-resume>Resume</button>' : '<button class="btn" data-pause title="Pause the timer" aria-label="Pause">' + ic("pause") + '<span class="w">Pause</span></button>';
  return '<div class="timer" id="timer"><span class="lab">' + esc(RV.kind === "paper" ? RV.title : "Topic review") + '</span>' +
    (RV.off ? '<span class="clock off">Timer off</span><button class="btn" data-toff>Timer on</button>'
            : '<span class="clock" id="clock"></span>' + b + '<button class="btn" data-toff title="Turn the timer off" aria-label="Timer off">' + ic("clock") + '<span class="w">Timer off</span></button>') +
    '<button class="btn done" data-submit>Submit</button></div>';
}
function testBody(){
  if (RV.kind === "paper") return paperBody(false);
  return '<h2 class="sec">Section A: quick questions</h2>' + RV.A.map(function(a, k){ return aItemHTML(a, k, false); }).join("") +
    '<h2 class="sec">Section B: exam questions</h2>' + RV.B.map(function(b, k){ return bItemHTML(b, k, false); }).join("");
}
// exam conditions while a paper is sat: calculator and equation sheet only; no specification, no star pages in the nav
function examMode(on){ document.body.classList.toggle("paper-on", !!on); document.body.classList.toggle("scheme-held", !!PG.whole && schemeHeld());
  var d = document.getElementById("ltDrawer"), t = d && d.querySelector('[data-tool="2"][aria-selected=true]');
  if (on && t && window.LKT) LKT.close(); }
function renderReviewTest(){
  examMode(RV.kind === "paper"); pcase(true);
  $("#main").innerHTML = timerBar() + (RV.paused ? '<section class="box paused"><h2>Paused</h2><p>The questions are hidden until you resume. The clock has stopped.</p></section>' : testBody());
  tick(); keepPaper();
}
// seconds left, allowing for time spent paused; below zero once time is up
function leftSecs(){ var now = RV.paused ? RV.pausedAt : Date.now(); return (RV.endAt + RV.pauseMs - now) / 1000; }
function tick(){
  if (!RV || RV.submitted) return;
  var left = leftSecs(), c = $("#clock");
  if (left <= 0 && !RV.over){ readReview(); RV.over = true; RV.inTime = answeredNow(); keepPaper(); }
  if (c){ c.innerHTML = left > 0 ? fmt(left) + '<span class="w"> left</span>' : '<span class="w">Time\'s up </span>+' + fmt(-left) + '<span class="ph"> over</span>'; c.classList.toggle("up", left <= 0); }
  fitTimer();
  clearTimeout(RV.timer); if (!RV.paused) RV.timer = setTimeout(tick, 500);
}
// which answers have something in them: at time-up this marks the later ones as given after time
function answeredNow(){
  return {a: RV.A.map(function(a){ return !!(a.resp != null && a.resp !== "" && !(a.resp.value === "")); }),
          b: RV.B.map(function(b){ return !!(b.pick || String(b.ans || "").trim() || String(b.fin || "").trim()); })};
}
function afterTime(kind, k){ if (!RV.inTime || RV.everOff) return false; var now = answeredNow(); return now[kind][k] && !RV.inTime[kind][k]; }
function afterTag(kind, k){ return afterTime(kind, k) ? '<span class="late">' + ic("clock") + 'Answered after time</span>' : ''; }
function readReview(){
  document.querySelectorAll("[data-a]").forEach(function(el){ var a = RV.A[+el.dataset.a], t;
    if ((t = el.querySelector("[data-atext]"))) a.resp = t.value;
    if ((t = el.querySelector("[data-anum]"))) a.resp = {value: t.value}; });
  document.querySelectorAll("[data-b]").forEach(function(el){ var b = RV.B[+el.dataset.b], t = el.querySelector("[data-bans]"), f = el.querySelector("[data-bfin]"); if (t) b.ans = t.value; if (f) b.fin = f.value; });
}
// a part with something in it: an option, typed words or numbers, or a drawing on its diagram
function triedPart(b){ var p = b.part; if (p.opts.length) return !!b.pick; if (p.join) return joinGet(p, b).length > 0; if (String(b.ans || "").trim() || String(b.fin || "").trim()) return true;
  return drawFor(p) ? drawGet(drawId(p)).length > 0 : false; }
// parts answered only on paper can't be seen, so they are left out (the check, 24 Dec: the count missed blank drawing parts)
function unanswered(){ return RV.A.filter(function(a){ return a.resp == null || a.resp === "" || (a.resp && a.resp.value === ""); }).length +
  RV.B.filter(function(b){ return !(onPaper(b.part) && !drawFor(b.part)) && !triedPart(b); }).length; }
/* A paper with nothing answered is never graded and never saved; one with fewer than half its marks answered keeps its
   marks for the key ideas but has no grade and doesn't count in the average exam grade (coordinator, 24 Dec; ours: the
   half rule, easy to undo). Parts done on paper count as answered once a mark is ticked for them. */
function triedMarks(){ return RV.B.reduce(function(n, b){ var p = b.part; return n + (triedPart(b) || (onPaper(p) && !drawFor(p) && marksFor(p, b.ticks) > 0) ? p.marks : 0); }, 0); }
function tooFew(of){ return RV.kind === "paper" && triedMarks() * 2 < of; }
function submitReview(){
  if (RV.paused){ RV.pauseMs += Date.now() - RV.pausedAt; RV.paused = false; }
  if (!RV.paused) readReview(); clearTimeout(RV.timer); RV.submitted = true; RV.took = Math.round((Date.now() - RV.started - RV.pauseMs) / 1000);
  RV.A.forEach(function(a){ a.res = a.resp == null || a.resp === "" ? {ok: false, why: ""} : M.markItem(a.item, a.vi, a.resp); });
  RV.B.forEach(function(b){ var p = b.part; if (p.join && joinGet(p, b).length){ var jr = joinMark(p, joinGet(p, b)); b.jres = jr; b.ticks = jr.ticks; b.done = true; } });
  RV.B.forEach(function(b){ var p = b.part; if (p.ans && finalRight(p, b.fin)){ b.auto = b.done = true; p.ms.forEach(function(m, i){ if (isPoint(p, i)) b.ticks[i] = true; }); } });
  // nothing written: no marks, and nothing to mark
  // a diagram part answered on screen counts as blank when nothing was drawn (the check, 24 Dec: blank drawing parts counted in "to go")
  RV.B.forEach(function(b){ var p = b.part; if (!p.opts.length && (!onPaper(p) || drawFor(p)) && !b.done && !triedPart(b)) b.auto = b.done = b.blank = true; });
  keepPaper(); renderReviewResults(); window.scrollTo(0, 0);
}
function reviewScore(){
  var by = {}; S.forEach(function(s){ by[s.id] = {got: 0, of: 0, open: 0}; });
  RV.A.forEach(function(a){ by[a.star].of += 1; if (a.res.ok) by[a.star].got += 1; });
  RV.B.forEach(function(b){ var p = b.part, r = by[p.star] || (by[p.star] = {got: 0, of: 0, open: 0}); r.of += p.marks;   // a whole paper's parts come from every topic
    if (p.opts.length){ if (b.pick === p.key) r.got += p.marks; }
    else if (b.done) r.got += marksFor(p, b.ticks);
    else r.open += 1; });
  return by;
}
/* Where the marks went (John, 26 Dec: after a paper the website says where the marks went by type of question, so the
   student needn't work it out). The bank's question types in plain words (our groups), the most marks lost first. */
var TYPE_WORD = {"calculation": "Calculations", "recall or definition": "Recall and definitions", "explanation (1 to 4 marks)": "Explanations", "explanation": "Explanations",
  "extended response": "Long answers", "experimental method": "Practical work", "graph or data reading": "Graphs and data", "deduce and conclude": "Graphs and data",
  "sketch or draw": "Drawing and diagrams", "multiple choice": "Multiple choice"};
var LONG_TYPES = /^(extended response|explanation|explanation \(1 to 4 marks\)|experimental method|deduce and conclude)$/;   // long answers = written answers of 4+ marks, as in Make a test (test-maker.js)
function marksByType(){
  var by = {}, add = function(w, got, of){ var r = by[w] = by[w] || [0, 0]; r[0] += got; r[1] += of; };
  (RV.A || []).forEach(function(a){ add("Quick questions", a.res && a.res.ok ? 1 : 0, 1); });
  RV.B.forEach(function(b){ var p = b.part; add(p.marks >= 4 && LONG_TYPES.test(p.type || "") ? "Long answers" : p.type === "extended response" ? "Explanations" : TYPE_WORD[p.type] || "Other questions", p.opts.length ? (b.pick === p.key ? p.marks : 0) : marksFor(p, b.ticks || {}), p.marks); });
  var l = Object.keys(by).map(function(w){ return [w, by[w][0], by[w][1]]; }).sort(function(a, b){ return (b[2] - b[1]) - (a[2] - a[1]) || b[2] - a[2]; });
  if (l.length < 2) return "";
  var lost = l.filter(function(x){ return x[2] > x[1]; }), most = lost.slice(0, 2).map(function(x){ return x[0].toLowerCase(); });
  return '<h2 class="rsub">Where the marks went</h2>' + (most.length ? '<p>You lost the most marks on ' + most.join(" and ") + '.</p>' : '<p>Full marks on every type of question.</p>') +
    '<table class="rtab"><thead><tr><th>Type of question</th><th>Marks</th><th>Score</th></tr></thead><tbody>' + l.map(function(x){ var pc = Math.round(100 * x[1] / x[2]);
      return '<tr><td>' + esc(x[0]) + '</td><td><b>' + x[1] + '</b> of ' + x[2] + '</td><td><span class="bar"><i style="width:' + pc + '%"></i></span>' + pc + '%</td></tr>'; }).join("") + '</tbody></table>';
}
function reviewEmpty(){ return !triedMarks() && !RV.A.some(function(a){ return !(a.resp == null || a.resp === "" || a.resp.value === ""); }); }
function saveReview(by){ var t = Date.now(); lostSaveAll(); S.forEach(function(s){ if (by[s.id].of) saveResult({star: s.id, t: t, kind: "Topic review", got: by[s.id].got, of: by[s.id].of, date: today()}); }); }
function renderReviewResults(){
  examMode(false); pcase(false);
  var by = reviewScore(), got = 0, of = 0, open = 0;
  Object.keys(by).forEach(function(k){ got += by[k].got; of += by[k].of; open += by[k].open; });
  var rows = S.map(function(s){ var r = by[s.id], pc = r.of ? Math.round(100 * r.got / r.of) : 0;
    return '<tr><td><a href="#' + s.id + '">' + esc(s.name) + '</a></td><td><b>' + r.got + '</b> of ' + r.of + '</td><td><span class="bar"><i style="width:' + pc + '%"></i></span>' + pc + '%' + (r.open ? ' <span class="small">(' + r.open + ' to mark)</span>' : '') + '</td></tr>'; }).join("");
  if (RV.kind === "paper"){ renderPaperResults(got, of, open); return; }
  // marked to the end: saved by itself, as a paper is; with nothing answered there is nothing to save
  var none = reviewEmpty(); if (!open && !RV.saved){ if (!none) saveReview(by); RV.saved = true; keepPaper(); }
  var h = '<div class="headrow"><div class="grow">' + back("map", "Topic map") + '<h1 class="title">Topic review: your results</h1><div class="pts">' + timeLine() + '</div></div></div>' +
    '<section class="box"><div class="stats"><div class="stat"><b>' + got + ' / ' + of + '</b><span>marks' + (open ? ' so far' : '') + '</span></div>' + (open ? '<div class="stat"><b>' + open + '</b><span>written answers to mark</span></div>' : '<div class="stat"><b>' + (of ? Math.round(100 * got / of) : 0) + '%</b><span>of the marks</span></div>') + '</div>' +
    (open ? '<p>The clock has stopped.</p><div class="acts"><button class="btn main" data-firstmark>Start marking</button></div>' : '') +
    '<table class="rtab"><thead><tr><th>Star</th><th>Marks</th><th>Score</th></tr></thead><tbody>' + rows + '</tbody></table>' + (open ? '' : marksByType()) +
    (open ? '' : '<p role="status">' + (none ? 'No answers, so nothing is saved' : 'Saved to My results') + '</p>') + '</section>' +
    '<h2 class="sec">Section A: quick questions</h2>' + RV.A.map(function(a, k){ return aItemHTML(a, k, true); }).join("") +
    '<h2 class="sec">Section B: exam questions</h2>' + RV.B.map(function(b, k){ return bItemHTML(b, k, true); }).join("") +
    endBox(open, '<b>' + got + ' / ' + of + '</b> marks');
  $("#main").innerHTML = h;
}
// how the clock went, in one line: "Took 31:20 of 45:00", plus "paused", "timer off" or "4:10 over time"
function timeLine(){
  var t = "Took " + fmt(RV.took) + " of " + fmt(reviewSecs()), x = [];
  if (RV.everOff) x.push("untimed"); else if (RV.everPaused) x.push("paused");
  if (RV.over && !RV.everOff) x.push(RV.took > reviewSecs() ? fmt(RV.took - reviewSecs()) + " over time" : "over time");
  return t + (x.length ? " · " + x.join(" · ") : "");
}
function reviewClick(e){
  var t;
  if (e.target.closest("[data-extra]")){ setExtra(+e.target.closest("[data-extra]").dataset.extra); if (RV && RV.kind === "paper") renderPaperIntro(); else renderReviewIntro(); return; }
  if (e.target.closest("[data-ready]") && !e.target.closest("[data-start]")){ readyCard(); return; }
  if (e.target.closest("[data-start]")){ var rc = document.getElementById("readyCard"); if (rc) rc.classList.remove("open"); RV.started = Date.now(); RV.endAt = RV.started + reviewSecs() * 1000; RV.pauseMs = 0; if (RV.test && TEST.untimed) RV.off = RV.everOff = true; renderReviewTest(); window.scrollTo(0, 0); return; }
  if (e.target.closest("[data-gwhy]")){ RV.why = !RV.why; keepScroll(renderReviewResults); return; }
  if ((t = e.target.closest("[data-submit]"))){   // parts left unanswered: a card says how many before it is handed in (John, 25 Dec)
    readReview(); var left = unanswered();
    if (!left || RV.kind !== "paper" && t.hasAttribute("data-sure")){ submitReview(); return; }
    if (RV.kind !== "paper"){ t.setAttribute("data-sure", ""); t.textContent = "Submit with " + left + " not answered"; return; }
    var of = RV.B.reduce(function(n, b){ return n + b.part.marks; }, 0), tm = triedMarks();
    if (RV.over && !RV.everOff && tm * 10 >= of){ submitReview(); return; }   // time ran out: blanks score 0, no question
    finishCard(left, tm, of); return; }
  if (!RV) return;
  if (!RV.submitted && RV.started){
    if (e.target.closest("[data-pause]")){ readReview(); RV.paused = true; RV.everPaused = true; RV.pausedAt = Date.now(); RV.pauseY = scrollY; clearTimeout(RV.timer); keepScroll(renderReviewTest); return; }
    if (e.target.closest("[data-resume]")){ RV.pauseMs += Date.now() - RV.pausedAt; RV.paused = false; renderReviewTest(); requestAnimationFrame(function(){ scrollTo(0, RV.pauseY || 0); instAll(); }); return; }   // back where you were
    if (e.target.closest("[data-toff]")){ if (RV.paused){ RV.pauseMs += Date.now() - RV.pausedAt; RV.paused = false; } readReview(); RV.off = !RV.off; if (RV.off) RV.everOff = true; keepScroll(renderReviewTest); return; }
  }
  if (!RV.submitted){
    if ((t = e.target.closest("[data-aopt]"))){ readReview(); var a = RV.A[+t.closest("[data-a]").dataset.a]; a.resp = +t.dataset.aopt; keepPaper(); t.closest(".opts").querySelectorAll(".opt").forEach(function(b){ b.classList.toggle("on", b === t); }); return; }
    if ((t = e.target.closest("[data-bopt]"))){ var b = RV.B[+t.closest("[data-b]").dataset.b]; b.pick = t.dataset.bopt; keepPaper(); t.closest(".opts").querySelectorAll(".opt").forEach(function(x){ x.classList.toggle("on", x === t); }); return; }
    return;
  }
  if (RV && RV.viewOnly && e.target.closest("[data-btick],[data-brecheck],[data-bdone]")) return;   // a marked paper opened again is to look at
  if ((t = e.target.closest("[data-bclaim]"))){ var cb = RV.B[+t.dataset.bclaim]; if (cb.part.ans && cb.part.ans.ecf && finTyped(cb)) cb.claim = true; keepScroll(renderReviewResults); return; }
  if ((t = e.target.closest("[data-btick]"))){ var kv = t.dataset.btick.split(":"), bb = RV.B[+kv[0]]; if (+kv[1] === ansPoint(bb.part) && ansLocked(bb.part, bb)) return; bb.ticks[kv[1]] = !bb.ticks[kv[1]]; bb.sure = false; keepScroll(renderReviewResults); return; }
  if ((t = e.target.closest("[data-brecheck]"))){ RV.B[+t.dataset.brecheck].sure = false; keepScroll(renderReviewResults); return; }
  if ((t = e.target.closest("[data-bdone]"))){ var bd = RV.B[+t.dataset.bdone];
    if (!t.hasAttribute("data-sure") && nothingTyped(bd.part, bd) && marksFor(bd.part, bd.ticks) > 0){ bd.sure = true; keepScroll(renderReviewResults); return; }
    bd.done = true; keepScroll(renderReviewResults);
    var pen = t.hasAttribute("data-sure") || onPaper(bd.part) && !drawFor(bd.part) && marksFor(bd.part, bd.ticks) > 0; if (pen || !nothingTyped(bd.part, bd) && !onPaper(bd.part)) worked(bd.part.marks, pen);
    // Done moves on to the next part to mark (the check, 24 Dec: marking was one long page); the last one brings the result into view
    var nx = nextToMark(+t.dataset.bdone);
    if (nx < 0) window.scrollTo(0, 0); else toMark(nx);
    return; }
  if ((t = e.target.closest("[data-firstmark]"))){ toMark(nextToMark(-1)); return; }
  if ((t = e.target.closest("[data-goto-b]"))){ e.preventDefault(); var it = document.querySelector('.ritem[data-b="' + t.dataset.gotoB + '"]'); if (it) it.scrollIntoView({behavior: "smooth", block: "start"}); return; }
  if (e.target.closest("[data-totop]")){ window.scrollTo({top: 0, behavior: "smooth"}); return; }
  if (e.target.closest("[data-guided-r]")){ setGuided(!getGuided()); keepScroll(renderReviewResults); return; }
  if (e.target.closest("[data-ragain]")){ RV = RVS.review = null; renderReviewIntro(); window.scrollTo(0, 0); return; }
}
/* ---------- papers (John, 23 Dec): whole exam questions, 30+ marks, timed, with an estimated grade ---------- */
var WHOLE = PG.whole && window.COSMOS_WHOLE;   // topic/paper.html: one whole released paper (papers/<id>.js)
var TEST = PG.test || null, TESTDEF = null;   // topic/test.html: a test made to order (test-maker.js)
function testParts(){ var da = route() === "4SD0"; return EXAM.filter(function(p){ return !(da && (p.pp === "2P" || p.po)); }); }
function doneBefore(){ var ids = {}; try { Object.keys(localStorage).forEach(function(k){ if (!/^lk-[a-z]+-results$/.test(k)) return;
  (JSON.parse(LK_JOIN(localStorage.getItem(k))) || []).forEach(function(r){ if (r.part) ids[r.part] = 1; (r.parts || []).forEach(function(x){ ids[x[0]] = 1; }); }); }); } catch (e) {}
  return function(id){ return !!ids[id]; }; }
/* What this student has done before, for My weak spots and Reattempt questions (John, 26 Dec): per exam part its worst
   share of marks and its latest marks [got, of, t]; per key idea the marks lost and available (exam questions and Star
   checks); and the parts flagged "Come back to this" and not yet cleared. */
function pastMarks(){
  var rows = [], star = {}, worst = {}, last = {}, w = whoNow() || "";
  try { Object.keys(localStorage).forEach(function(k){ if (/^lk-[a-z]+-results$/.test(k)) rows = rows.concat(JSON.parse(LK_JOIN(localStorage.getItem(k))) || []); }); } catch (e) {}
  try { var sid = typeof siteId === "function" && siteId(); if (sid) rows = rows.concat(siteResults(sid)); } catch (e) {}
  function add(id, st, got, of, t){ if (!of) return; if (st){ var x = star[st] = star[st] || [0, 0]; x[0] += of - got; x[1] += of; }
    if (id && /^IG-PH-/.test(id)){ if (worst[id] == null || got / of < worst[id]) worst[id] = got / of;
      var l = last[id]; if (!l || (t || 0) >= l[2]) last[id] = l && l[2] === t ? [l[0] + got, l[1] + of, t] : [got, of, t || 0]; } }   // a paper saves a part in its website-marked or self-marked row, never both
  rows.forEach(function(r){ if (r.notes || / TEST-\S*-notes /.test((r.part || "") + " ")) return; if (r.parts && r.parts.length) r.parts.forEach(function(x){ add(x[0], r.star, x[1], x[2], r.t); });
    else if (/^IG-PH-/.test(r.part || "")) add(r.part, r.star, r.got, r.of, r.t); else if (/Star check|Quick check/.test(r.kind || "")) add(null, r.star, r.got, r.of); });
  var flag = {}; flagAll().forEach(function(x){ if ((x.who || "") === w && !x.done) flag[x.part] = 1; });
  return {star: star, worst: worst, last: last, flag: flag};
}
/* My weak spots: a part flagged or answered under half marks counts most, then the share of marks lost on its key idea. A
   question with nothing to go on scores 0 and comes last. Reattempt questions: only questions with a part that lost marks
   before, or is flagged (focus.only). (Our weights.) */
function weakFocus(){ var M = pastMarks();
  return function(g){ return g.parts.reduce(function(a, p){ var st = M.star[p.star];
    return a + (M.flag[p.id] ? 3 : 0) + (M.worst[p.id] != null && M.worst[p.id] < 0.5 ? 2 : 0) + (st ? p.marks * st[0] / st[1] / 2 : 0); }, 0); }; }
function redoFocus(){ var M = pastMarks(), f = function(g){ return g.parts.reduce(function(a, p){ var l = M.last[p.id]; return a + (M.flag[p.id] ? 2 : 0) + (l && l[0] < l[1] ? 1 + (l[1] - l[0]) / l[1] : 0); }, 0); };
  f.only = true; f.last = M.last; return f; }
function paperDef(){
  if (TEST){ if (!TESTDEF){ var TK = "lk-test-" + TEST.key, kept = null; try { kept = JSON.parse(localStorage.getItem(TK)); } catch (e) {}
      var b = kept && kept.qs ? kept : CosmosTest.build(testParts(), TEST.marks, TEST.seed, onPaper, /^set[a-z0-9]{6}$/.test(TEST.seed) ? function(){ return false; } : doneBefore(), TEST.not, TEST.kind === "weak" ? weakFocus() : TEST.kind === "redo" ? redoFocus() : TEST.kind === "challenge" ? CosmosTest.hard() : null, TEST.type || "");
      // a seed like "setab12cd" is a test a teacher set for a class (set-work.js): the same questions for everyone, whatever each has done before
      // reattempt: last time's marks for each part, kept with the test, so they are still last time's once this one is saved
      if (!kept && TEST.kind === "redo"){ var L = pastMarks().last; b.prev = {}; b.qs.forEach(function(q){ Object.keys(L).forEach(function(id){ if (id.replace(/(Q\d+).*/, "$1") === q) b.prev[id] = L[id].slice(0, 2); }); }); }
      if (!kept && b.qs.length) try { localStorage.setItem(TK, JSON.stringify({qs: b.qs, skip: b.skip, marks: b.marks, aimed: b.aimed, prev: b.prev})); } catch (e) {}   // the same address reopens the same test
      TESTDEF = {id: "TEST-" + TEST.key, name: PG.name, qs: b.qs, skip: b.skip, marks: b.marks, aimed: b.aimed || 0, prev: b.prev || {}, whole: true, test: true}; }
    return TESTDEF.qs.length ? TESTDEF : null; }
  if (WHOLE) return {id: WHOLE.id, name: WHOLE.name, qs: WHOLE.qs, skip: [], marks: WHOLE.marks, whole: true};
  return (window.COSMOS_PAPERS || []).filter(function(d){ return d.slug === SLUG; })[0]; }
var ROMAN = {i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8};
// "5(c)(ii)" sorts after "5(c)(i)" and before "5(d)"
function labelKey(l){ return (String(l).match(/\(([a-z]+)\)/g) || []).map(function(x, i){ x = x.slice(1, -1); return i === 0 ? ("0" + (x.charCodeAt(0) - 96)).slice(-2) : ("0" + (ROMAN[x] || 0)).slice(-2); }).join("."); }
function buildPaper(){
  var d = paperDef(), all = d.test ? testParts() : d.whole ? EXAM : [].concat.apply([], S.map(function(s){ return partsOf(s.id); })), B = [], qs = [];
  d.qs.forEach(function(q, n){
    var ps = all.filter(function(p){ return p.id.replace(/(Q\d+).*/, "$1") === q && (d.skip || []).indexOf(p.id) < 0; }).sort(function(a, b){ return labelKey(a.label) < labelKey(b.label) ? -1 : 1; });
    var seen = [], first = B.length;
    ps.forEach(function(p){
      // each part shows only the set-up it adds; earlier parts are above it on the paper (and their answers are not given)
      var add = String(p.stem || "").split(/\n{2,}/).filter(function(x){ return x.trim() && seen.indexOf(x) < 0; });
      seen = seen.concat(add);
      B.push({part: p, ans: "", pick: null, ticks: {}, done: false, stem: add.join("\n\n"), q: n});
    });
    qs.push({n: n + 1, from: ps[0].paper, marks: ps.reduce(function(a, p){ return a + p.marks; }, 0), first: first});
  });
  var total = B.reduce(function(a, b){ return a + b.part.marks; }, 0);
  if (total !== d.marks) console.warn("papers.js says " + d.marks + " marks for " + d.id + "; its parts add up to " + total);
  return {kind: "paper", whole: !!d.whole, test: !!d.test, id: d.id, title: d.name, A: [], B: B, qs: qs, total: total, mins: examMins(total, d.id), started: null, endAt: null, submitted: false, timer: null};
}
// extra time: set only in the student's menu (None, 25%, 50% or Other), kept in lk-profile; a start page says what it is
// (ours, 26 Dec: one control for one job; the minutes above already include it)
function xtLabel(){ var x = extraPct(); return '<p class="xtline">Extra time: ' + (x ? x + '%' : 'none') + '</p>'; }
/* Before a paper or test starts (John, 24 Dec): what to have ready. Paper only when parts are answered on paper; a ruler
   and pencil when something is drawn or measured; a protractor only when an angle is measured; the website's own
   calculator and equation sheet open from here. The same centred card as the rest of the site: no ×, it closes on
   Cancel, Esc or a click outside. */
function kitFor(){
  // each part's own words only (a stem's method or an equipment list doesn't count); "You may draw a diagram" is optional
  var ps = RV.B.map(function(b){ return b.part; }), own = function(p){ return String((p.print || {}).text || p.text || "").replace(/you (may|can) draw a diagram[^.]*\.?/gi, ""); };
  var paper = ps.filter(function(p){ return onPaper(p) && !drawFor(p); }).length;
  var draw = ps.some(function(p){ var t = own(p); return /\b(draw|plot|sketch)\b/i.test(t) || /\bmeasure\b[^.?]*\b(diagram|length|distance|angle|line|on the)\b/i.test(t); });
  var prot = ps.some(function(p){ var t = own(p); return /\bmeasure\b[^.?]*\bangle\b|\bangle\b[^.?]*\bmeasure\b|(use|with) a protractor/i.test(t); });
  return {paper: paper, draw: draw, prot: prot};
}
var KITSEEN = false;   // the card shows once a sitting; after a tool is opened from it, Start starts
function closeKit(m, back){ m.classList.remove("open"); var b = back && document.querySelector("#main [data-ready]"); if (b) b.focus(); }
function readyCard(){
  if (window.LKT && LKT.close) LKT.close();
  var k = kitFor(), m = document.getElementById("readyCard"), L = [];
  if (k.paper) L.push('<li><b>Paper</b><span>for the ' + (k.paper === 1 ? 'one part' : k.paper + ' parts') + ' you draw or write on paper, then mark with the mark scheme</span></li>');
  L.push('<li><b>A pen or pencil' + (k.draw ? ', and a ruler' : '') + '</b></li>');

  var sh = sheetParts().length;
  if (sh) L.push('<li><b>The diagrams, printed</b><span>optional: you can draw on them on screen</span><a class="btn" href="' + location.pathname + location.search + '#sheet" target="_blank" rel="noopener">Print the diagrams</a></li>');
  L.push('<li><b>The calculator, equation sheet, ruler and protractor</b><span>are on the page, beside every question</span></li>');
  if (!m){ m = document.createElement("div"); m.id = "readyCard"; m.className = "modal"; document.body.appendChild(m);
    m.addEventListener("click", function(e){ var t = e.target.closest("[data-kit]");
      if (t){ KITSEEN = true; closeKit(m, false); if (window.LKT) LKT.open(+t.dataset.kit); var b = document.querySelector("#main [data-ready]"); if (b) b.setAttribute("data-start", ""); return; }
      if (e.target === m || e.target.closest("[data-kit-cancel]")) closeKit(m, true); });
    document.addEventListener("keydown", function(e){ if (!m.classList.contains("open")) return;
      if (e.key === "Escape") closeKit(m, true);
      if (e.key === "Tab"){ var f = [].slice.call(m.querySelectorAll("button")), i = f.indexOf(document.activeElement);   // focus stays in the card
        e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); } }); }
  m.innerHTML = '<div class="mbox kitbox" role="dialog" aria-modal="true" aria-labelledby="kitT"><div class="mbody"><h2 id="kitT">You will need</h2><ul class="kit">' + L.join("") + '</ul></div>' +
    '<div class="mfoot"><button class="btn" data-kit-cancel>Cancel</button><button class="btn main" data-start>' + (RV.test ? 'Start the test' : 'Start the paper') + '</button></div></div>';
  m.classList.add("open"); m.querySelector("[data-start]").focus();
}
/* What a made test is and what its grade does (John, 26 Dec): every kind shows an estimated grade on screen when timed and
   30 marks or more; a fair paper without notes is recorded, a weak spots paper without notes only if the student adds it,
   and a paper with notes, or of questions reattempted, never. */
function testIntro(){
  var k = TEST.kind || "fair", ty = TEST.type, plain = k === "fair" && !TEST.notes && !ty, gr = CosmosTest.grade() && RV.total >= GRADED && (plain || !TEST.untimed), aim = TESTDEF && TESTDEF.aimed * 2 < RV.total;
  var what = k === "weak" ? 'Built from the questions and key ideas where you have lost the most marks' + (aim ? '. You haven\u2019t answered enough questions yet for it to aim well, so some of it is a fair mix.' : '.')
    : k === "redo" ? 'Questions you lost marks on before, or flagged to come back to. After marking, each part shows last time\u2019s marks beside this time\u2019s.'
    : k === "challenge" ? 'The hardest questions on these topics, going by the examiners\u2019 reports.' : '';
  var notes = TEST.notes ? 'Each question has its notes, which open above it if you want them.' : '';
  var end = !gr ? 'It ends with your marks and percentage' + (plain ? '.' : ', and doesn\u2019t count in your average exam grade.')
    : plain ? 'A test of ' + GRADED + ' marks or more ends with an estimated grade as well as your marks and percentage.'
    : TEST.notes ? 'It ends with your marks, percentage and an estimated grade. Your marks are saved; the grade isn\u2019t, because you have the notes.'
    : k === "redo" ? 'It ends with your marks, percentage and an estimated grade. Your marks are saved; the grade isn\u2019t, because you have seen these mark schemes.'
    : k === "challenge" ? 'It ends with your marks, percentage and an estimated grade. Your marks are saved; the grade isn\u2019t, because a real paper isn\u2019t all hard questions.'
    : ty ? 'It ends with your marks, percentage and an estimated grade. Your marks are saved; the grade isn\u2019t, because a real paper has every type of question.'
    : 'It ends with your marks, percentage and an estimated grade, which you can add to your record.';
  return (what || notes ? '<p>' + [what, notes].filter(Boolean).join(" ") + '</p>' : '') + '<p>' + end + '</p>';
}
function renderPaperIntro(){
  examMode(false); pcase(false);
  if (!RV || RV.submitted) RV = RVS.paper = buildPaper();
  var x = extraTime();
  $("#main").innerHTML = '<div class="headrow"><div class="grow">' + back("map", "Topic map") + '<h1 class="title">' + esc(RV.title) + '</h1><div class="pts">' + (RV.test ? RV.qs.length + ' exam questions · ' + (TEST.untimed ? 'untimed' : 'timed') : RV.whole ? 'The whole paper · timed' : RV.qs.length + ' questions from past papers · timed') + '</div></div></div>' +
    '<section class="box rintro"><div class="stats"><div class="stat"><b>' + RV.qs.length + '</b><span>exam questions</span></div><div class="stat"><b>' + RV.total + '</b><span>marks</span></div>' + (RV.test && TEST.untimed ? '' : '<div class="stat"><b>' + Math.round(reviewSecs() / 60) + '</b><span>minutes' + (x ? ', with your extra time' : '') + '</span></div>') + '' +
    '' + '</div>' +   // parts done on paper are named in "You will need" (the check, 24 Dec: a count here was hard to follow)
    (RV.test && TEST.untimed ? '<p>No clock. You mark the written answers yourself afterwards.</p>'
      : '<p>' + (RV.whole && !RV.test ? 'Timed as in the real exam.' : 'Timed at the real papers\u2019 rate.') + ' You can pause the timer or turn it off. Afterwards you mark your written answers, with no clock.</p>') +
    (RV.test ? testIntro()
      : '<p>A paper of ' + GRADED + ' marks or more ends with an estimated grade as well as your marks and percentage.</p>') +
    (RV.test && TEST.untimed ? '' : xtLabel(x)) + '<div class="acts"><button class="btn main" data-ready>' + (RV.test ? 'Start the test' : 'Start the paper') + '</button></div></section>';
}
// the next part still to mark after part k, going round to the start
function nextToMark(k){ var open = function(b){ return !b.done && !b.auto && !b.part.opts.length; };
  for (var i = k + 1; i < RV.B.length; i++) if (open(RV.B[i])) return i;
  for (i = 0; i < k; i++) if (open(RV.B[i])) return i; return -1; }
function toMark(k){ var it = k < 0 ? null : document.querySelector('.ritem[data-b="' + k + '"]'); if (!it) return;
  var go = function(){ var el = document.querySelector('.ritem[data-b="' + k + '"]'); if (!el) return; var bar = document.querySelector(".topbar, header"), off = bar && getComputedStyle(bar).position !== "static" ? bar.getBoundingClientRect().height + 12 : 12;
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - off); };
  // pictures above it can still be loading after the page is redrawn, so it is lined up again as they arrive
  go(); var n = 0, iv = setInterval(function(){ go(); if (++n > 6) stop(); }, 120);
  function stop(){ clearInterval(iv); ["wheel", "touchstart", "keydown"].forEach(function(ev){ removeEventListener(ev, stop); }); }
  ["wheel", "touchstart", "keydown"].forEach(function(ev){ addEventListener(ev, stop, {passive: true}); }); }
function paperBody(lock){
  return RV.qs.map(function(q){
    var nt = openNotes(q.n - 1), on = nt && (RV.notes || {})[q.n];
    var h = '<h2 class="sec">Question ' + q.n + '<span class="qfrom">' + esc(q.from) + ' · ' + q.marks + (q.marks === 1 ? ' mark' : ' marks') + '</span>' +
      (nt ? '<button class="btn sm pnbtn" data-pnotes="' + q.n + '" aria-expanded="' + !!on + '">' + ic("book") + '<span>Notes</span></button>' : '') + '</h2>' +
      (nt ? '<div class="pnotes" id="pnotes' + q.n + '" data-stars="' + esc(nt.join(" ")) + '"' + (on ? '' : ' hidden') + '></div>' : '');
    RV.B.forEach(function(b, k){ if (b.q === q.n - 1) h += bItemHTML(b, k, lock); });
    return h; }).join("");
}
/* Notes on (John, 26 Dec, "open paper", on a fair paper or my weak spots): the notes for a question beside it, if the student wants them. The key ideas its parts use, found in
   our topic notes (mockups/student/notes, drawn by notes-page.js), each section as it is on the notes page. */
function openNotes(i){ if (!(RV.test && TEST && TEST.notes && window.NotesPage && window.COSMOS_TOPIC_NOTES)) return null;
  var want = []; RV.B.forEach(function(b){ if (b.q === i) [b.part.star].concat(b.part.also || []).forEach(function(x){ if (x && want.indexOf(x) < 0 && noteTopic(x)) want.push(x); }); });
  return want.length ? want : null; }
function noteTopic(star){ var N = window.COSMOS_TOPIC_NOTES || {}; for (var t in N) if (N[t].sections.some(function(s){ return s.star === star; })) return +t; return 0; }
var NOTE_HTML = {};
function noteSection(star){ var t = noteTopic(star); if (!t) return "";
  if (!NOTE_HTML[t]){ var d = document.createElement("div"); d.innerHTML = NotesPage.page(t, route()).html; NOTE_HTML[t] = d; }
  var s = NOTE_HTML[t].querySelector('section[id="' + star + '"]'); return s ? s.outerHTML : ""; }
function fillNotes(box){ if (box.shadowRoot) return;
  box.attachShadow({mode: "open"}).innerHTML = '<link rel="stylesheet" href="' + new URL("../../student/notes/notes.css", document.baseURI).href + '"><div class="inside"><main>' + box.dataset.stars.split(" ").map(noteSection).join("") + '</main></div>'; }
document.addEventListener("click", function(e){ var bt = e.target.closest && e.target.closest("[data-pnotes]"); if (!bt) return;
  var n = +bt.dataset.pnotes, box = document.getElementById("pnotes" + n), on = bt.getAttribute("aria-expanded") !== "true";
  RV.notes = RV.notes || {}; RV.notes[n] = on; bt.setAttribute("aria-expanded", on); if (box){ box.hidden = !on; if (on) fillNotes(box); } });
new MutationObserver(function(){ document.querySelectorAll(".pnotes:not([hidden])").forEach(fillNotes); }).observe(document.getElementById("main") || document.body, {childList: true, subtree: true});
// the estimated grade: the student's percentage against Pearson's boundaries averaged as percentages (grade-boundaries.js)
function gradeTable(){ var G = window.COSMOS_GRADES || {}; return route() === "4SD0" ? G["4SD0"] : G["4PH1"]; }
// each grade's lowest mark on this paper: the averaged percentage of its total, rounded up
function gradeMarks(of){ var g = gradeTable(); return g ? g.pct.map(function(x){ return Math.ceil(x * of / 100 - 1e-9); }) : []; }
function gradeFor(got, of){ var g = gradeTable(), m = gradeMarks(of); if (!g) return null; for (var i = 0; i < g.grades.length; i++) if (got >= m[i]) return g.grades[i]; return "U"; }
function selfMarked(){ return RV.B.filter(function(b){ return !b.part.opts.length && !b.auto; }).length; }
function gradeWhy(){
  var g = gradeTable(), dsa = route() === "4SD0", m = gradeMarks(RV.total);
  return '<div class="gwhy"><p>Each grade starts at the percentage where it started in Pearson\'s published grade boundaries, averaged over the ' + g.series.length + ' exam series we use from ' + esc(g.series[0]) + ' to ' + esc(g.series[g.series.length - 1]) + '. ' + (dsa ? 'The same series are used for Physics and for Double Award; Physics series from November 2021 to January 2023 are left out, as their boundaries were much lower while grading returned to normal after the pandemic. ' : 'Series from November 2021 to January 2023 are left out: their boundaries were much lower while grading returned to normal after the pandemic. ') + ' On this paper of ' + RV.total + ' marks, that gives these lowest marks for each grade.' +
    (dsa ? ' Double Award grades come from the biology, chemistry and physics papers together, so this is the grade you would get if your other two sciences went the same way.' : ' A real grade comes from both papers, 1P and 2P, and from where Pearson sets the boundaries that year.') +
    (RV.whole && !RV.test ? ' This is one real paper, so treat the grade as a guide to that paper only.' : ' Questions picked from different papers are not one real paper, so treat the grade as a guide.') + '</p>' +
    '<ul class="gtab" aria-label="Lowest mark for each grade on this paper">' + g.grades.map(function(x, i){ return '<li><b>' + esc(x) + '</b><span>from ' + m[i] + ' marks</span></li>'; }).join("") + '</ul></div>';
}
// the foot of a marked paper or topic review: the parts still to mark, each a link, or the result with the way on
function endBox(open, line){
  if (open){ var left = RV.B.map(function(b, k){ return b.done || b.auto || b.part.opts.length ? null : '<a href="#" data-goto-b="' + k + '">' + esc(RV.kind === "paper" ? "Question " + (b.q + 1) + b.part.label.replace(/^\d+/, "") : "Question " + (RV.A.length + k + 1)) + '</a>'; }).filter(Boolean);
    return '<section class="box endbox"><h2>' + open + ' still to mark</h2><p class="left">' + left.join("") + '</p></section>'; }
  return '<section class="box endbox"><h2>Marking finished</h2><p>' + line + '</p><div class="acts"><button class="btn" data-totop>See your result</button>' + (RV.kind !== "paper" ? '<button class="btn" data-ragain>Start another review</button>' : '') + ('<a class="btn main" href="' + (RV.whole ? homeHref() : '#map') + '">' + (RV.whole ? 'Back' : 'Back to ' + esc(TOPIC)) + '</a>') + '</div></section>';
}
function renderPaperResults(got, of, open){
  var pc = of ? Math.round(100 * got / of) : 0, sm = selfMarked(), flags = [];
  if (RV.everOff) flags.push("Untimed"); else if (RV.everPaused) flags.push("Paused");
  if (RV.over && !RV.everOff) flags.push("Over time");
  var none = !triedMarks(), few = !none && tooFew(of);
  // my weak spots, reattempt questions or notes on (John, 26 Dec): the grade shows on screen, when timed, and isn't recorded,
  // except a weak spots paper without notes that the student adds to their record (onRecord)
  var kind = RV.test && TEST ? TEST.kind || "fair" : "fair", notes = !!(RV.test && TEST && TEST.notes), ty = RV.test && TEST && TEST.type || "", unrec = kind !== "fair" || notes || !!ty;
  var nog = RV.test && !(window.CosmosTest && CosmosTest.grade()) || unrec && RV.everOff || of < GRADED || (!open && (none || few));   // a grade only from GRADED marks (John, 23 Dec)
  var gr = open || nog ? '' : gradeFor(got, of);
  var gbox = nog ? '' : open ? '<div class="stat"><b>–</b><span>grade, once you have marked your answers</span></div>'
    : '<div class="stat grade"><b>' + esc(gr) + '</b><span>estimated grade</span>' + (flags.length || sm ? '<span class="gflags">' + flags.concat(sm ? ['you marked ' + sm + ' of ' + RV.B.length + ' parts yourself'] : []).map(function(f){ return '<span>' + esc(f) + '</span>'; }).join("") + '</span>' : '') + '</div>';
  if (!open && !RV.saved){ if (!none){ savePaper(); lostSaveAll(); } RV.saved = true; keepPaper(); }
  var h = '<div class="headrow"><div class="grow">' + back("map", "Topic map") + '<h1 class="title">' + esc(RV.title) + (/:/.test(RV.title) ? ' · your results' : ': your results') + '</h1><div class="pts">' + timeLine() + '</div></div></div>' +
    '<section class="box">' + (none && !open ? '' : '<div class="stats"><div class="stat"><b>' + got + ' / ' + of + '</b><span>marks' + (open ? ' so far' : '') + '</span></div><div class="stat"><b>' + pc + '%</b><span>' + (open ? 'so far' : 'of the marks') + '</span></div>' + gbox + '</div>') +
    (open ? '<p>' + open + (open === 1 ? ' answer' : ' answers') + ' to mark. The clock has stopped.</p><div class="acts"><button class="btn main" data-firstmark>Start marking</button></div>'
          : none ? '<p>Nothing was answered, so this paper has no marks or grade and was not saved.</p>'
          : few ? '<p>Fewer than half the marks were answered, so this paper has no grade and doesn\u2019t count in your average exam grade.</p><p class="saved">' + ic("tick") + 'Saved</p>'
          : nog ? (unrec ? '<p>' + (RV.everOff ? 'There is no grade because the timer was off. ' : '') + 'This test doesn\u2019t count in your average exam grade.</p>' : '') + '<p class="saved">' + ic("tick") + 'Saved</p>' : '<p class="gnote">' + (unrec ? (kind === "weak" ? 'This test was built from your weakest areas, so a fair paper would probably go better. ' : '') +
      (notes ? 'You had the notes beside you, so this grade isn\u2019t recorded and doesn\u2019t count in your average exam grade. '
        : kind === "challenge" ? 'This test was built from the hardest questions, unlike a real paper, so this grade isn\u2019t recorded and doesn\u2019t count in your average exam grade. '
        : ty ? 'This test has only ' + (ty === "long" ? 'long answers' : 'calculations') + ', unlike a real paper, so this grade isn\u2019t recorded and doesn\u2019t count in your average exam grade. '
        : kind === "redo" ? 'You have seen the mark schemes for these questions before, so this grade isn\u2019t recorded and doesn\u2019t count in your average exam grade. '
        : onRecord(RV.sit) ? 'It is on your record and counts in your average exam grade. ' : canAside() ? 'It isn\u2019t on your record unless you add it. ' : 'It isn\u2019t on your record. ') : '') + 'This grade is an estimate, based on an average of past grade boundaries. ' + (RV.whole && !RV.test ? 'Your real grade depends on both papers and on that year\'s boundaries.' : 'Your real grade depends on whole papers.') + ' <button class="lnk" data-gwhy aria-expanded="' + !!RV.why + '">How the grade is worked out</button></p>' + (RV.why ? gradeWhy() : '') +
            (unrec && kind === "weak" && !notes && !ty && RV.sit && canAside() ? '<div class="acts"><button class="btn recb" data-onrec aria-pressed="' + onRecord(RV.sit) + '">' + (onRecord(RV.sit) ? ic("tick") + 'On my record' : 'Add to my record') + '</button></div>' : '') +
            '<p class="saved">' + ic("tick") + 'Saved</p>') +
    (open || none ? '' : marksByType()) + asideHTML() + '</section>' + paperBody(true) + endBox(open, none ? 'Nothing answered' : '<b>' + got + ' / ' + of + '</b> marks · ' + pc + '%' + (gr ? ' · estimated grade ' + esc(gr) : ''));
  $("#main").innerHTML = h;
}
// a finished paper, saved as the hub reads it (agreed with the hub thread, 23 Dec): ordinary "Topic review" rows, one
// sitting = the same part and t; per star one row for the marks the website gave (auto) and one for those the student
// gave, so self-marked marks never light a star. Marks, percentage and grade are worked out from these rows when shown.
// the answer saved with a result (John, 24 Dec; docs/hub.md "Answers"): the option picked, counted from 0 in the data's
// order, or the final number typed; written answers are never saved
function ansOf(p, pick, fin){
  if (p.opts.length){ var i = p.opts.map(function(o){ return o[0]; }).indexOf(pick); return i < 0 ? undefined : i; }
  var f = String(fin || "").trim();   // the hub keeps only short answers with a digit and at most 5 letters
  return f && f.length <= 24 && /\d/.test(f) && (f.match(/[a-z]/gi) || []).length <= 5 ? f : undefined;
}
// " few": under half the marks answered, so it has no grade and doesn't count in the average (agreed with the hub thread, 24 Dec)
/* ---------- Why marks were lost (John, 24 Dec) ----------
   Three reasons, Knowledge, Application and Exam technique, once for each exam part that lost marks. The website works it
   out wherever the answer shows it ("if we're able to do it, we should"): a wrong option tagged with its cause
   (data/exam/causes.json), or the right number spoilt by rounding (Exam technique). Otherwise the three
   buttons wait, and leaving them is the skip. The student can change or clear any reason. Saved in lk-lost
   ([{part, star, why, by, fix}], docs/hub.md); a paper's are written in one go when its marking is finished. */
var WHY = [["knowledge", "Knowledge", "I didn't know or remember the physics"], ["application", "Application", "I knew it but couldn't use it in this question"], ["technique", "Exam technique", "How I answered: the question, units, rounding or working"]];
/* Coming back to an exam question (John, 26 Dec): the website flags a part done poorly (under half its marks), and a
   student can flag any part with "Come back to this". Saved in lk-flags, one entry per part and student, never deleted:
   {part, star, by: "site"|"student", t, who, got, of, done: when cleared or null}. A website flag clears itself when the
   part is next answered with half its marks or more; the student clears either kind by pressing the button again.
   Only part ids and marks are kept (format agreed with the hub thread; docs/decisions.md). */
function flagAll(){ try { return JSON.parse(localStorage.getItem("lk-flags")) || []; } catch (e) { return []; } }
function flagOf(pid){ var w = whoNow(); return flagAll().filter(function(x){ return x.part === pid && (x.who || "") === (w || ""); })[0] || null; }
function flagSet(pid, star, by, got, of, clear){ var all = flagAll(), w = whoNow() || "", i = -1;
  all.forEach(function(x, j){ if (x.part === pid && (x.who || "") === w) i = j; });
  var o = i >= 0 ? all[i] : null, now = Date.now();
  if (clear){ if (!o || o.done) return; o.done = now; }
  else { var e = {part: pid, star: star || (o && o.star) || "", by: by, t: now, who: w, got: got == null ? (o ? o.got : null) : got, of: of == null ? (o ? o.of : null) : of, done: null};
    if (o && !o.done && o.by === "student") e.by = "student";   // a student's own flag stays theirs
    if (i >= 0) all[i] = e; else all.push(e); }
  try { localStorage.setItem("lk-flags", JSON.stringify(all)); } catch (e) {} }
// a part just marked: under half its marks flags it; half or more clears the website's flag (never the student's)
function flagMarked(pid, star, got, of){ var o = flagOf(pid);
  if (o && !o.done && o.by === "student") flagSet(pid, star, "student", got, of);
  else if (got * 2 < of){ if (!o || o.done) flagSet(pid, star, "site", got, of); }
  else if (o && !o.done && o.by === "site") flagSet(pid, star, "site", got, of, true); }
function flagBtn(pid, star, got, of){ var o = flagOf(pid), on = !!(o && !o.done);
  return '<button type="button" class="btn flagb" data-flag="' + esc(pid) + '" data-star="' + esc(star || "") + '"' + (of ? ' data-got="' + got + '" data-of="' + of + '"' : '') + ' aria-pressed="' + on + '"' +
    ' title="' + (on && o.by === "site" ? 'Come back to this: under half marks' : 'Come back to this') + '" aria-label="Come back to this">' + ic("flag") + '</button>'; }
document.addEventListener("click", function(e){ var t = e.target.closest("[data-flag]"); if (!t) return;
  var on = t.getAttribute("aria-pressed") === "true";
  if (on) flagSet(t.dataset.flag, t.dataset.star, "student", null, null, true); else flagSet(t.dataset.flag, t.dataset.star, "student", t.dataset.of ? +t.dataset.got : null, t.dataset.of ? +t.dataset.of : null);
  t.setAttribute("aria-pressed", String(!on)); t.title = "Come back to this"; });
function lostAll(){ try { return JSON.parse(localStorage.getItem("lk-lost")) || []; } catch (e) { return []; } }
function lostOf(pid){ var w = whoNow(); return lostAll().filter(function(x){ return x.part === pid && (!x.who || !w || x.who === w); })[0] || null; }
// one write for any number of parts, keeping every other entry (and each part's correction note)
function lostPut(list){ if (!list.length) return; var all = lostAll(), at = {};
  var me = whoNow(); all.forEach(function(x, i){ if (!x.who || !me || x.who === me) at[x.part] = i; });
  var now = Date.now(), who = whoNow();
  // t: when this reason was first given (kept while it stays the same); who: the student, so demo students never mix
  list.forEach(function(x){ var e = {part: x.part, star: x.star, why: x.why || "", by: x.by === "student" ? "student" : "site", t: now, who: who};
    if (at[x.part] != null){ var o = all[at[x.part]]; if (o.fix) e.fix = o.fix; if (o.why === e.why && o.t) e.t = o.t; all[at[x.part]] = e; } else { at[x.part] = all.length; all.push(e); } });
  try { localStorage.setItem("lk-lost", JSON.stringify(all)); } catch (e) {} }
// the right number spoilt by rounding: within 1% of a listed value
function numSlip(p, t){ var v = parseNum(t); if (v == null || !p.ans || finalRight(p, t)) return false;
  if (!unitOk(p, t) || p.ans.pos && /^\s*\(?\s*[-−–]/.test(String(t))) return false;   // a unit spelt another way, or a sign: not worked out (the review, 24 Dec)
  return (p.ans.v || []).some(function(a){ var av = parseFloat(a); return Math.abs(v - av) <= Math.abs(av) * 0.01; }); }
function siteWhy(p, pick, fin){
  if (p.opts.length) return pick && pick !== p.key && p.cause && p.cause[pick] || "";
  return p.ans && String(fin || "").trim() && numSlip(p, fin) ? "technique" : "";
}
// marks lost on a part once it is marked (a blank part has no reason to give)
function lostMarks(p, pick, ticks, done, blank){ if (blank) return false; return p.opts.length ? !!pick && pick !== p.key : done && marksFor(p, ticks || {}) < p.marks; }
function whyHTML(pid, why, k, star){
  return '<div class="why" data-whyfor="' + esc(pid) + '" data-star="' + esc(star || "") + '"' + (k != null ? ' data-whyk="' + k + '"' : '') + '><span class="wl">Reason for lost marks</span><div class="ltseg whyseg" role="group" aria-label="Reason for lost marks">' +
    WHY.map(function(w){ return '<button type="button" data-why="' + w[0] + '" title="' + esc(w[2]) + '" aria-pressed="' + (why === w[0]) + '">' + w[1] + '</button>'; }).join("") + '</div></div>'; }
// a paper or review part: the student's own choice, else what the website works out
function bWhy(b){ if (RV && RV.lostSaved){ var x = lostOf(b.part.id); if (x) return x.why || ""; } return b.wby ? b.why || "" : siteWhy(b.part, b.pick, b.fin); }
function bLost(b){ return lostMarks(b.part, b.pick, b.ticks, b.done || b.auto, b.blank); }
function marksOpen(){ return RV.B.some(function(b){ return !b.done && !b.auto && !b.part.opts.length; }); }
// a finished paper or review: every part's reason in one write; parts answered right this time clear an old reason
/* Marks earned with the notes open stay out of stars, topic percentages, lost marks and flags (coordinator, 26 Dec, on John's
   reason for the grade: they don't show what a student can do alone). Their rows carry notes: true; nothing goes in lk-lost or lk-flags. */
function notesOn(){ return !!(RV && RV.test && typeof TEST !== "undefined" && TEST && TEST.notes); }
function lostSaveAll(){ if (notesOn()){ RV.lostSaved = true; return; } var l = []; RV.B.forEach(function(b){ var p = b.part;
  if (bLost(b)) l.push({part: p.id, star: p.star, why: bWhy(b), by: b.wby ? "student" : "site"});
  else if (!b.blank && (b.pick || b.done || b.auto) && lostOf(p.id)) l.push({part: p.id, star: p.star, why: "", by: "site"}); });   // only an answer marked right clears an old reason
  lostPut(l); RV.lostSaved = true;
  RV.B.forEach(function(b){ var p = b.part; if (b.blank || !(b.pick || b.done || b.auto)) return;
    flagMarked(p.id, p.star, p.opts.length ? (b.pick === p.key ? p.marks : 0) : marksFor(p, b.ticks || {}), p.marks); }); }
document.addEventListener("click", function(e){ var t = e.target.closest("[data-why]"); if (!t) return; var box = t.closest("[data-whyfor]"); if (!box) return;
  var on = t.getAttribute("aria-pressed") === "true", why = on ? "" : t.dataset.why, pid = box.dataset.whyfor;
  box.querySelectorAll("[data-why]").forEach(function(x){ x.setAttribute("aria-pressed", String(x === t && !on)); });
  if (box.dataset.whyk != null && RV){ var b = RV.B[+box.dataset.whyk]; b.why = why; b.wby = true; keepPaper();
    if (RV.lostSaved) lostPut([{part: b.part.id, star: b.part.star, why: why, by: "student"}]); return; }
  var x = lostOf(pid); lostPut([{part: pid, star: x ? x.star : (box.dataset.star || ""), why: why, by: "student"}]); });
function paperPart(){ var of = RV.B.reduce(function(n, b){ return n + b.part.marks; }, 0);
  return "Paper " + RV.id + " " + (RV.everOff ? "untimed" : RV.everPaused ? "paused" : "timed") + (RV.over && !RV.everOff ? " late" : "") + (tooFew(of) ? " few" : RV.early ? " early" : ""); }
function savePaper(){
  var t = Date.now(), part = paperPart(), by = {}, got = 0, of = 0; RV.sit = "pp-" + t.toString(36); RV.flag = / (few|early)$/.test(part);
  RV.B.forEach(function(b){ var p = b.part, auto = !!(p.opts.length || b.auto), r = by[p.star] = by[p.star] || {a: [0, 0, []], s: [0, 0, []]}, x = auto ? r.a : r.s;
    var g = p.opts.length ? (b.pick === p.key ? p.marks : 0) : marksFor(p, b.ticks);
    x[0] += g; x[1] += p.marks; var av = ansOf(p, b.pick, b.fin); x[2].push(av === undefined ? [p.id, g, p.marks] : [p.id, g, p.marks, av]); got += g; of += p.marks; });
  RV.B.forEach(function(b){ if (!b.blank) keepAnswer(b.part, b.ans, RV.sit, t); });   // one time for the whole paper, so the hub saves it as one row
  Object.keys(by).forEach(function(star){ [["a", true], ["s", false]].forEach(function(k){ var x = by[star][k[0]]; if (!x[1]) return;
    saveResult({id: "pp-" + t.toString(36) + "-" + star + (k[1] ? "a" : "s"), t: t, star: star, kind: "Topic review", part: part, auto: k[1], got: x[0], of: x[1], parts: x[2].slice(0, 40), date: today(), notes: notesOn() || undefined}); }); });   // parts: [id, got, of], for the core skills
  // a copy for the demo pages, which list a paper's latest result (the hub works it out from the rows above)
  try { var a = JSON.parse(localStorage.getItem("lk-papers")) || []; a.push({id: RV.id, name: RV.title, who: (location.search.match(/[?&]who=(\w+)/) || [])[1], t: t, date: today(), got: got, of: of, grade: RV.test && !(window.CosmosTest && CosmosTest.grade(TEST && (TEST.notes || TEST.type ? "notes" : TEST.kind))) || of < GRADED || tooFew(of) ? null : gradeFor(got, of), counts: !tooFew(of) && !(RV.test && TEST && (TEST.kind !== "fair" || TEST.notes || TEST.type)), screen: RV.test && TEST && TEST.kind === "weak" && !TEST.notes && !TEST.type && !RV.everOff && of >= GRADED && !tooFew(of) ? gradeFor(got, of) : undefined, few: tooFew(of), sit: RV.sit, route: route(), part: part, self: selfMarked(), href: RV.test ? location.pathname.replace(/^.*\/lightkeeper\//, "") + location.search : undefined}); localStorage.setItem("lk-papers", JSON.stringify(a)); } catch (e) {}
}
document.addEventListener("input", function(e){ if (RV && RV.started && !RV.submitted && e.target.closest && e.target.closest("[data-a],[data-b]")){ readReview(); keepPaper(); } });
document.addEventListener("change", function(e){ if (RV && RV.started && !RV.submitted && e.target.closest && e.target.closest("[data-a]")){ readReview(); keepPaper(); } });
/* A paper in progress is kept in localStorage, one per student (the check, 24 Dec: a started paper was listed nowhere), and
   listed in "lk-papers-open" for the Past papers list and Home's Paused button: [{key, id, name, href, who, started, paused}]. */
function whoNow(){ try { return (typeof SITE_WHO !== "undefined" && SITE_WHO) || (location.search.match(/[?&]who=(\w+)/) || [])[1] || ""; } catch (e) { return ""; } }
var PKEY = "lk-paper-now-" + SLUG + (whoNow() ? "-" + whoNow() : "");
function openList(fn, key){ try { var l = JSON.parse(localStorage.getItem("lk-papers-open")) || []; l = fn(l.filter(function(x){ return x.key !== (key || PKEY); })); localStorage.setItem("lk-papers-open", JSON.stringify(l.slice(0, 20))); } catch (e) {} }
// a topic review in progress (or marked but not yet saved) lasts through a reload, with the same questions drawn
/* A topic review is kept like a paper (3 Jan 2027): it saves itself once the last answer is marked, one left part way is on Home's Paused button,
   and the last one marked stays to look at until another is started. */
var VKEY = "lk-review-now-" + SLUG + (whoNow() ? "-" + whoNow() : ""), RVF = ["saved", "leftAt", "started", "endAt", "pauseMs", "paused", "pausedAt", "everPaused", "off", "everOff", "over", "inTime", "submitted", "took", "early"];
function keepReview(){ try {
  if (!RV.started){ localStorage.removeItem(VKEY); openList(function(l){ return l; }, VKEY); return; }
  var k = {total: RV.total, mins: RV.mins, A: RV.A.map(function(a){ return [a.item.id, a.vi, a.order, a.resp, a.star]; }),
    B: RV.B.map(function(b){ return [b.part.id, b.ans, b.fin, b.pick, b.ticks, b.done, b.auto, b.why || "", !!b.wby, !!b.blank, !!b.claim]; })};
  RVF.forEach(function(f){ k[f] = RV[f]; });
  openList(function(l){ return RV.saved ? l : [{key: VKEY, id: "REVIEW-" + SLUG, name: "Topic review: " + TOPIC, href: location.pathname + location.search + "#review", who: whoNow(), started: RV.started, paused: !!RV.paused, marking: !!RV.submitted}].concat(l); }, VKEY);
  if (RV.saved){ localStorage.setItem(VKEY + "-done", JSON.stringify(k)); localStorage.removeItem(VKEY); return; }
  localStorage.setItem(VKEY, JSON.stringify(k)); } catch (e) {} }
function resumeReview(){ try { var k = JSON.parse(localStorage.getItem(VKEY) || localStorage.getItem(VKEY + "-done")); if (!k) return null;
  var items = {}, parts = {}; Q.items.forEach(function(it){ items[it.id] = it; }); S.forEach(function(st){ partsOf(st.id).forEach(function(p){ parts[p.id] = p; }); });
  var r = {A: [], B: [], total: k.total, mins: k.mins, timer: null};
  k.A.forEach(function(a){ if (items[a[0]]) r.A.push({item: items[a[0]], vi: a[1], order: a[2], resp: a[3], star: a[4]}); });
  k.B.forEach(function(b){ if (parts[b[0]]) r.B.push({part: parts[b[0]], ans: b[1] || "", fin: b[2] || "", pick: b[3] || null, ticks: b[4] || {}, done: !!b[5], auto: !!b[6], why: b[7] || "", wby: !!b[8], blank: !!b[9], claim: !!b[10]}); });
  if (r.A.length !== k.A.length || r.B.length !== k.B.length) return null;
  RVF.forEach(function(f){ r[f] = k[f]; }); r.lostSaved = !!k.saved;
  if (k.leftAt && !k.paused && !k.off && !k.submitted && Date.now() - k.leftAt > 60000){ r.paused = r.everPaused = true; r.pausedAt = k.leftAt; }   // as for a paper
  if (r.submitted) r.A.forEach(function(a){ a.res = a.resp == null || a.resp === "" ? {ok: false, why: ""} : M.markItem(a.item, a.vi, a.resp); });
  return r; } catch (e) { return null; } }
function keepPaper(){ if (!RV || RV.viewOnly) return; if (RV.kind !== "paper"){ keepReview(); return; } try {
  // a marked paper stays, so Past papers can open it again (coordinator, 24 Dec); the next sitting replaces it
  if (RV.saved && RV.submitted) localStorage.setItem(PKEY + "-done", JSON.stringify(paperRec()));
  if (!RV.started || RV.saved){ localStorage.removeItem(PKEY); sessionStorage.removeItem(PKEY); openList(function(l){ return l; }); return; }
  openList(function(l){ return [{key: PKEY, id: RV.id, name: RV.title, href: location.pathname + location.search + (location.hash || "#paper"), who: whoNow(), started: RV.started, paused: !!RV.paused, marking: !!RV.submitted}].concat(l); });
  localStorage.setItem(PKEY, JSON.stringify(paperRec())); } catch (e) {} }
// the mark scheme stays shut while a paper is being sat, paused or not, until it is handed in (whole-site review, 26 Dec)
function schemeHeld(){ if (RV && RV.kind === "paper" && !RV.viewOnly) return !!(RV.started && !RV.submitted);
  try { var k = JSON.parse(localStorage.getItem(PKEY)); return !!(k && k.started && !k.submitted); } catch (e) { return false; } }
function paperRec(){ return {id: RV.id, started: RV.started, endAt: RV.endAt, pauseMs: RV.pauseMs, paused: RV.paused, pausedAt: RV.pausedAt, everPaused: RV.everPaused, off: RV.off, everOff: RV.everOff, over: RV.over, inTime: RV.inTime, submitted: RV.submitted, took: RV.took, y: RV.y, early: RV.early, sit: RV.sit, flag: RV.flag, saved: RV.saved, leftAt: RV.leftAt || null,
    b: RV.B.map(function(b){ return [b.ans, b.fin, b.pick, b.ticks, b.done, b.auto, b.why || "", !!b.wby, !!b.blank, !!b.claim]; })}; }
function resumePaper(key){ try { var k = JSON.parse(key ? localStorage.getItem(key) : localStorage.getItem(PKEY) || sessionStorage.getItem(PKEY)); if (!k || !paperDef() || k.id !== paperDef().id) return null;
  var r = buildPaper(); ["started", "endAt", "pauseMs", "paused", "pausedAt", "everPaused", "off", "everOff", "over", "inTime", "submitted", "took", "y", "early", "sit", "flag", "saved"].forEach(function(f){ r[f] = k[f]; });
  if (k.leftAt && !k.paused && !k.off && !k.submitted && Date.now() - k.leftAt > 60000){ r.paused = r.everPaused = true; r.pausedAt = k.leftAt; }   // left for more than a minute: the clock stopped when they went
  r.B.forEach(function(b, i){ var v = k.b[i] || []; b.ans = v[0] || ""; b.fin = v[1] || ""; b.pick = v[2] || null; b.ticks = v[3] || {}; b.done = !!v[4]; b.auto = !!v[5]; b.why = v[6] || ""; b.wby = !!v[7]; b.blank = !!v[8]; b.claim = !!v[9]; }); return r; } catch (e) { return null; } }
/* A paper or test left part way (the tab closed, or put away on a phone) is kept with its answers and drawings, and its
   clock stops from the moment the student went: on coming back after more than a minute it opens paused (John, 25 Dec:
   students who "have to go off somewhere"). A reload or a quick look at another tab changes nothing. */
function leaving(gone){ if (!RV || !RV.started || RV.submitted || RV.viewOnly) return; RV.leftAt = gone ? Date.now() : null; try { readReview(); } catch (e) {} keepPaper(); }
window.addEventListener("pagehide", function(){ leaving(true); });
document.addEventListener("visibilitychange", function(){ leaving(document.visibilityState === "hidden"); });
window.COSMOS_TEST_RV = function(){ return RV; };   // for the page checks (tools/topic/check-paper.js)
window.COSMOS_EARNS = function(p, i){ return earns(p, i, cleanPoint(p.ms[i])); };   // for the check that every repeated phrase is underlined
function keepScroll(fn){ var y = window.scrollY; fn(); window.scrollTo(0, y); keepPaper(); }
window.addEventListener("keydown", function(e){ if (e.key === "Enter" && e.target.matches && e.target.matches("[data-atext],[data-anum]")) e.preventDefault(); });

/* ---------- routing hook for the page ---------- */
/* The printed copy of a whole released paper (paper.html#print) and its mark scheme (#scheme), in paper order, from our
   own copies of the questions and pictures (John, 24 Dec: "we have the ability just to make the full paper").
   Pictures print at the paper's own size (crops at 216 dpi shown at a 2.25 ratio), so a ruler on them reads true
   when printed at 100%. Offered only when we hold every picture of the paper (COSMOS_WHOLE.missing). */
var SCHEMEWORD = /^\s*(allow|accept|condone|ignore|ecf|reject|do not|don't|credit|award|any|max|mark|if|no|not|penalise|e\.?g\.?|ie|i\.e\.)\b/i;
var GRADED = ((window.CosmosStars || {}).RULES || {}).graded || 30;   // marks for an estimated grade (star-rules.js)
function printable(){ return !!(WHOLE && !(WHOLE.missing || []).length && !TEST); }
function printLines(n){ var h = ""; for (var i = 0; i < n; i++) h += '<div class="pl"></div>'; return h; }
function printPart(p){
  var t = String((p.print || {}).text || ""), mcq = p.opts && p.opts.length || p.type === "multiple choice";
  // the answer line ("half-life = ____ s") stays where the paper prints it; gaps inside a sentence become a dotted gap
  var ps = t.split(/\n{2,}/).map(function(x){
    var o = mcq && /^\s*(?:\*\*)?([A-D])(?:\*\*)?\s+(.+)$/.exec(x);
    if (o) return '<div class="popt"><span class="pbox"></span><b>' + o[1] + '</b><span>' + rich(o[2]) + '</span></div>';
    if (/^\s*_{2,}\s*$/.test(x) || /^\s*\[answer lines\]\s*$/.test(x)) return '';
    if (/^[^\n]{0,80}=\s*_{2,}[^\n]*$/.test(x.trim())) return '<p class="pans">' + rich(x.trim()).replace(/_{2,}/, '<span class="pgap wide"></span>') + '</p>';
    return para(x).replace(/_{2,}/g, '<span class="pgap"></span>');
  }).join("");
  // room to answer: none for options, gaps in a sentence or a picture to draw on; a box for a drawing of your own;
  // working space above a calculation's answer line; otherwise ruled lines, about two a mark
  var calc = /=\s*_{2,}/.test(t), gaps = /\S[ \t]*_{2,}|_{2,}[ \t]*\S/.test(t.replace(/^[^\n]{0,80}=\s*_{2,}[^\n]*$/gm, "")),
      pic = /\[\[fig:/.test(t), draw = /\b(draw|sketch)\b/i.test(t) && !pic && !/\b(on the (graph|grid|diagram|axes)|best fit|curve of best)/i.test(t);
  var onGraph = /\b(draw|plot|sketch|mark)\b/i.test(t) && /\b(on the (graph|grid|diagram|axes)|best fit|curve of best)/i.test(t);   // drawn on an earlier picture
  var room = mcq || gaps || onGraph || (p.onpaper && pic) ? 0 : Math.min(14, calc ? p.marks * 2 : p.marks * 2 + 1);
  if (draw) ps += '<div class="pdraw"></div>';
  else if (calc) ps = ps.replace(/<p class="pans">/, printLines(room).replace(/pl"/g, 'pl blank"') + '<p class="pans">'); else if (room) ps += printLines(room);
  return '<div class="ppart"><div class="plab">' + esc(p.label.replace(/^\d+/, "")) + '</div><div class="pbody">' + ps + '</div><div class="pmk">(' + p.marks + ')</div></div>';
}
/* The diagram sheet (paper.html#sheet): only the parts drawn or measured on one of the paper's pictures, each with
   its picture at real size, so a student sitting the paper on screen can do those parts on paper. */
var FIGP = /\[\[fig:[^\]]+\]\]/g;
function sheetParts(){
  if (!printable()) return [];
  var out = [], lastFig = {}, onfig = window.COSMOS_ONFIG || {};
  EXAM.forEach(function(p){ var q = p.id.replace(/.*-Q(\d+).*/, "$1"), pr = p.print || {}, t = String(pr.text || "");
    ((pr.pre || []).join("\n\n") + "\n\n" + t).replace(FIGP, function(f){ lastFig[q] = f; return f; });
    if (!onPaper(p) || onfig[p.id]) return;
    var own = t.replace(/you (may|can) draw a diagram[^.]*\.?/gi, ""), act = /\b(draw|complete|plot|sketch|mark|label|add|shade|continue)\b/i.test(own),
        pic = /\[\[fig:/.test(own) || /\b(the (diagram|graph|grid|figure|axes|ray|wavefronts?)|(diagram|graph|figure) \d|best fit)\b/i.test(own),
        meas = /\b(accurately )?measure (the|its) (angle|wavelength|diameter|length|distance|width|height|radius)\b/i.test(own) && !/\b(name|state)\b[^.?]*\b(equipment|apparatus|instrument)/i.test(own);
    if (/complete the (nuclear |decay )?equation/i.test(own)) act = false;   // an equation is completed on paper, as before
    if ((act && pic) || meas){ var f = (own.match(FIGP) || [])[0] || lastFig[q]; if (f) out.push({p: p, q: q, fig: f, own: own}); } });
  return out;
}
/* Drawing on exam pictures (John, 24 Dec: draw directly on an image, and "show them their answer with the annotations"
   when they mark; lines on a half-life graph; a neat cross for a data point; a ruler and a protractor). The tools sit
   together in a pencil case on the tool rail, beside the calculator and equation sheet, while a paper or test is sat
   (John: "have them like all together in like a pencil case"). With no tool picked, pictures behave as normal: a click
   still answers on a picture that takes answers. With Pen, Straight line or Point picked, a press on any exam picture
   draws on it; Undo and Clear appear under a picture once it has a drawing. The ruler and protractor lie on the page at
   the paper's real size (crops are 216 dpi), are moved and turned by hand and read by the student: nothing is measured
   for them. Drawings are kept in this browser (localStorage "lk-draw", one entry per sitting, question and picture) until
   the hub has a place for them, and shown again on the same pictures beside the mark scheme. */
var DPI = 216, DRAWKEY = "lk-draw", PEN = {tool: null, inst: {}, last: null}, HIST = {};
function drawFor(p){ var x = sheetParts().filter(function(y){ return y.p.id === p.id; })[0]; if (!x) return null;
  var m = /\[\[fig:([\w\-]+\/[\w\-]+)\|(\d+)\|([^\]]*)\]\]/.exec(x.fig); return m ? {src: "fig/" + m[1] + ".webp", w: +m[2], alt: m[3]} : null; }
function measuresLength(p){ var t = String((p.print || {}).text || ""); return /\bmeasure (the |its )?(wavelength|diameter|length|width|height|radius|distance)\b/i.test(t) && !!drawFor(p); }
function drawId(p, src){ var d = src ? {src: src} : drawFor(p); return RV.id + "@" + (RV.started || 0) + "/" + p.id.replace(/(Q\d+).*/, "$1") + "/" + (d ? d.src : ""); }   // one drawing per question and picture
function drawGet(id){ try { return (JSON.parse(localStorage.getItem(DRAWKEY)) || {})[id] || []; } catch (e) { return []; } }
function drawPut(id, l){ try { var a = JSON.parse(localStorage.getItem(DRAWKEY)) || {}; if (l.length) a[id] = l; else delete a[id]; localStorage.setItem(DRAWKEY, JSON.stringify(a)); } catch (e) {}
  document.querySelectorAll(".dfig").forEach(function(f){ if (f.dataset.draw === id) figDraw(f); }); }
// a part drawn or measured on a picture shown in an earlier part gets a copy of it, so the answer box stays beside it
function drawHTML(p, d, lock, opt){
  var id = drawId(p, opt ? d.src : null), none = lock && !drawGet(id).length;
  if (opt && none) return "";
  return '<div class="' + (opt ? "dcopyw" : "drawbox") + '"><figure class="qfig dcopy" data-draw="' + esc(id) + '" data-w="' + d.w + '"><img src="' + d.src + '" alt="' + esc(d.alt) + '" draggable="false"></figure>' +
    (none ? '<p class="mut">Nothing drawn on the diagram.</p>' : '') +
    // John, 24 Dec: a length measured on screen can differ from the scheme's; the mark is theirs if the method was right
    (lock && measuresLength(p) ? '<p class="mnote">A length measured with a ruler on a screen can differ from the mark scheme\u2019s: if your method was right, give yourself the mark and use your own value after it.</p>' : '') + '</div>';
}
/* A part that works from its question's last picture without showing it ("Use the graph to determine the half-life")
   gets a copy of that picture. A part answered by clicking on its picture keeps the picture for its answer. */
function optFig(b, k){ var p = b.part, oc = (window.COSMOS_ONFIG || {})[p.id]; if (drawFor(p) || (oc && oc.pick)) return null;
  var re = /\[\[fig:([\w\-]+\/[\w\-]+)\|(\d+)\|([^\]]*)\]\]/g, last = function(t){ var m, l = null; re.lastIndex = 0; while ((m = re.exec(String(t || "")))) l = m; return l; };
  var shown = RV.kind === "paper" ? [b.stem, p.text] : [p.stem].concat((p.prev || []).map(function(x){ return x.text; }), [p.text]), m = null, q = p.id.replace(/(Q\d+).*/, "$1");
  shown.forEach(function(t){ if (last(t)) m = true; }); if (m) return null;
  if (!/\b(the (diagram|graph|grid|figure|axes|chart)|(diagram|graph|figure) \d)\b/i.test(noFigs(p.text))) return null;
  var src = RV.B.slice(0, k).filter(function(x){ return x.part.id.replace(/(Q\d+).*/, "$1") === q; }).map(function(x){ return (x.stem || "") + "\n\n" + x.part.text; });
  src.forEach(function(t){ var l = last(t); if (l) m = l; }); if (!m || m === true) return null;
  return {src: "fig/" + m[1] + ".webp", w: +m[2], alt: m[3]}; }
function optDrawHTML(b, k, lock){ var f = optFig(b, k); return f ? drawHTML(b.part, f, lock, true) : ""; }

/* ---- every exam picture on the page can take a drawing ---- */
function sitting(){ if (SOLO) return !SOLO.lock && !!document.querySelector(".pcase"); return !!(RV && !RV.submitted && document.querySelector(".pcase")); }
function drawAll(){
  document.querySelectorAll(SOLO ? "#main .qsplit .qfig img" : "#main .ritem[data-b] .qfig img").forEach(function(im){ var f = im.closest(".qfig"); if (im.closest(".pdoc") || f.classList.contains("slotfig")) return;   // a picture that takes a click answer keeps it for the answer
    if (!f.dataset.draw){ if (SOLO) f.dataset.draw = "solo/" + SOLO.q + "/" + im.getAttribute("src");   // one drawing per question and picture, carried from part to part
      else { var b = RV && RV.B[+f.closest(".ritem").dataset.b]; if (!b) return; f.dataset.draw = drawId(b.part, im.getAttribute("src")); } }
    if (f.classList.contains("dcopy")){ var it = f.closest(".ritem");   // the copy takes the place of the same picture in this part
      it.querySelectorAll(".qfig:not(.dcopy) img").forEach(function(x){ if (x.getAttribute("src") === im.getAttribute("src") && !x.closest(".slotfig")) x.closest(".qfig").style.display = "none"; });
      if (im.naturalWidth){ var W = im.naturalWidth, H = im.naturalHeight, want = +f.dataset.w || W / 2.25;   // a tall graph stays within the window
        im.style.width = Math.round(Math.min(Math.max(want, 320), (window.innerHeight * 0.62) * W / H)) + "px"; } else im.addEventListener("load", drawAll, {once: true}); }
    if (!f.classList.contains("dfig")){ f.classList.add("dfig"); var cv = document.createElement("canvas"); cv.className = "dcv"; f.appendChild(cv);
      var a = document.createElement("div"); a.className = "dacts"; a.hidden = true; a.innerHTML = '<button class="btn" data-dundo>' + ic("undo") + 'Undo</button><button class="btn" data-dclear>Clear</button>'; f.appendChild(a);
      cvInit(f, cv); if (!im.complete) im.addEventListener("load", function(){ figDraw(f); }, {once: true});
      if (window.ResizeObserver) new ResizeObserver(function(){ if (!f._cur) figDraw(f); }).observe(im); }   // the drawing stays exactly over its picture when the page settles
    figDraw(f); });
  var pcs = document.querySelector(".pcase"); if (pcs) pcs.classList.toggle("haslab", !!document.querySelector('#main .dfig img[src*="-space."]'));
  instAll(); var none = !document.querySelector("#main .dfig");
  document.querySelectorAll(".pcase [data-pen]").forEach(function(b){ b.disabled = none; }); }
/* A ring drawn round the answer on a picture that takes a click answer ("Draw a circle around the anomalous result")
   answers there, at the middle of the ring, as a click would. */
(function(){ var P = null;
  document.addEventListener("pointerdown", function(e){ var f = e.target.closest && e.target.closest(".slotfig"); P = f && !e.target.closest("button") ? {f: f, pts: [[e.clientX, e.clientY]]} : null; }, true);
  document.addEventListener("pointermove", function(e){ if (P) P.pts.push([e.clientX, e.clientY]); }, true);
  document.addEventListener("pointerup", function(e){ if (!P) return; var g = P; P = null; var xs = g.pts.map(function(q){ return q[0]; }), ys = g.pts.map(function(q){ return q[1]; });
    if (Math.max.apply(0, xs) - Math.min.apply(0, xs) < 14 && Math.max.apply(0, ys) - Math.min.apply(0, ys) < 14) return;   // a tap is a click already
    var cx = (Math.max.apply(0, xs) + Math.min.apply(0, xs)) / 2, cy = (Math.max.apply(0, ys) + Math.min.apply(0, ys)) / 2;
    setTimeout(function(){ var t = document.elementFromPoint(cx, cy); if (t && g.f.contains(t)) t.dispatchEvent(new MouseEvent("click", {bubbles: true, clientX: cx, clientY: cy})); }, 0); }, true); })();
function figDraw(f){ var im = f.querySelector("img"), cv = f.querySelector("canvas.dcv"), da = f.querySelector(".dacts"); if (da){ da.hidden = !(sitting() && (drawGet(f.dataset.draw).length || (HIST[f.dataset.draw] || []).length)); var cl = da.querySelector("[data-dclear]"); if (cl) cl.disabled = !drawGet(f.dataset.draw).length; }
  if (!im || !cv || !im.naturalWidth) return;
  var r = contentRect(im), fr = f.getBoundingClientRect(), dp = window.devicePixelRatio || 1, L = (f._cur ? f._L : drawGet(f.dataset.draw)).concat(f._cur ? [f._cur] : []);
  cv.style.left = (r.left - fr.left) + "px"; cv.style.top = (r.top - fr.top) + "px"; cv.style.width = r.width + "px"; cv.style.height = r.height + "px";
  cv.width = Math.round(r.width * dp); cv.height = Math.round(r.height * dp);
  var g = cv.getContext("2d"); g.setTransform(dp, 0, 0, dp, 0, 0); g.lineCap = g.lineJoin = "round"; g.lineWidth = 2.5; g.strokeStyle = getComputedStyle(f).getPropertyValue("--draw-ink").trim();
  L.forEach(function(s){ if (s.t === "txt"){ g.fillStyle = getComputedStyle(f).getPropertyValue("--draw-label").trim(); g.font = "700 " + labSize(r.width) + "px " + getComputedStyle(f).fontFamily; g.textBaseline = "middle"; g.fillText(s.s, s.p[0][0] * r.width, s.p[0][1] * r.height); return; }
    g.beginPath(); var P = s.p.map(function(q){ return [q[0] * r.width, q[1] * r.height]; });
    if (s.t === "pt" || P.length === 1){ var x = P[0][0], y = P[0][1], d = s.t === "pt" ? 6 : 5; g.moveTo(x - d, y - d); g.lineTo(x + d, y + d); g.moveTo(x + d, y - d); g.lineTo(x - d, y + d); }   // a neat cross, as when plotting
    else P.forEach(function(q, i){ if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); });
    g.stroke(); }); }
function labSize(w){ return Math.max(12, Math.min(17, w / 32)); }
// a label: a click opens a small box there (on an existing label, that label again); Enter or a click elsewhere keeps it
function labEdit(f, cv, q){ var id = f.dataset.draw, L = drawGet(id), W = cv.clientWidth, H = cv.clientHeight, fs = labSize(W), before = JSON.stringify(L);
  var old = L.filter(function(s){ var x = (q[0] - (s.p[0] || [])[0]) * W, y = (q[1] - (s.p[0] || [])[1]) * H; return s.t === "txt" && x > -8 && x < s.s.length * fs * .6 + 8 && Math.abs(y) < fs; }).pop();
  if (old) q = old.p[0]; var x = document.createElement("input"); x.className = "dlab"; x.maxLength = 40; x.setAttribute("aria-label", "Label"); x.value = old ? old.s : ""; f.appendChild(x);
  x.style.left = Math.max(0, Math.min(cv.offsetLeft + q[0] * W - 8, cv.offsetLeft + W - x.offsetWidth)) + "px"; x.style.top = (cv.offsetTop + q[1] * H - x.offsetHeight / 2) + "px";
  var done = false, keep = function(ok){ if (done) return; done = true; var t = x.value.trim(); x.remove(); if (!ok || t === (old ? old.s : "")) return;
    if (old){ if (t) old.s = t; else L.splice(L.indexOf(old), 1); } else { q = [Math.max(0, Math.min(q[0], 1 - t.length * fs * .58 / W)), q[1]]; L.push({t: "txt", p: [q], s: t}); }
    (HIST[id] = HIST[id] || []).push(before); PEN.last = id; drawPut(id, L); };
  x.onblur = function(){ keep(true); }; x.onkeydown = function(e){ e.stopPropagation(); if (e.key === "Enter") keep(true); if (e.key === "Escape") keep(false); };
  setTimeout(function(){ x.focus(); }, 0); }
function cvInit(f, cv){
  var id = function(){ return f.dataset.draw; }, sz = function(){ return [cv.clientWidth, cv.clientHeight]; }, drag = null;
  function at(e){ var r = cv.getBoundingClientRect(); return [Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))]; }
  function near(a, b, px){ var s = sz(); return Math.hypot((a[0] - b[0]) * s[0], (a[1] - b[1]) * s[1]) < px; }
  cv.addEventListener("pointerdown", function(e){ if (!PEN.tool || !sitting() || f.classList.contains("slotfig")) return; e.preventDefault();
    if (PEN.tool === "txt"){ var o = f.querySelector(".dlab"); if (o){ o.blur(); return; } if (document.activeElement) document.activeElement.blur(); labEdit(f, cv, at(e)); return; }
    cv.setPointerCapture(e.pointerId);
    var L = f._L = drawGet(id()), q = at(e); (HIST[id()] = HIST[id()] || []).push(JSON.stringify(L)); PEN.last = id();
    if (PEN.tool === "pt"){ drag = L.filter(function(s){ return s.t === "pt" && near(s.p[0], q, 14); }).pop(); if (!drag){ drag = {t: "pt", p: [q]}; L.push(drag); } else drag.p[0] = q; f._cur = null; }
    else { // a straight line starting near the end of another starts exactly there, so the two meet
      if (PEN.tool === "line") L.forEach(function(s){ if (s.t === "line") s.p.forEach(function(z){ if (near(z, q, 22)) q = z.slice(); }); });
      f._cur = {t: PEN.tool, p: PEN.tool === "line" ? [q, q] : [q]}; }
    f._L = L; f._cur = f._cur || {t: "none", p: []}; figDraw(f); });
  cv.addEventListener("pointermove", function(e){ if (!f._cur) return; var q = at(e);
    if (drag) drag.p[0] = q; else if (f._cur.t === "line") f._cur.p[1] = q; else if (f._cur.t === "pen") f._cur.p.push(q); figDraw(f); });
  function end(){ if (!f._cur) return; var s = f._cur, L = f._L; f._cur = null;
    if (s.t === "pen" || (s.t === "line" && !near(s.p[0], s.p[1], 6))) L.push(s);
    else if (s.t === "line") HIST[id()].pop();
    drag = null; drawPut(id(), L); }
  cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
}
function drawUndo(id){ var h = HIST[id]; var L = drawGet(id); if (h && h.length) L = JSON.parse(h.pop()); else L.pop(); drawPut(id, L); }   // Undo after Clear brings the drawing back
document.addEventListener("click", function(e){ var f = e.target.closest(".dfig"); if (!f) return;
  if (e.target.closest("[data-dundo]")) drawUndo(f.dataset.draw);
  if (e.target.closest("[data-dclear]")){ var L = drawGet(f.dataset.draw); if (L.length){ (HIST[f.dataset.draw] = HIST[f.dataset.draw] || []).push(JSON.stringify(L)); drawPut(f.dataset.draw, []); } } });

/* ---- the pencil case: on the tool rail while a paper or test is sat ---- */
var PCASE = [["pen", "Pen", "Pen"], ["line", "Line", "Straight line"], ["pt", "Point", "Point"], ["txt", "Label", "Label"], ["ruler", "Ruler", "Ruler"], ["prot", "Protractor", "Protractor"]];
function pcase(on){ var rail = document.querySelector(".toolrail"), c = document.querySelector(".pcase");
  if (!on){ if (c) c.remove(); var o = document.querySelector(".pc-open"); if (o) o.remove(); PEN.tool = null; Object.keys(PEN.inst).forEach(instOff);
    var l = document.querySelector(".instlayer"); if (l) l.remove();
    document.body.classList.remove("pen-on", "pc-show", "rv-paused"); document.querySelectorAll(".dfig").forEach(figDraw); return; }
  // while paused the questions are hidden, and so are the tools and anything lying on the page
  var pz = !SOLO && RV && RV.paused; document.body.classList.toggle("rv-paused", !!pz); if (pz){ if (PEN.tool) penSet(null); pcStrip(false); }
  if (!rail || c) return;
  c = document.createElement("div"); c.className = "pcase"; c.setAttribute("role", "group"); c.setAttribute("aria-label", "Drawing tools");
  c.innerHTML = PCASE.map(function(t){ return '<button data-pen="' + t[0] + '" title="' + t[2] + '" aria-label="' + t[2] + '" aria-pressed="false">' + ic("t-" + t[0]) + '<span>' + t[1] + '</span></button>'; }).join("");
  var o = document.createElement("button"); o.className = "pc-open"; o.setAttribute("data-pc-open", ""); o.setAttribute("aria-expanded", "false"); rail.appendChild(o); rail.appendChild(c); penSet(null); }
// picks a drawing tool, or puts it away (null); the ruler and protractor are on or off on their own
function penSet(t){ PEN.tool = t; document.body.classList.toggle("pen-on", !!PEN.tool);
  document.querySelectorAll(".pcase [data-pen]").forEach(function(b){ var on = b.dataset.pen === PEN.tool || !!PEN.inst[b.dataset.pen]; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  var o = document.querySelector(".pc-open"), n = PCASE.filter(function(x){ return x[0] === PEN.tool; })[0];   // on a phone the bar's button names the tool that is on
  var ins = Object.keys(PEN.inst).map(function(k){ return PCASE.filter(function(x){ return x[0] === k; })[0]; }); if (!n && ins.length === 1) n = ins[0];
  if (o){ o.innerHTML = ic("t-" + (n ? n[0] : "pen")) + '<span>' + (n ? n[1] : "Draw") + '</span>'; o.classList.toggle("on", !!PEN.tool || ins.length > 0); } }
document.addEventListener("click", function(e){ var b = e.target.closest("[data-pen]");
  if (b){ var t = b.dataset.pen; if (t === "ruler" || t === "prot"){ if (PEN.inst[t]) instOff(t); else instOn(t); penSet(PEN.tool); } else penSet(PEN.tool === t ? null : t);
    if (document.body.classList.contains("pc-show")) pcStrip(false); return; }
  if (e.target.closest("[data-pc-open]")) pcStrip(!document.body.classList.contains("pc-show")); });
function pcStrip(on){ document.body.classList.toggle("pc-show", on); var o = document.querySelector(".pc-open"); if (o) o.setAttribute("aria-expanded", on); }
document.addEventListener("keydown", function(e){ if (document.querySelector(".modal.open, .kitm") || document.body.classList.contains("lt-open")) return;
  if (e.key === "Escape"){ var fi = document.activeElement && document.activeElement.closest && document.activeElement.closest(".inst");
    if (fi){ instOff(fi.dataset.inst); penSet(PEN.tool); return; }   // Esc on the ruler or protractor puts it away
    if (PEN.tool){ penSet(null); return; } }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && sitting() && !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || "")){
    var id = PEN.last || ([].slice.call(document.querySelectorAll(".dfig")).map(function(f){ return f.dataset.draw; }).filter(function(d){ return drawGet(d).length; }).pop());
    if (id){ e.preventDefault(); drawUndo(id); } } });

/* ---- ruler and protractor: lie on a picture at the paper's real size ----
   Each keeps its place on its picture (point and angle), so it stays put when the page reflows (a drawer opens, the window
   is resized). Scales are real; the numbers, the grip and the ruler's length are kept big enough to read and use on a phone. */
var INST = {
  ruler: {name: "Ruler", make: function(k){ var fs = Math.max(3.6, 13 / k), us = Math.max(2.8, 12 / k), gr = Math.max(5, 22 / k), h = Math.max(20, fs + 12),
      cm = Math.max(5, Math.min(15, Math.floor((((INST_ROOM || Math.min(innerWidth, 1200)) - 24) / k - 10 - 2 * gr - 4) / 10))), L = cm * 10, w = L + 10 + 2 * gr + 4;
      var s = '<rect class="ib" x="0.5" y="0.5" width="' + (w - 1) + '" height="' + (h - 1) + '" rx="1.5"/>';
      for (var i = 0; i <= L; i++){ var x = 5 + i, l = i % 10 ? (i % 5 ? 2.5 : 4) : 6; s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + l + '"/>'; if (!(i % (fs > 7 ? 20 : 10))) s += '<text x="' + x + '" y="' + (7 + fs) + '" style="font-size:' + fs + 'px">' + i / 10 + '</text>'; }
      var gx = L + 10 + gr, gy = h / 2;
      return {w: w, h: h, ox: 5, oy: 0, svg: s + '<text x="' + (L + 5) + '" y="' + (h - 2) + '" class="iu" style="font-size:' + us + 'px">cm</text>' + grip(gx, gy, gr)}; }},
  prot: {name: "Protractor", make: function(k){ var R = 50, fo = Math.max(3.4, 12.5 / k), fi = Math.max(2.8, 12 / k), gr = Math.max(5, 22 / k), inner = fi <= 3.2, step = (R - 6.5 - fo / 2) * Math.PI / 18 < fo * 1.75 + 1 ? 20 : 10;   // a number every 20° when three digits would not fit in 10°
      var s = '<path class="ib" d="M3 53A50 50 0 0 1 103 53L103 59L3 59Z"/>';
      for (var t = 0; t <= 180; t++){ var r = t % 10 ? (t % 5 ? 2.5 : 4) : 6, c = Math.cos(t * Math.PI / 180), n = Math.sin(t * Math.PI / 180);
        s += '<line x1="' + (53 + R * c).toFixed(2) + '" y1="' + (53 - R * n).toFixed(2) + '" x2="' + (53 + (R - r) * c).toFixed(2) + '" y2="' + (53 - (R - r) * n).toFixed(2) + '"/>';
        if (!(t % step)){ var lab = function(rr, f, txt, cls){ var x = 53 + rr * c, y = 53 - rr * n; return '<text' + cls + ' x="' + x.toFixed(2) + '" y="' + (y + f * 0.35).toFixed(2) + '" transform="rotate(' + (90 - t) + ' ' + x.toFixed(2) + ' ' + y.toFixed(2) + ')" style="font-size:' + f + 'px">' + txt + '</text>'; };   // numbers follow the arc
          s += lab(R - 6.5 - fo * 0.5, fo, t, '') + (inner ? lab(R - 8 - fo - fi * 0.5, fi, 180 - t, ' class="in"') : ''); } }
      var ga = 55 * Math.PI / 180, gd = Math.min(24, R - 16 - fo - (inner ? fi : 0) - gr);   // the grip sits off the 90° line, clear of a normal drawn there
      return {w: 106, h: 61, ox: 53, oy: 53, svg: s + '<line x1="3" y1="53" x2="103" y2="53"/><line x1="53" y1="47" x2="53" y2="53"/><circle class="ic" cx="53" cy="53" r="1.2"/>' + grip(53 + gd * Math.cos(ga), 53 - gd * Math.sin(ga), gr)}; }}};
// on a single question the ruler fits the column its picture is in, so it never lies over the answer box
var INST_ROOM = 0;
function instRoom(im){ var c = SOLO && im && im.closest(".qside, .aside"); INST_ROOM = c ? c.getBoundingClientRect().width : 0; return c ? c.getBoundingClientRect() : null; }
function grip(x, y, r){ return '<circle class="ig" data-turn cx="' + x.toFixed(2) + '" cy="' + y.toFixed(2) + '" r="' + r.toFixed(2) + '"/><path class="igi" d="M' + (x - r * 0.5).toFixed(2) + ' ' + (y - r * 0.36).toFixed(2) + 'a' + (r * 0.6).toFixed(2) + ' ' + (r * 0.6).toFixed(2) + ' 0 1 1 0 ' + (r * 0.72).toFixed(2) + '" style="stroke-width:' + (r * 0.14).toFixed(2) + 'px"/>'; }
function pics(){ return [].slice.call(document.querySelectorAll("#main .dfig img")).filter(function(im){ return im.offsetParent && im.naturalWidth; }); }
function kOf(im){ return contentRect(im).width / im.naturalWidth * DPI / 25.4; }   // screen px per mm of the paper
function picOf(st){ var L = pics().filter(function(im){ return im.closest(".dfig").dataset.draw === st.on; }); return L.filter(function(im){ return im === st.im; })[0] || L[0]; }
function topBar(){ var t = document.querySelector(".timer") || document.querySelector(".top"); return t ? t.getBoundingClientRect().bottom : 0; }
function railLeft(){ var r = document.querySelector(".toolrail"); return r && innerWidth > 600 ? r.getBoundingClientRect().left - 10 : innerWidth - 6; }
function instOn(t, again){ var top = topBar();
  // it goes on the picture last drawn on if that is in view, otherwise the picture most in view, inside the part you can see
  var vis = function(im){ var r = contentRect(im); return {l: r.left, r: r.left + r.width, t: Math.max(r.top, top), b: Math.min(r.top + r.height, innerHeight), w: r.width, im: im}; };
  var L = pics().map(vis).filter(function(v){ return v.b - v.t > Math.min(60, contentRect(v.im).height * 0.8); }).sort(function(a, b){ return (b.b - b.t) * b.w - (a.b - a.t) * a.w; });
  var v = L.filter(function(v){ return v.im.closest(".dfig").dataset.draw === PEN.last; })[0] || L[0];
  if (!v){ var near = pics().sort(function(a, b){ var ra = contentRect(a), rb = contentRect(b); return Math.abs(ra.top + ra.height / 2 - innerHeight / 2) - Math.abs(rb.top + rb.height / 2 - innerHeight / 2); })[0];
    if (!near || again) return; near.scrollIntoView({block: "center"}); return instOn(t, true); }   // none in view: the nearest picture comes into view
  var cr = instRoom(v.im), k = kOf(v.im), D = INST[t].make(k), r = contentRect(v.im);
  var x = t === "ruler" ? v.l + Math.min(v.w * 0.06, 30) : (v.l + v.r) / 2, y = t === "ruler" ? Math.min(v.t + (v.b - v.t) * 0.5, v.b - D.h * k) : Math.min(v.b - 8 * k, Math.max(v.t + 53 * k, v.t + (v.b - v.t) * 0.8));
  x = Math.min(x, railLeft() - (D.w - D.ox) * k); if (cr) x = Math.min(x, cr.right - 4 - (D.w - D.ox) * k); x = Math.max(x, 6 + D.ox * k); y = Math.max(y, top + 4 + D.oy * k);   // clear of the tool rail and the timer bar
  var st = PEN.inst[t] = {t: t, on: v.im.closest(".dfig").dataset.draw, im: v.im, rx: (x - r.left) / r.width, ry: (y - r.top) / r.height, a: 0, k: 0};
  var el = st.el = document.createElement("div"); el.className = "inst i-" + t; el.dataset.inst = t; el.tabIndex = 0; el.setAttribute("role", "img"); el.setAttribute("aria-label", INST[t].name);
  instLayer().appendChild(el); instPlace(t);
  var mode = null, p0, s0;
  el.addEventListener("pointerdown", function(e){ e.preventDefault(); e.stopPropagation(); el.setPointerCapture(e.pointerId); el.focus({preventScroll: true});
    mode = e.target.closest("[data-turn]") ? "turn" : "move"; p0 = [e.pageX, e.pageY]; s0 = {x: st.x, y: st.y, a: st.a - Math.atan2(e.pageY - st.y, e.pageX - st.x) * 180 / Math.PI}; el.classList.add("held"); });
  el.addEventListener("pointermove", function(e){ if (!mode) return;
    if (mode === "move"){ st.x = s0.x + e.pageX - p0[0]; st.y = s0.y + e.pageY - p0[1]; } else st.a = s0.a + Math.atan2(e.pageY - st.y, e.pageX - st.x) * 180 / Math.PI;
    instDraw(st); });
  var up = function(){ if (!mode) return; mode = null; el.classList.remove("held"); instPin(st); instPlace(t); };
  el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
  el.addEventListener("keydown", function(e){ var m = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}[e.key], f = e.shiftKey ? 10 : 1;
    if (m){ e.preventDefault(); st.x += m[0] * f; st.y += m[1] * f; } else if (e.key === "[" || e.key === "]"){ e.preventDefault(); st.a += (e.key === "]" ? 1 : -1) * f; } else return; instDraw(st); instPin(st); }); }
// after a move, it belongs to the picture under its zero (ruler) or centre (protractor), or the nearest one
function instPin(st){ var vx = st.x - scrollX, vy = st.y - scrollY, best = null, d = 1e9;
  pics().forEach(function(im){ var r = contentRect(im), dx = Math.max(r.left - vx, 0, vx - r.left - r.width), dy = Math.max(r.top - vy, 0, vy - r.top - r.height), dd = Math.hypot(dx, dy); if (dd < d){ d = dd; best = im; } });
  if (!best) return; var r = contentRect(best); st.on = best.closest(".dfig").dataset.draw; st.im = best; st.rx = (vx - r.left) / r.width; st.ry = (vy - r.top) / r.height; }
// the instruments lie in a layer the size of the page, so one pushed past the edge never makes the page scroll sideways
function instLayer(){ var l = document.querySelector(".instlayer"); if (!l){ l = document.createElement("div"); l.className = "instlayer"; document.body.appendChild(l); }
  l.style.height = document.documentElement.scrollHeight + "px"; return l; }
function instPlace(t){ var st = PEN.inst[t], im = picOf(st); instLayer(); st.el.hidden = !im; if (!im) return; st.im = im;
  var r = contentRect(im), k = kOf(im); st.x = scrollX + r.left + st.rx * r.width; st.y = scrollY + r.top + st.ry * r.height;
  instRoom(im); if (Math.abs(k - st.k) > 1e-3 || st.room !== INST_ROOM){ st.k = k; st.room = INST_ROOM; st.D = INST[t].make(k); st.el.innerHTML = '<svg viewBox="0 0 ' + st.D.w + ' ' + st.D.h + '" aria-hidden="true">' + st.D.svg + '</svg>'; }
  // a picture scrolled out of its column (a single question's set-up scrolls on its own) takes its instrument with it
  var col = im.closest(".qside, .aside"), cr = col && col.getBoundingClientRect(), vy = st.y - scrollY;
  if (cr && (vy < cr.top || vy > cr.bottom)){ st.el.hidden = true; return; }
  instDraw(st); }
function instDraw(st){ var D = st.D, k = st.k, el = st.el;
  el.style.width = D.w * k + "px"; el.style.height = D.h * k + "px"; el.style.left = (st.x - D.ox * k) + "px"; el.style.top = (st.y - D.oy * k) + "px";
  el.style.transformOrigin = D.ox * k + "px " + D.oy * k + "px"; el.style.transform = "rotate(" + st.a + "deg)"; }
function instOff(t){ var st = PEN.inst[t]; if (st && st.el) st.el.remove(); delete PEN.inst[t]; }
function instAll(){ Object.keys(PEN.inst).forEach(instPlace); }
window.addEventListener("resize", function(){ document.querySelectorAll(".dfig").forEach(figDraw); instAll(); });
// on a single question the set-up scrolls in its own column: the ruler and protractor move with their picture
document.addEventListener("scroll", function(e){ if (e.target !== document && Object.keys(PEN.inst).length) instAll(); }, true);
// a drawer opening reflows the page: drawings and instruments follow their pictures (the check, 24 Dec: lines sat off the diagram)
if (window.ResizeObserver){ var RO = new ResizeObserver(function(){ document.querySelectorAll(".dfig").forEach(figDraw); if (Object.keys(PEN.inst).length) instAll(); });
  RO.observe(document.body); var mainEl = document.getElementById("main"); if (mainEl) RO.observe(mainEl);
  document.addEventListener("transitionend", function(e){ if (e.target && e.target.id === "ltDrawer"){ document.querySelectorAll(".dfig").forEach(figDraw); instAll(); } }); }

function renderSheet(){
  examMode(false); pcase(false);
  var d = paperDef(), nm = d.name.replace(/^Jun /, "June ").replace(/^Nov /, "November ").replace(/^Jan /, "January "), L = sheetParts();
  // a part drawn on the same picture as the part before it ("Draw a best fit curve" after "Plot the data") shares it
  var body = L.map(function(x, i){ var same = i && L[i - 1].q === x.q && L[i - 1].fig === x.fig, own = same ? x.own.replace(FIGP, "") : x.own;
    var txt = same || own.indexOf(x.fig) >= 0 ? own : x.fig + "\n\n" + own;
    return '<div class="pgrp"><div class="ppart"><div class="plab">' + esc(x.p.label) + '</div><div class="pbody">' + para(txt).replace(/_{2,}/g, '<span class="pgap"></span>') + '</div><div class="pmk">(' + x.p.marks + ')</div></div></div>'; }).join("").replace(/<\/div><\/div><div class="pgrp"><div class="ppart"><div class="plab">([^<]*)<\/div><div class="pbody">(?!<figure)/g, '</div><div class="ppart"><div class="plab">$1</div><div class="pbody">');
  $("#main").innerHTML = '<div class="headrow noprint"><div class="grow">' + back("map", "Back") + '<h1 class="title">' + esc(nm) + ': diagram sheet</h1></div>' +
      '<button class="btn main" data-print>' + ic("print") + 'Print</button></div>' +
    '<article class="pdoc"><header class="phead"><p>Pearson Edexcel International GCSE Physics</p><h1>' + esc(nm) + ': diagram sheet</h1><p><b>Print at 100%</b>, not "fit to page", so that measurements on the diagrams are right.</p>' +
      '<p class="pname">Name<span class="pgap wide"></span></p></header>' + body + '<p class="pend">End of diagram sheet</p></article>';
}
function renderPrint(scheme){
  examMode(false); pcase(false);
  var d = paperDef(), qs = {}, order = [], nm = d.name.replace(/^Jun /, "June ").replace(/^Nov /, "November ").replace(/^Jan /, "January ");
  EXAM.forEach(function(p){ var q = p.id.replace(/.*-Q(\d+).*/, "$1"); if (!qs[q]){ qs[q] = []; order.push(q); } qs[q].push(p); });
  var pp = (WHOLE.id.match(/-(\dP)-/) || [])[1], mins = pp === "1P" ? "2 hours" : "1 hour 15 minutes";
  var body = order.map(function(q){
    var ps = qs[q], tot = ps.reduce(function(a, p){ return a + p.marks; }, 0);
    var inner = ps.map(function(p){
      if (scheme) return '<div class="ppart"><div class="plab">' + esc(p.label) + '</div><div class="pbody">' + p.ms.map(function(m){ return '<p>' + rich(m) + '</p>'; }).join("") +
        // the scheme's own notes ("allow ...", "ignore ...", "reject ..."), as printed, with no label of ours
        // an alternative answer reads "allow ...", a wrong one "reject ...", as Pearson's schemes write them
        (p.accepted || []).map(function(x){ return [x, "allow "]; }).concat((p.opts && p.opts.length ? [] : p.rejected || []).map(function(x){ return [x, "reject "]; })).map(function(x){
          return '<p class="pms-k">' + (SCHEMEWORD.test(x[0]) || /\b(ignored?|condoned?|accepted|allowed|rejected)\b/i.test(x[0]) ? '' : x[1]) + rich(x[0]) + '</p>'; }).join("") + '</div><div class="pmk">(' + p.marks + ')</div></div>';
      return ((p.print || {}).pre || []).map(function(x){ return '<div class="ppre">' + para(x).replace(/_{2,}/g, '<span class="pgap"></span>') + '</div>'; }).join("") + printPart(p);
    });
    var totp = '<p class="ptot">(Total for Question ' + q + ' = ' + tot + ' mark' + (tot === 1 ? '' : 's') + ')</p>';
    return '<section class="pq">' + inner.map(function(x, i){ return '<div class="pgrp">' + (i ? '' : '<h2><span>' + q + '</span></h2>') + x + (i === inner.length - 1 ? totp : '') + '</div>'; }).join("") + '</section>';
  }).join("");
  $("#main").innerHTML = '<div class="headrow noprint"><div class="grow">' + back("map", "Back") + '<h1 class="title">' + esc(d.name) + (scheme ? ': mark scheme' : '') + '</h1></div>' +
      '<button class="btn main" data-print>' + ic("print") + 'Print</button></div>' +
    '<article class="pdoc">' +
      '<header class="phead"><p>Pearson Edexcel International GCSE Physics</p><h1>' + esc(nm) + (scheme ? ': mark scheme' : '') + '</h1>' +
      (scheme ? '' : '<p>Time: ' + mins + ' · Total marks: ' + d.marks + '</p><p class="pname">Name<span class="pgap wide"></span></p>') + '</header>' +
      body + '<p class="pend">' + (scheme ? 'End of mark scheme' : 'End of paper') + '</p></article>';
}
document.addEventListener("click", function(e){ if (e.target.closest("[data-print]")) window.print(); });

window.COSMOS_VIEWS = {
  route: function(h){
    SOLO = null; examMode(false); pcase(false);
    if (h === "print" || h === "scheme" || h === "sheet"){ if (!printable() || h === "sheet" && !sheetParts().length || h === "scheme" && schemeHeld()){ location.replace("#paper"); return true; }
      renderNav(h); if (h === "sheet") renderSheet(); else renderPrint(h === "scheme"); return true; }
    var m = h.match(/^(S\d+)\/(learn|exam|spot)(?:\/(.+))?$/);
    if (h === "marked"){ if (!paperDef()) return false; var done = resumePaper(PKEY + "-done");   // the last marked sitting
      if (!done){ location.replace("#paper"); return true; } renderNav("paper"); done.saved = done.viewOnly = done.lostSaved = true; RV = done; renderReviewResults(); return true; }
    if (h === "paper"){ if (!paperDef()) return false;
      try { if (sessionStorage.getItem("lk-show-done") === PKEY){ sessionStorage.removeItem("lk-show-done"); var dn = resumePaper(PKEY + "-done");
        if (dn){ renderNav("paper"); dn.saved = dn.viewOnly = dn.lostSaved = true; RV = dn; renderReviewResults(); return true; } } } catch (e) {}
      renderNav("paper"); RV = RVS.paper || (RVS.paper = resumePaper()) || null; if (RV && RV.kind === "paper" && RV.started && !RV.submitted){ renderReviewTest(); if (RV.y) setTimeout(function(){ window.scrollTo(0, RV.y); }, 60); } else if (RV && RV.kind === "paper" && RV.submitted) renderReviewResults(); else renderPaperIntro(); return true; }
    if (h === "review"){ RV = RVS.review || (RVS.review = resumeReview()) || null; renderNav("review"); if (RV && RV.started && !RV.submitted) renderReviewTest(); else if (RV && RV.submitted) renderReviewResults(); else renderReviewIntro(); return true; }
    if (!/^S\d+\/exam\/./.test(h)) try { sessionStorage.removeItem(RUNKEY); } catch (e) {}   // a run ends when the student leaves its questions
    var g = h.match(/^go\/(all|S\d+(?:\.\d+)?|P\d+\.\d+P?)$/);
    if (g) { if (startRun(g[1])) return true; location.replace("#map"); return true; }
    if (!m || !STAR[m[1]]) return false;
    var s = STAR[m[1]];
    if (m[2] === "spot"){ location.replace(checkUrl(s.id, "spot")); return true; }
    renderNav(s.id);
    if (m[2] === "learn") renderLearn(s);
    else if (m[3] && LEVELS.some(function(x){ return x[0] === m[3]; })){ setLevel(s.id, m[3]); renderExamList(s); }
    else if (m[3]) renderPart(s, decodeURIComponent(m[3]));
    else renderExamList(s);
    return true;
  },
  click: function(e){
    var h = location.hash.slice(1), m = h.match(/^(S\d+)\/exam\/(.+)$/);
    if (m && STAR[m[1]]) { partClick(e, STAR[m[1]], decodeURIComponent(m[2])); return; }
    if (h === "review" || h === "paper") reviewClick(e);
  },
  parts: partsOf, results: results
};
document.addEventListener("click", function(e){ window.COSMOS_VIEWS.click(e); });
// where the student was on a paper they are sitting, so Carry on opens there (the review, 24 Dec)
(function(){ var t = null; addEventListener("scroll", function(){ if (!RV || RV.kind !== "paper" || !RV.started || RV.submitted || RV.paused) return;
  clearTimeout(t); t = setTimeout(function(){ RV.y = Math.round(window.scrollY); keepPaper(); }, 400); }, {passive: true}); })();

/* ---------- Join the boxes (25 Dec, John: "a function to kind of draw a line") ----------
   A part that asks for straight lines from box to box keeps the paper's own picture. A line goes from dot to dot:
   press a box and then a box in the other column, or drag from one to the other. Pressing the same two boxes again,
   or the line itself, takes it away. The dots and the lines the scheme rewards are in data/exam/join-lines.json, so
   the website marks it: the scheme's own rules for extra lines (minus one each, or the box's mark lost). */
var JSEL = null, JHIST = {};
function joinKey(p){ return RV && RV.B && RV.B.some(function(b){ return b.part === p; }) ? RV.id + "@" + (RV.started || 0) + "/join/" + p.id : null; }
function joinGet(p, st){ var k = joinKey(p); return k ? drawGet(k) : (st && st.jn) || []; }
function joinPut(p, st, l){ var k = joinKey(p); if (k) drawPut(k, l); else if (st) st.jn = l; }
function samePair(a, b){ return a[0] === b[0] && a[1] === b[1]; }
function inList(l, x){ return (l || []).some(function(y){ return samePair(x, y); }); }
// the marks: which scheme points the lines earn, so the marking shows the scheme with its points ticked
function joinMark(p, lines){
  var j = p.join, pts = [], ticks = {}, mine = lines.filter(function(x){ return !inList(j.given, x); });
  p.ms.forEach(function(m, i){ if (isPoint(p, i)) pts.push(i); });
  var ok = function(x){ return inList(j.key, x) || inList(j.alt, x); };
  var won = j.key.map(function(k, n){
    var from = mine.filter(function(x){ return x[0] === k[0]; });
    var hit = from.some(function(x){ return samePair(x, k) || (inList(j.alt, x) && x[0] === k[0]); });
    return hit && (j.minus || from.every(ok)); });
  var got = won.filter(Boolean).length;
  if (j.minus) got = Math.max(0, got - mine.filter(function(x){ return !ok(x); }).length);
  if (j.need){ pts.forEach(function(i, n){ if (got >= j.need[n]) ticks[i] = true; }); got = Math.min(p.marks, pts.filter(function(i){ return ticks[i]; }).length); }
  else { var left = got; pts.forEach(function(i, n){ if (n < won.length && won[n] && left > 0){ ticks[i] = true; left--; } }); }
  var boxOk = function(l){ return j.minus || mine.filter(function(x){ return x[0] === l; }).every(ok); };
  return {got: got, ticks: ticks, right: lines.map(function(x){ return inList(j.given, x) ? null : ok(x) && boxOk(x[0]); })};
}
// the picture: a layer of lines over it, and a press target over each box (the row of the dot, out to the edge)
function joinMount(f, p, st, lock, onChange){
  var im = f.querySelector("img"), j = p.join; if (!im) return; if (f.querySelector(".jlay")){ if (f._jdraw) f._jdraw(); return; }
  f.classList.add("slotfig", "joinfig");
  var lay = document.createElement("div"); lay.className = "jlay"; f.appendChild(lay);
  var hit = function(side, i){ var d = j[side][i], col = j[side], up = i ? (col[i - 1][1] + d[1]) / 2 : Math.max(0, d[1] - (col[1] ? (col[1][1] - col[0][1]) / 2 : 10)),
      dn = i < col.length - 1 ? (col[i + 1][1] + d[1]) / 2 : Math.min(100, d[1] + (i ? (d[1] - col[i - 1][1]) / 2 : 10));
    return side === "L" ? {l: 0, r: d[0] + 2, t: up, b: dn} : {l: d[0] - 2, r: 100, t: up, b: dn}; };
  var draw = function(){
    var lines = joinGet(p, st), res = lock && st.jres, h = '<svg class="jsvg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">';
    if (lock && res) j.key.forEach(function(k){ if (!inList(lines, k) && !lines.some(function(x){ return x[0] === k[0] && inList(j.alt, x); }))
      h += '<line class="jmiss" x1="' + j.L[k[0]][0] + '" y1="' + j.L[k[0]][1] + '" x2="' + j.R[k[1]][0] + '" y2="' + j.R[k[1]][1] + '"/>'; });
    lines.forEach(function(x, n){ var c = lock && res ? (res.right[n] == null ? "" : res.right[n] ? " jok" : " jno") : "";
      if (inList(j.given, x)) return;
      h += '<line class="jl' + c + '" x1="' + j.L[x[0]][0] + '" y1="' + j.L[x[0]][1] + '" x2="' + j.R[x[1]][0] + '" y2="' + j.R[x[1]][1] + '"/>'; });
    if (JSEL && JSEL.f === f && JSEL.to) h += '<line class="jl jrub" x1="' + JSEL.x + '" y1="' + JSEL.y + '" x2="' + JSEL.to[0] + '" y2="' + JSEL.to[1] + '"/>';
    h += '</svg>';
    // a tick or a cross at the middle of each marked line, so colour is never the only sign
    if (lock && res) lines.forEach(function(x, n){ if (res.right[n] == null) return; var a = j.L[x[0]], b = j.R[x[1]];
      h += '<span class="jbadge ' + (res.right[n] ? "ok" : "no") + '" style="left:' + (a[0] + (b[0] - a[0]) * 0.2) + '%;top:' + (a[1] + (b[1] - a[1]) * 0.2) + '%">' + ic(res.right[n] ? "tick" : "cross") + '</span>'; });
    ["L", "R"].forEach(function(side){ j[side].forEach(function(d, i){ var r = hit(side, i), on = JSEL && JSEL.f === f && JSEL.side === side && JSEL.i === i;
      h += '<button class="jbox' + (on ? " on" : "") + '" data-jside="' + side + '" data-ji="' + i + '"' + (lock ? " disabled" : "") + ' style="left:' + r.l + '%;width:' + (r.r - r.l) + '%;top:' + r.t + '%;height:' + (r.b - r.t) + '%" aria-label="' + (side === "L" ? "Left" : "Right") + ' box ' + (i + 1) + '"></button>' +
        '<span class="jdot' + (on ? " on" : "") + '" style="left:' + d[0] + '%;top:' + d[1] + '%"></span>'; }); });
    lay.innerHTML = h;
    lay.style.left = im.offsetLeft + "px"; lay.style.top = im.offsetTop + "px"; lay.style.width = im.offsetWidth + "px"; lay.style.height = im.offsetHeight + "px"; };
  if (!im.complete) im.addEventListener("load", function(){ draw(); }, {once: true});
  if (window.ResizeObserver) new ResizeObserver(function(){ if (f._jdraw) f._jdraw(); }).observe(im);
  var pt = function(e){ var r = im.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; };
  var boxAt = function(e){ var x = pt(e), out = null; ["L", "R"].forEach(function(side){ j[side].forEach(function(d, i){ var r = hit(side, i); if (x[0] >= r.l && x[0] <= r.r && x[1] >= r.t && x[1] <= r.b) out = {side: side, i: i}; }); }); return out; };
  var toggle = function(a, b){ var x = a.side === "L" ? [a.i, b.i] : [b.i, a.i], l = joinGet(p, st).slice(), H = JHIST[p.id] || (JHIST[p.id] = {u: [], r: []});
    if (inList(j.given, x)) return; H.u.push(l.slice()); H.r = [];
    var k = l.findIndex(function(y){ return samePair(x, y); }); if (k >= 0) l.splice(k, 1); else l.push(x);
    joinPut(p, st, l); onChange(); setTimeout(function(){ if (f._jdraw) f._jdraw(); }); };
  if (!lock){
    var down = null;
    lay.addEventListener("pointerdown", function(e){ var b = boxAt(e); if (!b) return; e.preventDefault();
      if (JSEL && JSEL.f === f && JSEL.side !== b.side){ toggle(JSEL, b); JSEL = null; draw(); return; }   // second press: the line
      var d = j[b.side][b.i]; JSEL = {f: f, side: b.side, i: b.i, x: d[0], y: d[1]}; down = {id: e.pointerId, moved: false, x: e.clientX, y: e.clientY}; try { lay.setPointerCapture(e.pointerId); } catch (x) {} draw(); });
    lay.addEventListener("pointermove", function(e){ if (!down || !JSEL) return; if (!down.moved){ if (Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8) return; down.moved = true; } JSEL.to = pt(e); draw(); });
    lay.addEventListener("pointerup", function(e){ if (!down) return; var b = boxAt(e), m = down.moved; down = null; if (JSEL) JSEL.to = null;
      if (m && b && JSEL && b.side !== JSEL.side){ toggle(JSEL, b); JSEL = null; } else if (m) JSEL = null;   // dragged into nothing: no line
      draw(); });
    lay.addEventListener("keydown", function(e){ var t = e.target.closest && e.target.closest(".jbox"); if (!t || (e.key !== "Enter" && e.key !== " ")) return; e.preventDefault();
      var b = {side: t.dataset.jside, i: +t.dataset.ji}; if (JSEL && JSEL.f === f && JSEL.side !== b.side){ toggle(JSEL, b); JSEL = null; } else { var d = j[b.side][b.i]; JSEL = {f: f, side: b.side, i: b.i, x: d[0], y: d[1]}; } draw();
      var again = lay.querySelector('.jbox[data-jside="' + b.side + '"][data-ji="' + b.i + '"]'); if (again) again.focus(); });
    var acts = document.createElement("div"); acts.className = "jacts";
    var mk = /Mac/.test(navigator.platform) ? "Cmd" : "Ctrl";
    acts.innerHTML = '<button class="btn ico" data-jundo title="Undo (' + mk + '+Z)" aria-label="Undo">' + ic("undo") + '</button><button class="btn ico" data-jredo title="Redo (' + mk + '+Shift+Z)" aria-label="Redo">' + ic("undo", "flip") + '</button>';
    var qs = f.closest(".qsplit"), slot = qs && qs.querySelector(".abox .jslot"); (slot || f).appendChild(acts);
    acts.addEventListener("click", function(e){ var H = JHIST[p.id] || (JHIST[p.id] = {u: [], r: []}), now = joinGet(p, st);
      if (e.target.closest("[data-jundo]") && H.u.length){ H.r.push(now); joinPut(p, st, H.u.pop()); }
      else if (e.target.closest("[data-jredo]") && H.r.length){ H.u.push(now); joinPut(p, st, H.r.pop()); } else return;
      JSEL = null; onChange(); f._jdraw(); });
    JLAST = {acts: acts};
  } else if (st.jres){ var key = document.createElement("p"); key.className = "jkey";
    var rr = st.jres.right, ln = joinGet(p, st), missing = j.key.some(function(k){ return !inList(ln, k) && !ln.some(function(x){ return x[0] === k[0] && inList(j.alt, x); }); });
    key.innerHTML = (rr.indexOf(true) >= 0 ? '<span><span class="jk ok">' + ic("tick") + '</span>right</span>' : '') + (rr.indexOf(false) >= 0 ? '<span><span class="jk no">' + ic("cross") + '</span>not right</span>' : '') +
      (missing ? '<span><span class="jk miss"></span>a line the mark scheme wanted</span>' : '');
    f.appendChild(key); }
  f._jdraw = function(){ draw(); var H = JHIST[p.id] || {u: [], r: []}, sc = f.closest(".qsplit") || f, u = sc.querySelector("[data-jundo]"), r = sc.querySelector("[data-jredo]"); if (u) u.disabled = !H.u.length; if (r) r.disabled = !H.r.length; };
  f._jdraw();
}
var JLAST = null;
// Ctrl+Z and Ctrl+Shift+Z (Cmd on a Mac) undo and redo the last lines drawn, unless the student is typing
document.addEventListener("keydown", function(e){ if (!JLAST || !(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "z" || /^(TEXTAREA|INPUT)$/.test((document.activeElement || {}).tagName) || !document.body.contains(JLAST.acts)) return;
  var b = JLAST.acts.querySelector(e.shiftKey ? "[data-jredo]" : "[data-jundo]"); if (b){ e.preventDefault(); b.click(); } });
document.addEventListener("keydown", function(e){ if (e.key === "Escape" && JSEL){ var f = JSEL.f; JSEL = null; if (f._jdraw) f._jdraw(); } });
function joinFig(root, p){ var src = "fig/" + p.join.fig + ".webp", f = null;
  [].slice.call(root.querySelectorAll(".qfig img")).forEach(function(im){ if (im.getAttribute("src") === src && im.closest(".qfig").style.display !== "none") f = im.closest(".qfig"); });
  return f; }
// every join part on the screen: a single question, or the parts of a paper, test or topic review
function joinAll(){
  if (RV && RV.B && document.querySelector("#main .ritem[data-b]")) RV.B.forEach(function(b, k){ var p = b.part; if (!p.join) return;
    var it = document.querySelector('#main .ritem[data-b="' + k + '"]'), f = it && joinFig(it, p); if (f) joinMount(f, p, b, !!RV.submitted, function(){ keepPaper(); }); });
  else if (JONE){ var f = joinFig(document.getElementById("main"), JONE.p); if (f) joinMount(f, JONE.p, JONE.st, !!JONE.st.committed, JONE.change); }
}
var JONE = null;

/* ---------- Handing in a paper with parts left (John, 25 Dec: "What we don't want to do is have them answer 1 or 2, have
   to go off somewhere and thus kind of record that as a mark") ----------
   Leaving a paper keeps it, paused, and nothing is saved. Handing it in with parts blank asks first: with under half the
   marks answered, "Have you finished?" (Not yet keeps it paused); otherwise how many are left. A paper handed in early with
   blanks is saved as " early", one with under half answered as " few"; only those can later be set aside as Not counted,
   so a real low mark always counts (docs/hub.md "Papers not finished"). Time running out asks nothing, unless almost nothing
   was answered. */
function finBack(){ var b = document.querySelector("#main [data-submit]"); if (b) b.focus(); }
function finishCard(left, tm, of){
  var m = document.getElementById("finCard"), few = tm * 2 < of, what = RV.test ? "test" : "paper";
  if (!m){ m = document.createElement("div"); m.id = "finCard"; m.className = "modal"; document.body.appendChild(m);
    m.addEventListener("click", function(e){ var t = e.target.closest("[data-fin-go]");
      if (t){ m.classList.remove("open"); RV.early = !RV.over || RV.everOff; submitReview(); return; }
      if (e.target === m || e.target.closest("[data-fin-no]")){ m.classList.remove("open");
        var p = e.target.closest("[data-fin-no]") && m.dataset.few && document.querySelector("#main [data-pause]"); if (p) p.click(); else finBack(); } });
    document.addEventListener("keydown", function(e){ if (!m.classList.contains("open")) return; if (e.key === "Escape"){ m.classList.remove("open"); finBack(); }
      if (e.key === "Tab"){ var f = [].slice.call(m.querySelectorAll("button")), i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); } }); }
  m.dataset.few = few ? "1" : "";
  var n = left + (left === 1 ? " part" : " parts");
  m.innerHTML = '<div class="mbox finbox" role="dialog" aria-modal="true" aria-labelledby="finT"><div class="mbody">' +
    (few ? '<h2 id="finT">Have you finished this ' + what + '?</h2><p>' + tm + ' of ' + of + ' marks answered and ' + n + ' left. With under half answered it has no grade and doesn\u2019t count towards your average.</p>'
         : '<h2 id="finT">Submit with ' + n + ' not answered?</h2><p>A part left blank scores 0.</p>') + '</div>' +
    '<div class="mfoot"><button class="btn" data-fin-no>' + (few ? 'Not yet' : 'Keep going') + '</button><button class="btn done" data-fin-go>' + (few ? 'Yes, I\u2019ve finished' : 'Submit') + '</button></div></div>';
  m.classList.add("open"); m.querySelector("[data-fin-no]").focus();
}
// a flagged sitting set aside as Not finished, or counted again: signed in, the hub moves its rows (live.js); for the
// made-up students this page moves them itself, the same way, so every other page leaves them out too
/* A weak spots paper added to the record (John, 26 Dec: "the option of whether they want to add to their record"): off until
   the student presses Add to my record, and can be taken off again. lk-on-record {sit: true}; signed in, the hub reads it
   (its rows count only then); for the made-up students the lk-papers copy takes its grade and counts. */
/** whether a saved sitting (an lk-papers entry) counts in the average exam grade: not mostly blank, not set aside, and a
    fair paper without notes, or a weak spots paper without notes that the student added to their record */
function paperCounts(x){ var m = /(?:-(weak|redo|challenge))?(-long|-calc)?(-notes)?$/.exec(x.id || ""), kind = m && m[1] || "fair", one = !!(m && m[2]), notes = !!(m && m[3]);
  return !x.few && !x.aside && !notes && !one && (kind === "fair" || kind === "weak" && onRecord(x.sit)); }
function onRecord(sit){ try { return !!(JSON.parse(localStorage.getItem("lk-on-record")) || {})[sit]; } catch (e) { return false; } }
function setRecord(sit, on){ try { var r = JSON.parse(localStorage.getItem("lk-on-record")) || {}; if (on) r[sit] = true; else delete r[sit]; localStorage.setItem("lk-on-record", JSON.stringify(r));
  var ps = JSON.parse(localStorage.getItem("lk-papers")) || []; ps.forEach(function(x){ if (x.sit === sit){ x.counts = paperCounts(x); x.grade = x.counts ? x.screen || null : null; } }); localStorage.setItem("lk-papers", JSON.stringify(ps));
  } catch (e) {} }   // signed in, live.js notices lk-on-record and saves it
document.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest("[data-onrec]"); if (!b || !RV || !RV.sit) return;
  setRecord(RV.sit, !onRecord(RV.sit)); keepScroll(renderReviewResults); });
function asideOf(sit){ try { return !!(JSON.parse(localStorage.getItem("lk-not-counted")) || {})[sit]; } catch (e) { return false; } }
function canAside(){ return !window.COSMOS_HUB || (COSMOS_HUB.setsAside && COSMOS_HUB.setsAside()); }
function setAside(sit, on){ try {
  var nc = JSON.parse(localStorage.getItem("lk-not-counted")) || {}; if (on) nc[sit] = true; else delete nc[sit]; localStorage.setItem("lk-not-counted", JSON.stringify(nc));
  if (!window.COSMOS_HUB){
    var away = JSON.parse(localStorage.getItem("lk-set-aside")) || [], mine = function(r){ return String(r.id || "").indexOf(sit + "-") === 0; };
    if (on) Object.keys(localStorage).filter(function(k){ return /^lk-[a-z]+-results$/.test(k); }).forEach(function(k){ var a = JSON.parse(localStorage.getItem(k)) || [];
      a.filter(mine).forEach(function(r){ r._from = k; away.push(r); }); localStorage.setItem(k, JSON.stringify(a.filter(function(r){ return !mine(r); }))); });
    else { away.filter(mine).forEach(function(r){ var k = r._from; delete r._from; var a = JSON.parse(localStorage.getItem(k)) || []; a.push(r); localStorage.setItem(k, JSON.stringify(a)); }); away = away.filter(function(r){ return !mine(r); }); }
    localStorage.setItem("lk-set-aside", JSON.stringify(away));
    var ps = JSON.parse(localStorage.getItem("lk-papers")) || []; ps.forEach(function(x){ if (x.sit === sit){ x.aside = on; x.counts = paperCounts(x); } }); localStorage.setItem("lk-papers", JSON.stringify(ps));
  }
  sessionStorage.setItem("lk-show-done", PKEY); location.reload(); } catch (e) {} }
function asideHTML(){ if (!RV.saved || !RV.sit || !RV.flag || !canAside() || RV.test && TEST && (TEST.kind !== "fair" || TEST.notes || TEST.type)) return "";   // a made test that never counts, or counts only when added to the record, has no second control
  return asideOf(RV.sit) ? '<div class="aside-row"><span class="tagnc">Not counted</span><button class="btn" data-recount>Count it</button></div>'
    : '<div class="aside-row"><button class="btn" data-setaside>Don\'t count it</button></div>'; }
document.addEventListener("click", function(e){ if (!RV || !RV.sit) return;
  if (e.target.closest("[data-setaside]")) setAside(RV.sit, true); else if (e.target.closest("[data-recount]")) setAside(RV.sit, false); });
})();
