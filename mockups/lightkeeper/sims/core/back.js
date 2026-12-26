/* The way out of every lab: Home, and the star page the student came from (or the lab's topic, if the lab was opened on its own).
   Each lab names itself on its script tag: <script src="core/back.js" data-topic="forces" data-name="Forces and motion">. Load after the lab's own scripts. */
(function(){
  var me = document.currentScript, topic = me.dataset.topic, name = me.dataset.name, back = document.getElementById('backStar'), key = 'cosmos-home', home = '../home-plain.html', h;
  try { var r = document.referrer; if(r && new URL(r).origin === location.origin && !/\/(topic|questions|sims|exam)\//.test(new URL(r).pathname)) sessionStorage.setItem(key, r.split('#')[0]); h = sessionStorage.getItem(key); } catch(e){}
  /* story off: every way out leads to the student website, on the Map at this star. The Radioactivity Lab keeps its own ways out until John says yes to a change there */
  var map = false; try { map = topic !== 'radioactivity' && localStorage.getItem('lk-game') === 'off'; } catch(e){}
  if(map && !/\/student\/dashboard\.html/.test(h || '')) h = '../../student/dashboard.html';
  var a = document.createElement('a'); a.className = 'tool backstar'; a.id = 'homeLink'; a.href = h || home; a.title = 'Cosmos home';
  a.innerHTML = '<svg viewBox="0 0 16 16"><path d="M2 8l6-5.5L14 8M4 6.8V13.5h8V6.8"/></svg><span>Home</span>';
  back.before(a);
  /* from the student website, the way back is its page for that star; with no star there is only Home. */
  var student = h && /\/student\//.test(h);
  function toStudent(){ var at = back.getAttribute('href') || '', star = (/^\.\.\/topic\/.*#(S\d+)$/.exec(at) || [])[1];
    if(star){ var st = (window.LK_STARS_ALL || window.LK_STARS || []).find(function(x){ return x.id === star; }); back.href = h + (map && st ? '#map/' + st.t + '/' : '#star/') + star; }
    else if(!/#(star|map)\//.test(at)) back.classList.add('hidden'); }
  if(student){ new MutationObserver(toStudent).observe(back, {attributes:true, attributeFilter:['href']}); toStudent(); }
  function show(){ if(student || !back.classList.contains('hidden')) return; back.href = '../topic/' + topic + '.html'; back.title = 'Back to ' + name; back.querySelector('span').textContent = name; back.classList.remove('hidden'); }
  /* the lab fills in the star itself once it has started; without a star this names the topic */
  show(); var css = document.createElement('style'); css.textContent = '.backstar{text-transform:none !important;letter-spacing:0 !important;font-size:1rem;min-height:40px}@media (max-width:760px){.top .brand{flex:1 1 60%}#soundBtn{order:2}#homeLink,#backStar{order:3}.backstar span{max-width:56vw;overflow:hidden;text-overflow:ellipsis}}'; document.head.appendChild(css);
})();
