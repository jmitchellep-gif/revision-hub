/* One script for every topic page (topic/<topic>.html), moved out of radioactivity.html on 22 Dec.
   The page sets window.COSMOS_PAGE = {slug, name, t (topic number), lab: {file, name} or null, demo: {...} or null},
   then loads ../data.js, ../stars.js, ../student.js, <slug>-stars.js and <slug>-learn.js if they exist, <slug>-exam.js,
   ../questions/mark.js, ../questions/<slug>-data.js, this file and topic-views.js.
   Without <slug>-stars.js the stars come from stars.js and data.js, and counts from the question and exam files.
   Anything not built yet opens the "Under construction" card. */
var PAGE = window.COSMOS_PAGE || {slug: "radioactivity", name: "Radioactivity", t: 7};
var QD = (window.LK_QUESTIONS || {})[PAGE.slug] || {items: []}, EXI = window.COSMOS_EXAM_INFO || {}, LEARN0 = window.COSMOS_LEARN || {};
var T = window.COSMOS_TOPIC || (function(){
  var pts = {}; ((window.LK && window.LK.points) || []).forEach(function(p){ pts[p.id] = p; });
  return {topic: PAGE.name, stars: (window.LK_STARS || []).filter(function(s){ return s.t === PAGE.t; }).map(function(s){
    return {id: s.id, name: s.n, sub: s.sub, pts: s.pts.map(function(id){ var p = pts[id] || {}; return {id: id, k: p.k || "", m: p.m || ""}; })}; })};
})(), S = T.stars;
S.forEach(function(s){   // fill in counts the topic's stars file doesn't give
  var its = QD.items.filter(function(i){ return i.star === s.id; }), chk = its.filter(function(i){ return (i.use || ["check"]).indexOf("check") >= 0; });
  if (!s.check){ var ty = {}; chk.forEach(function(i){ ty[i.type] = (ty[i.type] || 0) + 1; });
    s.check = {questions: chk.length, versions: chk.reduce(function(a, i){ return a + (i.variants ? i.variants.length : 1); }, 0), types: ty}; }
  if (s.spot == null) s.spot = chk.filter(function(i){ return i.type === "spot"; }).length;
  if (s.practice == null) s.practice = its.filter(function(i){ return (i.use || []).indexOf("practice") >= 0; }).length;
  if (!s.exam) s.exam = EXI[s.id] || {parts: 0, marks: 0, papers: 0};
  if (!s.lab) s.lab = (PAGE.lab && PAGE.lab.stars && PAGE.lab.stars[s.id]) || [];   // from sims/lab-map.js
});
function hasLearn(s){ return s.pts.some(function(p){ return LEARN0[p.id]; }); }
function hasLab(s){ return !!(PAGE.lab && s.lab.length); }
/* A star's Star check (10 questions) is in its simulation where a lab section covers it (John, 24 Dec), as on Home.
   A fading star's quick check (5 questions), and stars with no lab, use the question page. */
function checkUrl(id, what){
  var st = S.filter(function(x){ return x.id === id; })[0], L = st && st.lab, d = DEMO[id];
  if (what === "check" && PAGE.lab && L && L.length && L[0].sim && !(d && d.state === "fading"))
    return "../sims/" + (L[0].file || PAGE.lab.file) + "?route=" + (window.LK_ROUTE || "4PH1") + "#sim=" + L[0].sim + "&mode=check&from=" + id;
  return "../questions/index.html?topic=" + PAGE.slug + "#" + id + "/" + what;
}
/* "Under construction": the same centred card as Home's, no × (closes on Done, Esc or a click outside) */
function uc(name){
  var m = document.getElementById("ucCard");
  if (!m){ m = document.createElement("div"); m.id = "ucCard"; m.className = "modal";
    m.innerHTML = '<div class="mbox" role="dialog" aria-modal="true" aria-labelledby="ucT"><div class="mbody"><span class="uc-k">Under construction</span><h2 id="ucT"></h2></div><div class="mfoot"><span></span><button class="btn done" data-uc-done>Done</button></div></div>';
    document.body.appendChild(m);
    m.addEventListener("click", function(e){ if (e.target === m || e.target.closest("[data-uc-done]")) m.classList.remove("open"); });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape") m.classList.remove("open"); }); }
  m.querySelector("#ucT").textContent = name; m.classList.add("open"); m.querySelector("[data-uc-done]").focus();
}
window.COSMOS_UC = uc;
var VIEWS = {parts: function(id){ return window.COSMOS_VIEWS ? window.COSMOS_VIEWS.parts(id) : []; }}; // route-aware (4SD0 skips Paper 2P)
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
/** A star's name: an equation in it, such as "acceleration (F = ma)", never breaks across lines (John: equations always on one line). */
function nm(s){ return esc(s).replace(/\S+ \([^()]*=[^()]*\)/g, function(m){ return '<span style="white-space:nowrap">' + m + '</span>'; }); }
var I = {
  star: '<path d="M12 2.8l2.7 5.9 6.4.7-4.8 4.3 1.4 6.3L12 16.8 6.3 20l1.4-6.3L2.9 9.4l6.4-.7z" fill="currentColor"/>',
  starH: '<path d="M12 2.8l2.7 5.9 6.4.7-4.8 4.3 1.4 6.3L12 16.8 6.3 20l1.4-6.3L2.9 9.4l6.4-.7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 2.8L9.3 8.7l-6.4.7 4.8 4.3L6.3 20 12 16.8z" fill="currentColor"/>',
  starO: '<path d="M12 2.8l2.7 5.9 6.4.7-4.8 4.3 1.4 6.3L12 16.8 6.3 20l1.4-6.3L2.9 9.4l6.4-.7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  warn: '<path d="M12 3l10 18H2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10v5M12 18v.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  fix: '<path d="M14.5 5.5a4 4 0 00-5 5L4 16v4h4l5.5-5.5a4 4 0 005-5l-2.5 2.5-3-3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  undo: '<path d="M9 5L4 10l5 5M4 10h11a5 5 0 010 10h-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  "t-pen": '<path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 013 3L8 18.5zM13.5 7l3 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  "t-line": '<path d="M4 20L20 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="4" cy="20" r="1.8" fill="currentColor"/><circle cx="20" cy="4" r="1.8" fill="currentColor"/>',
  "t-txt": '<path d="M5 6V4h14v2M12 4v16M9 20h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  "t-pt": '<path d="M4 3v17h17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M10.5 7.5l7 7M17.5 7.5l-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  "t-ruler": '<rect x="2" y="8" width="20" height="8" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4" stroke="currentColor" stroke-width="1.6"/>',
  "t-prot": '<path d="M2 18a10 10 0 0120 0z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 18l5-6M12 8v2M6.5 11l1.3 1.3M17.5 11l-1.3 1.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  pencil: '<path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 013 3L8 18.5zM13.5 7l3 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  book: '<path d="M4 5h6a3 3 0 013 3v12a2 2 0 00-2-2H4zM20 5h-6a3 3 0 00-3 3v12a2 2 0 012-2h7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M7.5 15h9" stroke="currentColor" stroke-width="1.8"/>',
  check: '<rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 12.5l3 3 5-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  print: '<path d="M7 9V3h10v6M7 17H4.5a1.5 1.5 0 0 1-1.5-1.5V11a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4.5a1.5 1.5 0 0 1-1.5 1.5H17M7 14h10v7H7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  paper: '<path d="M6 3h9l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 11h7M9 15h7M9 7h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  spot: '<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M8 10.5h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  tick: '<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  cross: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  ready: '<circle cx="12" cy="12" r="9" fill="currentColor"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="var(--bg)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  part: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3.5a8.5 8.5 0 010 17z" fill="currentColor"/>',
  todo: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/>',
  left: '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  pause: '<path d="M9 5v14M15 5v14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  clock: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  flag: '<path d="M6 21V4M6 4h11l-2.5 4L17 12H6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
  map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 4v14M15 6v14" stroke="currentColor" stroke-width="1.8"/>'
};
function ic(n, cls){ return '<svg viewBox="0 0 24 24" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '>' + I[n] + '</svg>'; }

/* dates on Malaysian time, as the star rules count days (school laptops may be set to another zone) */
var DAYMS = 86400000, MYT = 8 * 3600000, WD = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"], MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function dateWord(t){ var d = new Date(t + MYT); return WD[d.getUTCDay()] + " " + d.getUTCDate() + " " + MON[d.getUTCMonth()]; }
function dayNo(t){ return Math.floor((t + MYT) / DAYMS); }

/* Each star's state on this page, from the star rules (../star-rules.js) on one list of results: the demo student's
   (student.js, LK_STUDENT.results) and any saved in this browser. The stage tag, Next step, evidence and forgetting curve all read it.
   Signed in, the hub's own state is used instead. With no results every star is dark. */
var WHO = {name: "Demo student", target: 6}, DEMO = {};
/* Opened from the student site: it passes who=<its own made-up student> beside the older demo student it maps to.
   That site's names live in ../../student/demo.js, loaded only then; kept for the tab while the demo student stays the same. */
var SITE_OLD = (location.search.match(/[?&]student=(\w+)/) || [])[1] || null;   // the older demo student's name (student.js)
var SITE_WHO = (function(){
  // who= (the student site) or as= (the story galaxy's links) name the made-up student of mockups/student/demo.js
  var who = (location.search.match(/[?&](?:who|as)=(\w+)/) || [])[1], old = null;
  try { old = localStorage.getItem("lk-student"); } catch (e) {}
  try { if (who) sessionStorage.setItem("lk-who", JSON.stringify({who: who, old: old})); else { var k = JSON.parse(sessionStorage.getItem("lk-who")); if (k && k.old === old) who = k.who; } } catch (e) {}
  // with the story off these pages are part of the student site: its made-up student, as chosen there (state.js "cs-who")
  try { if (!who && localStorage.getItem("lk-game") === "off") who = JSON.parse(localStorage.getItem("cs-who") || '"chloe"'); } catch (e) {}
  if ((who || SITE_OLD) && !window.StudentDemo && document.readyState === "loading") document.write('<script src="../../student/demo.js"><\/script>');
  return who;
})();
/* The made-up student whose results these pages show: the one named, else the first whose older demo student is the
   one in the address (student=ready is Maya). Their results are built exactly as the student dashboard builds them
   (StudentDemo.build, plus what they did there, "cs-<who>"), so a star reads the same here as on Home and the Map. */
function siteId(){ var D = window.StudentDemo && StudentDemo.WHO; if (!D) return null; if (SITE_WHO && D[SITE_WHO]) return SITE_WHO;
  return SITE_OLD ? (StudentDemo.ORDER || Object.keys(D)).filter(function(k){ return D[k].old === SITE_OLD; })[0] || null : null; }
function siteMine(id){ try { return JSON.parse(localStorage.getItem("cs-" + id)) || {}; } catch (e) { return {}; } }
var SITE_BASE = {};
function siteResults(id){ if (window.COSMOS_HUB) return [];   // signed in: COSMOS_RESULTS has every saved result already
  var b = SITE_BASE[id] || (SITE_BASE[id] = StudentDemo.build(id, window.LK_STARS || [], Date.now()));
  return (b.results || []).concat(siteMine(id).results || []); }
function siteWho(){ var D = window.StudentDemo && StudentDemo.WHO, id = siteId(); if (id){ var t = siteMine(id).target; WHO = {name: D[id].name, target: t === undefined ? D[id].target : t}; } }
function buildState(){   // run on every view, so a result saved a moment ago shows at once
  var LS = window.LK_STUDENT, P = (window.LK && window.LK.points) || [];
  if (LS && LS.student) WHO = {name: LS.student.name, target: LS.student.target};
  siteWho();
  var byId = {}; P.forEach(function(p){ byId[p.id] = p; });
  S.forEach(function(s){
    var pts = s.pts.map(function(p){ return byId[p.id]; }).filter(Boolean);
    var conf = pts.length ? {r: 2, a: 3, g: 4}[pts[0].r] || 0 : 0;
    var rows = starResults(s.id).sort(function(a, b){ return a.t - b.t; }), st = starState(s.id, rows), L = CosmosStars.RULES.light;
    DEMO[s.id] = {state: st.fading ? "fading" : st.stage >= 2 ? "lit" : st.tries || st.stage ? "tried" : "dark", stage: st.stage || 0, conf: conf,
      due: st.due && !st.fading ? dateWord(st.due) : null, st: st,
      hist: rows.map(function(r){ return [dateWord(r.t), r.kind, r.got, r.of, 100 * r.got >= L * r.of]; })};
  });
}
buildState();
window.COSMOS_STAR_NOW = function(id){ buildState(); var d = DEMO[id]; return d ? {word: STORY ? stateWord(id) : stateWord(id).replace(STAGE[2], STAGE[1]), due: d.due, icon: stateIcon(id)} : null; };
var STORY = true; try { STORY = localStorage.getItem("lk-game") !== "off"; } catch (e) {}
/* Story off (the student view thread, 25 Dec): these pages are part of the student site. No list of stars beside the
   questions, the topic map and star pages are the student dashboard's Map, and Home is the dashboard. With the story
   on, the story Map uses these pages as they are. */
var PLAINSITE = !STORY, DASH = "../../student/dashboard.html";
function siteMap(h){ var m = /^(map|(S\d+)(?:\/(learn|exam))?)$/.exec(h || ""); if (!PLAINSITE || PAGE.whole || !m) return null;
  return DASH + "#map/" + PAGE.t + (m[2] ? "/" + (window.LK_STAR ? LK_STAR(m[2]) : m[2]) : ""); }
if (PLAINSITE) ["homeLink", "homeCrumb"].forEach(function(i){ var a = document.getElementById(i); if (a) a.setAttribute("href", DASH); });
/* stage names (John, 17 Dec): Nebula, Protostar, Igniting star, Main-sequence star; plain words when the story is off */
var STAGE = STORY ? ["Nebula", "Protostar", "Igniting star", "Main-sequence star"] : CosmosStars.PLAIN.slice();
var STATE = {lit: ["star", "Lit"], fading: ["warn", STORY ? "Fading" : "Needs review"], dark: ["starO", STAGE[0]], tried: ["starO", STAGE[1]], rescue: ["fix", "Fixing"]};
function stateWord(id){ var d = DEMO[id]; return d.state === "lit" ? STAGE[d.stage || 2] : d.state === "tried" ? CosmosStars.word(d.st, STORY) : STATE[d.state][1]; }
// one icon per stage everywhere: outline (not lit), half-filled (igniting star), filled (main-sequence star), warning (fading)
function stateIcon(id){ var d = DEMO[id]; return d.state === "lit" ? ((d.stage || 2) >= 3 ? "star" : "starH") : STATE[d.state][0]; }
/* Opened from the student site (coordinator, 24 Dec): no star codes such as "S51", and with the story off the same
   progress marks as the student dashboard (mockups/student/art.js stage(): a ring that fills, a tick when strong, a
   dashed ring with an arrow when due for review). John's own review pages keep the codes and star icons. */
var SITE = !!(SITE_WHO || SITE_OLD);
function stIcon(id){ if (!SITE || STORY) return ic(stateIcon(id)); var d = DEMO[id], st = d.state === "lit" ? (d.stage || 2) : d.state === "tried" ? 1 : 0;
  var body = d.state === "fading" ? '<circle cx="16" cy="16" r="13" stroke-dasharray="4.5 3.67"/><path d="M21.5 13a6.3 6.3 0 10.6 5M22 9v4.5h-4.5"/>'
    : st >= 3 ? '<circle class="f" cx="16" cy="16" r="12.5"/><path class="tk" d="M10.5 16.5l4 4 7.5-8.5"/>'
    : '<circle cx="16" cy="16" r="11.5"/>' + (st ? (function(){ var a = [0, 120, 240][st] * Math.PI / 180; return '<path class="f" d="M16 16V4.5A11.5 11.5 0 ' + (st === 2 ? 1 : 0) + ' 1 ' + (16 + 11.5 * Math.sin(a)).toFixed(2) + ' ' + (16 - 11.5 * Math.cos(a)).toFixed(2) + 'z"/>'; })() : '');
  return '<svg class="sg" viewBox="0 0 32 32" aria-hidden="true">' + body + '</svg>'; }
function stateTag(id){ return '<span class="st ' + DEMO[id].state + '">' + stIcon(id) + stateWord(id) + '</span>'; }

function renderNav(cur){
  if (PLAINSITE && !PAGE.whole){ document.getElementById("nav").innerHTML = ""; document.body.classList.add("nonav"); return; }
  if (PAGE.whole){   // a whole past paper (paper.html) or a made test (test.html)
    var ico = function(n){ return ic(n, "").replace('<svg', '<svg style="width:20px;height:20px;color:var(--mut)"'); };
    var W = window.COSMOS_WHOLE, pr = !PAGE.test && W && !(W.missing || []).length;   // printable only when we hold every picture
    var it = function(h, icon, nm){ return '<a class="item rv' + (cur === h ? ' on' : '') + '" href="#' + h + '">' + ico(icon) + '<span class="nm">' + nm + '</span></a>'; };
    document.getElementById("nav").classList.add("whole"); if (window.schemeHeld) document.body.classList.toggle("scheme-held", schemeHeld());
    document.getElementById("nav").innerHTML = '<h2>' + esc(PAGE.name) + '</h2>' + it("paper", "paper", PAGE.test ? 'The test' : 'The paper') +
      (pr ? it("print", "print", "Printed copy") + it("scheme", "print", "Mark scheme") : '');
    return;
  }
  var h = '<a class="item' + (cur === "map" ? " on" : "") + '" href="#map">' + ic("map", "") .replace('<svg', '<svg style="width:20px;height:20px;color:var(--mut)"') + '<span class="nm">Topic map</span></a>';
  var sub = "";
  S.forEach(function(s){
    if (s.sub !== sub){ sub = s.sub; h += '<div class="sub">' + esc(sub) + '</div>'; }
    h += '<a class="item' + (cur === s.id ? " on" : "") + '" href="#' + s.id + '">' + (SITE ? '' : '<span class="id">' + s.id + '</span>') + '<span class="nm">' + nm(s.name) + '</span>' + '<span class="st ' + DEMO[s.id].state + '" title="' + stateWord(s.id) + '">' + stIcon(s.id) + '</span></a>';
  });
  h += '<a class="item rv' + (cur === "review" ? " on" : "") + '" href="#review">' + ic("check", "") .replace('<svg', '<svg style="width:20px;height:20px;color:var(--mut)"') + '<span class="nm">Topic review</span></a>';
  if ((window.COSMOS_PAPERS || []).some(function(d){ return d.slug === PAGE.slug; })) h += '<a class="item rv' + (cur === "paper" ? " on" : "") + '" href="#paper">' + ic("paper", "").replace('<svg', '<svg style="width:20px;height:20px;color:var(--mut)"') + '<span class="nm">Paper</span></a>';
  document.getElementById("nav").innerHTML = '<h2>' + esc(PAGE.name) + '</h2>' + h;
  var nav = document.getElementById("nav"), on = nav.querySelector("a.item.on");   // phones: keep the current star in view in the strip
  if (on && window.innerWidth <= 760) nav.scrollLeft = on.offsetLeft - (nav.clientWidth - on.offsetWidth) / 2;
}

/* build status of each part, for the topic map */
function bs(kind, word){ return '<span class="bs ' + kind + '">' + ic(kind) + word + '</span>'; }
function ucBtn(word, name){ return '<button class="btn" data-uc="' + esc(name) + '">' + esc(word) + '</button>'; }
function ucLink(name){ return '<button class="linkbtn bs todo" data-uc="' + esc(name) + '">' + ic("todo") + 'Under construction</button>'; }

/* the topic map a student sees: each star, where they are with it, and what to do next */
function renderMap(){
  var rows = S.map(function(s){
    var d = DEMO[s.id], n = nextStep(s);
    var when = '<span class="ml">Next review </span>' + (d.state === "fading" ? '<span class="due">' + ic("warn") + "Review due now" + '</span>' : d.due ? esc(d.due) : '<span class="none">–</span>');
    return '<tr><td><a class="sn" href="#' + s.id + '">' + nm(s.name) + '</a><span class="s">' + s.pts.map(function(p){ return p.id; }).join(" · ") + '</span></td>' +
      '<td>' + stateTag(s.id) + '</td><td' + (d.due || d.state === "fading" ? '' : ' class="nodate"') + '>' + when + '</td>' +
      '<td><a class="btn sm" href="' + act(s, n.btn) + '">' + esc(n.btn) + '</a></td></tr>';
  }).join("");
  document.getElementById("main").innerHTML =
    '<div class="headrow"><div class="grow"><h1 class="title">' + esc(PAGE.name) + '</h1></div>' +
    '<a class="btn main" href="#review">Start the topic review</a></div>' +
    '<table class="map smap"><thead><tr><th>Star</th><th>Where you are</th><th>Next review</th><th>Next step</th></tr></thead><tbody>' + rows + '</tbody></table>';
}

/* the build map (what's written for each star); kept for the team at #build, not linked for students */
function renderBuild(){
  var rows = S.map(function(s){
    return '<tr><td><a href="#' + s.id + '">' + nm(s.name) + '</a><span class="s">' + s.id + '</span>' + s.pts.map(function(p){ return '<span class="s pt"><b>' + p.id + '</b> ' + esc(p.k) + '</span>'; }).join('') + '</td>' +
      (hasLearn(s) ? '<td><a href="#' + s.id + '/learn"><span class="n">' + s.pts.length + '</span></a><span class="s">key idea cards</span>' + bs("ready", "Written") + '</td>' : '<td>' + ucLink("Learn: " + s.name) + '</td>') +
      (s.check.questions ? '<td><span class="n">' + s.check.questions + '</span><span class="s">questions, ' + s.check.versions + ' versions</span>' + bs("ready", "Written") + '</td>' : '<td>' + ucLink("Star check: " + s.name) + '</td>') +
      '<td><a href="#' + s.id + '/exam"><span class="n">' + VIEWS.parts(s.id).length + '</span></a><span class="s">ready to answer (no diagrams) of ' + s.exam.parts + ' released</span>' + (VIEWS.parts(s.id).length ? bs("ready", "Guided marking") : bs("part", "Needs diagrams")) + '</td>' +
      (hasLab(s) ? '<td>' + s.lab.map(function(l){ return '<span class="n" style="font-size:17px;display:block;margin-bottom:4px">' + esc(l.name) + '</span>'; }).join("") + '<span class="s">' + esc(PAGE.lab.name) + '</span>' + bs("ready", "Linked") + '</td>' : '<td>' + ucLink(PAGE.name + " lab") + '</td>') + '</tr>';
  }).join("");
  var tot = S.reduce(function(a, s){ a.q += s.check.questions; a.v += s.check.versions; a.sp += s.spot; a.p += s.exam.parts; a.m += s.exam.marks; return a; }, {q: 0, v: 0, sp: 0, p: 0, m: 0});
  rows += '<tr class="review"><td><a href="#review">Topic review</a><span class="s">Whole topic, timed</span></td><td></td>' +
    '<td><span class="s">One quick question per spec point, no hints</span></td>' +
    '<td><span class="s">About as many marks again from exam parts; timed at the real papers\u2019 rate</span></td><td>' + bs("ready", "Ready") + '</td></tr>';
  document.getElementById("main").innerHTML =
    '<div class="headrow"><div class="grow"><h1 class="title">' + esc(PAGE.name) + ', star by star</h1>' +
    '<p class="intro">Each star has four parts: Learn, the lab, a Star check and real exam questions. Then a timed topic review covers the lot.</p></div>' +
    '<a class="btn main" href="#review">Start the topic review</a></div>' +
    '<div class="legend">' + bs("ready", "Ready") + bs("part", "Content ready, screen or link to build") + bs("todo", "To write or build") + '</div>' +
    '<table class="map"><thead><tr><th style="width:34%">Star and spec points</th><th>Learn</th><th>Star check</th><th>Exam questions</th><th>Lab</th></tr></thead><tbody>' + rows + '</tbody></table>';
}

var LEVELS = ["Can't do it yet", "Can do parts of it", "Can do it with notes or help", "Can do it from memory", "Exam-ready"];
function nextStep(s){
  var n = nextStep0(s);
  if (!hasLab(s)){   // no lab for this topic yet: point at what exists instead
    if (n.btn === "Fix it in the lab"){ n.btn = "Read the key idea card"; n.note = "Then a Star check."; }
    n.or = n.or.filter(function(o){ return o !== "Open the lab" && o !== n.btn; });
  }
  if (!VIEWS.parts(s.id).length){
    if (n.btn === "Try an exam question"){ n.btn = "Start the check"; n.note = checkLen(DEMO[s.id]); }
    n.why = n.why.replace(" Push it further with a real exam question.", "");
    n.or = n.or.filter(function(o){ return o !== "Try an exam question" && o !== n.btn; });
  }
  return n;
}
function checkLen(d){ return d.state === "fading" ? "5 questions" : "10 questions"; }   // as the Star check page sets it: a review of a fading star is 5, every other check 10
function nextStep0(s){
  var d = DEMO[s.id], xn = VIEWS.parts(s.id).length;
  if (d.state === "rescue") return {why: "Last Star check: 5 of 10. Most slips were on " + d.miss + ".", btn: "Fix it in the lab", note: hasLab(s) ? "Opens " + s.lab[0].name + " in Learn mode, then a Star check." : "", or: ["Read the key idea card", "Start the check"]};
  if (d.state === "fading") return {why: STORY ? "This star is fading. A short Star check keeps it bright." : "Needs review. A short Star check keeps it strong.", btn: "Start the check", note: checkLen(d), or: ["Learn first", "Try an exam question"]};
  if (d.state === "lit" && !d.due) return {why: (STORY ? "Lit." : STAGE[2] + ".") + " A Star check at " + CosmosStars.RULES.strong + "% makes it " + (STORY ? "a main-sequence star" : STAGE[3].toLowerCase()) + ".", btn: "Start the check", note: checkLen(d), or: ["Try an exam question", "Learn first"]};
  if (d.state === "lit") return {why: (d.due ? "Next review " + d.due + "." : (STORY ? "Lit." : STAGE[2] + ".") + " A Star check at " + CosmosStars.RULES.strong + "% makes it " + (STORY ? "a main-sequence star" : STAGE[3].toLowerCase()) + ".") + " Push it further with a real exam question.", btn: "Try an exam question", note: xn + " to choose from", or: ["Start the check", "Open the lab"]};
  if (d.state === "tried") return {why: (d.stage ? "Started. " : "") + "A Star check at " + CosmosStars.RULES.light + "% " + (STORY ? "lights it." : "moves it to " + STAGE[2] + "."), btn: "Start the check", note: checkLen(d), or: ["Learn first", "Open the lab"]};
  return {why: (STORY ? "Not lit yet." : "Not started.") + " A first Star check shows where you are.", btn: "Start the check", note: checkLen(d), or: ["Learn first", "Open the lab"]};
}

function labUrl(l, mode, id){ return PAGE.lab && l ? '../sims/' + (l.file || PAGE.lab.file) + '#sim=' + l.sim + '&mode=' + mode + '&from=' + id : '#' + id + '/lab'; }
window.COSMOS_LAB_URL = labUrl;
/* where each action goes; one place, so the Next step card and the boxes always agree */
function act(s, what){
  var id = s.id;
  return {
    "Fix it in the lab": labUrl(s.lab[0], "learn", id), "Open the lab": labUrl(s.lab[0], "explore", id),
    "Start the check": checkUrl(id, "check"),
    "Learn first": "#" + id + "/learn", "Read the key idea card": "#" + id + "/learn",
    "Try an exam question": "#" + id + "/exam"
  }[what] || "#" + id;
}
/* ---------- forgetting curve (John, 22 Dec) ----------
   A typical pattern, not a measurement of this student: memory drops after each pass and is back at the top after each review,
   each drop flatter than the last. Every date comes from CosmosStars.star() (../star-rules.js): `passes` [{t, days}], `due`, `fading`.
   Nothing here works a date out. */
function starResults(id){   // this star's results that carry a time: the demo student's (student.js), then those saved in this browser
  var sid = siteId(), demo = sid ? siteResults(sid) : window.LK_STUDENT && window.LK_STUDENT.results || [];
  return demo.concat(window.COSMOS_RESULTS ? window.COSMOS_RESULTS() : []).filter(function(r){ return r.star === id && r.t; });
}
function targetOf(){
  var t = null; if (siteId()) return +WHO.target || 6;   // the made-up student's own target, as on the dashboard
  try { t = (JSON.parse(localStorage.getItem("lk-profile")) || {}).target; } catch (e) {}
  return +t || +WHO.target || 6;
}
function starState(id, rows){
  var hub = window.COSMOS_HUB && window.COSMOS_HUB.read ? window.COSMOS_HUB.read() : null;   // signed in: the hub's own state, exams included
  return hub && hub.state && hub.state[id] ? hub.state[id] : CosmosStars.star(rows || starResults(id), targetOf(), Date.now());
}
function starTimeline(id, target){
  var st = DEMO[id] && DEMO[id].st ? DEMO[id].st : starState(id);
  return st && st.passes ? {passes: st.passes.filter(function(p){ return !p.back; }), due: st.due, fading: st.fading} : {passes: [], due: null, fading: false};
}
function untilWord(due, now){
  var d = dayNo(due) - dayNo(now);
  return d <= 0 ? "today" : d === 1 ? "tomorrow" : d < 14 ? "in " + d + " days" : d < 60 ? "in " + Math.round(d / 7) + " weeks" : "in " + Math.round(d / 30) + " months";
}
function curveHTML(tl, now, W){
  var P = tl.passes;
  if (!P.length) return '<p class="fc-note">' + (STORY ? "Starts when this star becomes a main-sequence star." : "Starts when this star is strong.") + '</p>';
  W = Math.max(280, Math.min(1000, W || 640)); var H = 226, L = 34, R = 70, T = 30, B = 54, t0 = P[0].t;
  var last = Math.max(now, tl.due || now), t1 = last + Math.max(2 * DAYMS, 0.3 * (last - t0));
  // time axis: the passes sit on a compressed scale (power 0.6) so the early days stay readable yet longer gaps still look longer; between two passes time runs
  // evenly, so each drop keeps the true forgetting-curve shape (steep first, then flattening)
  var keys = [t1].concat(P.map(function(p){ return p.t; }))
    .filter(function(t){ return t >= t0 && t <= t1; }).sort(function(a, b){ return a - b; });
  var sq = function(t){ return L + (W - L - R) * Math.pow((t - t0) / (t1 - t0), 0.6); };
  var X = function(t){ for (var i = 1; i < keys.length; i++) if (t <= keys[i]){ var a = keys[i - 1], b = keys[i]; return b === a ? sq(a) : sq(a) + (sq(b) - sq(a)) * (t - a) / (b - a); } return sq(t1); };
  // memory falls towards FLOOR (never to nothing) and reaches LOW, where a star fades, exactly on its review date
  var LOW = 0.6, FLOOR = 0.2, Q = (LOW - FLOOR) / (1 - FLOOR), Y = function(m){ return T + (H - T - B) * (1 - (m - 0.1) / 0.9); };
  var pts = [], seg;
  P.forEach(function(p, i){
    var end = i + 1 < P.length ? P[i + 1].t : t1;
    for (var k = 0; k <= 60; k++){ var t = p.t + (end - p.t) * k / 60, m = FLOOR + (1 - FLOOR) * Math.pow(Q, (t - p.t) / (p.days * DAYMS));
      pts.push((k || i ? "L" : "M") + X(t).toFixed(1) + " " + Y(m).toFixed(1)); }
  });
  var dots = P.map(function(p){ return '<circle cx="' + X(p.t).toFixed(1) + '" cy="' + Y(1).toFixed(1) + '" r="5" class="fc-dot"/>'; }).join("");
  var xn = X(now), base = H - B;
  var svg = '<svg class="fc gfig" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Forgetting curve: ' + P.length + (P.length > 1 ? ' passes' : ' pass') + '">' +
    '<line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + base + '" class="fc-ax g-ax"/><line x1="' + L + '" y1="' + base + '" x2="' + (W - R) + '" y2="' + base + '" class="fc-ax g-ax"/>' +
    '<line x1="' + L + '" y1="' + Y(LOW).toFixed(1) + '" x2="' + (W - R) + '" y2="' + Y(LOW).toFixed(1) + '" class="fc-low"/>' +
    '<path d="' + pts.join("") + '" class="fc-line"/>' + dots +
    '<text x="' + (W - R + 6) + '" y="' + (Y(LOW) + 5).toFixed(1) + '" class="fc-t">' + (STORY ? "Fades" : "Review") + '</text>' +
    '<line x1="' + xn.toFixed(1) + '" y1="' + base + '" x2="' + xn.toFixed(1) + '" y2="' + (base + 8) + '" class="fc-ax"/>' +
    '<text x="' + L + '" y="' + (base + 22) + '" class="fc-t g-num">' + dateWord(t0) + '</text>' +
    '<line x1="' + xn.toFixed(1) + '" y1="' + T + '" x2="' + xn.toFixed(1) + '" y2="' + base + '" class="fc-now"/>' +
    '<text x="' + xn.toFixed(1) + '" y="' + (T - 10) + '" class="fc-t" text-anchor="' + (xn > W - R - 24 ? "end" : "middle") + '">Today</text>' +
    '<text x="' + (L + (W - L - R) / 2) + '" y="' + (H - 6) + '" class="fc-t fc-title g-title" text-anchor="middle">Time</text>' +
    '<text transform="translate(16 ' + ((T + base) / 2) + ') rotate(-90)" class="fc-t fc-title g-title" text-anchor="middle">Memory</text></svg>';
  var next = tl.fading ? '<p class="fc-next due">' + ic("warn") + 'Review due now</p>'
                       : (untilWord(tl.due, now) === "today" ? '<p class="fc-next"><span>Next review <b>today</b></span></p>'
                         : '<p class="fc-next"><span>Next review <b>' + dateWord(tl.due) + '</b>, ' + untilWord(tl.due, now) + '</span></p>');
  return '<div class="fcw">' + svg + '</div>' + next;
}

// the second line under a spec point shows only when it says something new: most of its words not already in the first (John's correction T6)
function adds(p){
  var w = function(t){ return String(t || "").toLowerCase().match(/[a-z0-9]{4,}/g) || []; }, k = w(p.k), m = w(p.m);
  return m.length && m.filter(function(x){ return k.indexOf(x) < 0; }).length / m.length >= 0.5;
}
function renderStar(id){
  var s = S.filter(function(x){ return x.id === id; })[0], d = DEMO[id], n = nextStep(s);
  var scale = [1, 2, 3, 4, 5].map(function(l){ var c = l <= 2 ? "r" : l === 3 ? "a" : "g", sh = l <= 2 ? "▼" : l === 3 ? "■" : "▲";
    return '<button class="' + (l === d.conf ? "on" : "") + '" title="' + LEVELS[l - 1] + '"><span class="' + c + '">' + l + '</span><small class="' + c + '">' + sh + '</small></button>'; }).join("");
  var ki = s.pts.map(function(p){ return '<div class="kicard"><b><span class="pid">' + p.id + '</span>' + esc(p.k) + '</b>' + (adds(p) ? '<span>' + esc(p.m) + '</span>' : '') + '</div>'; }).join("");
  var xp = VIEWS.parts(id), xm = xp.reduce(function(a, p){ return a + p.marks; }, 0);
  var ex = xp.slice(0, 4).map(function(p){
    return '<li><a href="#' + id + '/exam/' + encodeURIComponent(p.id) + '"><span class="src">' + esc(p.paper) + ' · Q' + esc(p.label) + ' · ' + esc(p.cmd || p.type) + (p.opts.length ? ' · marked for you' : '') + '</span><span class="txt">' + esc(p.text.split("\n")[0].replace(/\*\*/g, "")) + '</span><span class="mk"><b>' + p.marks + '</b>mark' + (p.marks > 1 ? "s" : "") + '</span></a></li>'; }).join("");
  var LIGHT = CosmosStars.RULES.light;   // the mark that lights a star, set in ../star-rules.js
  var mine = (window.COSMOS_RESULTS ? window.COSMOS_RESULTS() : []).filter(function(r){ return r.star === id && !r.t; }).map(function(r){ return [r.date, r.kind, r.got, r.of, 100 * r.got / r.of >= LIGHT]; });
  var hall = d.hist.concat(mine);   // rows saved without a time (labs, older checks) are listed but can't count yet
  var hist = hall.length ? hall.map(function(h){ return '<span class="h">' + esc(h[0]) + ' · ' + esc(h[1]) + ' ' + h[2] + '/' + h[3] + '</span>'; }).join("") : '<p>Nothing yet.</p>';
  document.getElementById("main").innerHTML =
    '<div class="headrow"><div class="grow"><div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:6px"><span class="chip">' + (SITE ? '' : s.id + ' · ') + esc(s.sub) + '</span>' + stateTag(id) + '</div>' +
      '<h1 class="title">' + nm(s.name) + '</h1><div class="pts">' + s.pts.map(function(p){ return p.id; }).join(" · ") + '</div></div>' +
      '<div class="conf"><span class="lab">How confident are you?</span><div class="scale">' + scale + '</div><span class="word">' + (d.conf ? LEVELS[d.conf - 1] : "Not rated yet") + '</span></div></div>' +
    '<section class="next"><div class="why"><div class="k">Next step</div><p>' + esc(n.why) + '</p>' + (n.or.length ? '<div class="or">Or: ' + n.or.map(function(o){ return '<a class="linkbtn" href="' + act(s, o) + '">' + esc(o) + '</a>'; }).join(" ") + '</div>' : '') + '</div>' +
      '<div style="text-align:center"><a class="btn main" href="' + act(s, n.btn) + '">' + esc(n.btn) + '</a><div style="margin-top:6px;font-size:var(--fs-cap);color:var(--mut)">' + esc(n.note) + '</div></div></section>' +
    '<div class="grid">' +
      '<section class="box learn"><h2>' + ic("book") + 'Learn</h2>' + ki +
        '<div class="acts">' + (hasLearn(s) ? '<a class="btn" href="#' + s.id + '/learn">Open Learn</a>' : ucBtn("Open Learn", "Learn: " + s.name)) + '</div></section>' +
      (!hasLab(s) ? '<section class="box"><h2>' + ic("flask") + esc(PAGE.lab ? PAGE.lab.name : "Lab") + bs("todo", "Under construction") + '</h2><div class="acts">' + ucBtn("Open the lab", PAGE.name + " lab") + '</div></section>' :
      '<section class="box"><h2>' + ic("flask") + esc(PAGE.lab.name) + '</h2>' + s.lab.map(function(l){ return '<div class="labsec"><p><b style="color:var(--ink)">' + esc(l.name) + '.</b> ' + esc(l.does) + (l.also ? ' <span class="also">' + esc(l.also) + '</span>' : '') + '</p>' +
          '<div class="modes">' + [["explore", "Explore"], ["learn", "Learn"], ["check", "Check"]].map(function(m){ return '<a class="chip go" href="' + labUrl(l, m[0], s.id) + '">' + m[1] + '</a>'; }).join("") + '</div></div>'; }).join("") +
        '</section>') +
      '<section class="box"><h2>' + ic("check") + 'Star check</h2>' +
        '<p>' + checkLen(d) + '.' + (d.stage < 2 ? ' ' + (STORY ? 'Lights' : STAGE[2]) + ' at ' + LIGHT + '%.' : '') + '</p>' +
        '<div class="acts">' + (n.btn === "Start the check" ? '' : s.check.questions ? '<a class="btn" href="' + checkUrl(s.id, "check") + '">Start the check</a>' : ucBtn("Start the check", "Star check: " + s.name)) + '</div></section>' +
      '<section class="box wide"><h2>' + ic("paper") + 'Exam questions</h2>' +
        (xp.length ? '<p>' + xp.length + ' questions from past papers, ' + xm + ' marks.</p>' : '') +
        '<ul class="ex">' + ex + '</ul>' +
        '<div class="acts">' + (xp.length ? '<a class="btn" href="#' + s.id + '/exam">All ' + xp.length + ' exam questions</a>' : bs("todo", "Under construction")) + '</div></section>' +
      '<section class="box wide fcbox"><h2>Forgetting curve</h2><div id="fc"></div></section>' +
      '<div class="split one"><section class="box"><h2>Your evidence</h2><div class="hist">' + hist + '</div></section>' +
      // (a "When it lights: quote card" box stood here; rewards changed on 25 Dec and live on the dashboard, so it went: whole-site review, 26 Dec)
      '</div>' +
    '</div>';
}

// drawn at its real width so its text stays full size on every screen
function drawCurve(id){
  var el = document.getElementById("fc"); if (!el) return;
  var target = targetOf();
  el.innerHTML = curveHTML(starTimeline(id, target), Date.now(), el.clientWidth);
}
window.addEventListener("resize", function(){ var m = /^S\d+$/.exec(location.hash.slice(1)); if (m) drawCurve(m[0]); });

function route(){
  siteWho();
  var w = document.getElementById("who"); if (w) w.innerHTML = '<span>' + esc(WHO.name) + '</span>' + (WHO.target ? '<span>Target ' + WHO.target + '</span>' : '');
  var h = location.hash.slice(1) || "map", old = /^S\d+/.exec(h);
  if (PLAINSITE && !PAGE.whole && /^(map|S\d+|S\d+\/learn)$/.test(h)){ location.replace(siteMap(h)); return; }
  if (old && LK_STAR(old[0]) !== old[0]){ h = h.replace(old[0], LK_STAR(old[0])); history.replaceState(null, "", "#" + h); }   // the star has joined another (stars.js)
  var un = /^(S\d+)\/(lab|learn)$/.exec(h), us = un && S.filter(function(x){ return x.id === un[1]; })[0];   // not built for this topic yet
  if (us && (un[2] === "lab" ? !hasLab(us) : !hasLearn(us))){ history.replaceState(null, "", "#" + us.id); h = us.id;
    setTimeout(function(){ uc((un[2] === "lab" ? PAGE.name + " lab" : "Learn: " + us.name)); }, 0); }
  else if (window.COSMOS_VIEWS && window.COSMOS_VIEWS.route(h)){ window.scrollTo(0, 0); return; }
  if (h !== "build" && !S.some(function(s){ return s.id === h; })) h = "map";
  buildState(); renderNav(h);
  if (h === "map") renderMap(); else if (h === "build") renderBuild(); else { renderStar(h); drawCurve(h); }
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
document.addEventListener("click", function(e){
  var b = e.target.closest("[data-uc]"); if (b){ e.preventDefault(); uc(b.dataset.uc); }
});
/* With the story off on pages opened from the student site (coordinator, 24 Dec), the student dashboard's words:
   "Star check" -> "Check", "star" -> "key idea". Only the page's own words change: question text, mark schemes,
   Learn cards and printed papers (an Astrophysics question is about real stars) are left alone. */
(function(){ if (!SITE || STORY) return;
  var KEEP = ".qtext,.stem,.prev,.opts,.opt,.ms,.ans,.marking,.kicard,.worked,.ex li .q,.qtab,.pdoc,.src,.pans,.fbw,textarea,input,script,style";
  var cap = function(w, r){ return w.charAt(0) === w.charAt(0).toUpperCase() ? r.charAt(0).toUpperCase() + r.slice(1) : r; };
  // a key idea's own name keeps its words ("Star colour and temperature" is about real stars)
  var NAMES = (window.LK_STARS_ALL || S).map(function(x){ return x.name || x.n; }).filter(function(n){ return n && /\bstars?\b/i.test(n); })
    .sort(function(x, y){ return y.length - x.length; }).map(function(n){ return n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); });
  var NRE = NAMES.length ? new RegExp("(" + NAMES.join("|") + ")", "i") : null;
  function words(t){ if (NRE){ var parts = t.split(NRE); if (parts.length > 1) return parts.map(function(x, i){ return i % 2 ? x : words1(x); }).join(""); } return words1(t); }
  function words1(t){ return t.replace(/\b(star) check(s?)\b/gi, function(m, a, s){ return cap(a, "check") + s; })
    .replace(/\bstars\b/gi, function(m){ return cap(m, "key ideas"); }).replace(/\bstar\b(?!-)/gi, function(m){ return cap(m, "key idea"); }); }
  function walk(root){ var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode: function(n){ return n.parentElement && n.parentElement.closest(KEEP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }}), n;
    while ((n = w.nextNode())){ if (/\bstars?\b/i.test(n.nodeValue)){ var v = words(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; } }
    root.querySelectorAll("[title],[aria-label]").forEach(function(e){ if (e.closest(KEEP)) return; ["title", "aria-label"].forEach(function(a){ var v = e.getAttribute(a); if (v && /\bstars?\b/i.test(v)) e.setAttribute(a, words(v)); }); }); }
  var busy = false, run = function(){ if (busy) return; busy = true; ["main", "nav"].forEach(function(id){ var e = document.getElementById(id); if (e) walk(e); }); busy = false; };
  var mo = new MutationObserver(function(){ mo.disconnect(); run(); start(); }), start = function(){ ["main", "nav"].forEach(function(id){ var e = document.getElementById(id); if (e) mo.observe(e, {childList: true, subtree: true, characterData: true}); }); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ run(); start(); }); else { run(); start(); } })();

/* The exam equation list in the tools drawer (tools.js, shared): a word equation stays on one line (John, 24 Dec: "any
   equations always must be on one line"; the exam paper check found the v² = u² + 2as line in two). A line too wide
   for the drawer is set smaller, down to 14px; past that the line scrolls sideways in its box, still on one line. */
(function(){
  function fit(){ var d = document.getElementById("ltDrawer"); if (!d) return;
    d.querySelectorAll(".pbk td.pw, .pbk td[colspan]").forEach(function(td){ if (!/=/.test(td.textContent)) return;
      td.style.whiteSpace = "nowrap"; td.style.fontSize = "";
      var w = td.clientWidth - 12, full = td.scrollWidth - 12, fs = parseFloat(getComputedStyle(td).fontSize);
      if (full > w && w > 0) td.style.fontSize = Math.max(14, Math.floor(fs * w / full * 10) / 10) + "px";
      td.classList.toggle("eqscroll", td.scrollWidth > td.clientWidth + 1); }); }   // still too wide (phones): it scrolls, with a shadow at the cut edge
  var t = null, later = function(){ clearTimeout(t); t = setTimeout(fit, 30); };
  new MutationObserver(later).observe(document.documentElement, {childList: true, subtree: true});
  addEventListener("resize", later); })();
