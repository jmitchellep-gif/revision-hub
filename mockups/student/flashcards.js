/* The flashcards of one topic (learn.js, cards()): choose which cards, then go through them in a new order each time. A card turns over and back,
   and the student puts it on one of two piles: See it again or Got it (no tick, cross or score: John, 25 Dec). See it again brings the card back once more in the same game, never round and round.
   The piles are for the student only: nothing here counts towards a star or shows to a teacher. The hub keeps the size of each pile at the end of a round, never which cards (John, 31 Dec).
   A card is [section, question, answer, what doesn't score, example] or, for a longer question, [section, title, question, [points]].
   Got it cards are kept with the student's own data as cards = {star|question: time}. Used by topics that have a mind map (MIND_MAPS), whose groups and pictures it borrows. */
window.Flash=(()=>{
const $=s=>document.querySelector(s),plain=s=>String(s).replace(/<[^>]+>/g,'').replace(/&nbsp;|\u00a0/g,' '),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),units=s=>s.replace(/(\d) (?=(?:m|s|N|kg|g|cm|km)\b)/g,'$1\u00a0'),many=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const KINDS=[['def','Definitions'],['fact','Key facts'],['long','Longer questions']],TURN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11a8 8 0 0 1 14-4.500L20 9M20 4v5h-5M20 13a8 8 0 0 1-14 4.500L4 15M4 20v-5h5"/></svg>';
/** o: topic, M = its mind map, stars, names, cards, long, defs = the questions that are definitions, head(right) = the top of the page, MK, go, only = the stars that are Physics only, quiz(sections) = the button that offers a quiz, quizGo. r = where the student is. */
function draw(r,o){
 const mine=Stu.mine.cards=Stu.mine.cards||{},all=[...o.cards.map(c=>({c,k:o.defs.has(c[1])?'def':'fact'})),...o.long.map(c=>({c,k:'long'}))].map(x=>({...x,s:o.stars[x.c[0]],id:o.stars[x.c[0]]+'|'+plain(x.c[1])})),by=Object.fromEntries(all.map(x=>[x.id,x])),done=x=>!!mine[x.id];
 const KEEP='cs-cards-'+Stu.id+'-'+o.topic,keep=()=>{try{r.q&&r.n<r.q.length?sessionStorage.setItem(KEEP,JSON.stringify([r.q,r.n,r.log])):sessionStorage.removeItem(KEEP)}catch(e){}};
 if(!r.stars){try{const g=JSON.parse(sessionStorage.getItem(KEEP));if(g)[r.q,r.n,r.log]=g}catch(e){}r.stars=new Set(o.stars);r.kinds=new Set(['def','fact']);r.learned=false;r.said={}}
 const picked=()=>all.filter(x=>r.stars.has(x.s)&&r.kinds.has(x.k)&&(r.learned||!done(x))),colour=s=>`--c:var(--mind-${o.M.ideas[s].c})`,pic=s=>`<svg class="fc-pic" viewBox="0 0 112 72" aria-hidden="true">${o.M.ideas[s].p}</svg>`,
  start=l=>{r.q=l.map(x=>x.id).map(id=>[Math.random(),id]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);r.n=0;r.log=[];r.back=r.seen=false;draw(r,o);focus('#turn')},
  last=()=>{const m={};(r.log||[]).forEach(([id,k])=>m[id]=k);return m},pile=k=>Object.values(last()).filter(v=>v===k).length,
  focus=q=>$(q)&&$(q).focus({preventScroll:true}),again=q=>{draw(r,o);focus(q)};
 if(r.q&&r.q.some(id=>!by[id]))r.q=null;keep();     // a game that is half done is still there after a reload

 /* choose */
 if(!r.q){const n=picked().length,old=all.filter(done).length,box='<i class="fc-box" aria-hidden="true">'+o.MK.ok+'</i>';
  $('#lrn').innerHTML=o.head('')+`<div class="fc-set"><div class="fc-top"><div class="fc-kinds" role="group" aria-label="Kinds of card">${KINDS.map(([k,w])=>`<button data-kind="${k}" aria-pressed="${r.kinds.has(k)}">${box}${w}</button>`).join('')}<button data-kind="learned" aria-pressed="${r.learned&&old>0}"${old?'':' disabled'}>${box}Got it cards <b>${old}</b></button></div>
<div class="fc-go"><span class="fc-deck" aria-hidden="true"><i></i><i></i><b>${n}</b></span><button class="l-main" id="go"${n?'':' disabled'}>${n?'Start '+many(n,'card'):'No cards'}${o.go()}</button></div></div>
<div class="fc-cols">${o.M.groups.map(([c,name])=>{const l=o.stars.filter(s=>o.M.ideas[s].c===c),on=l.every(s=>r.stars.has(s));return l.length?`<section style="--c:var(--mind-${c})"><h2><button data-group="${c}" aria-pressed="${on}">${box}${name}</button></h2>${l.map(s=>{const a=all.filter(x=>x.s===s&&r.kinds.has(x.k)),d=a.filter(done).length;return`<button class="fc-idea" data-star="${s}" aria-pressed="${r.stars.has(s)}">${box}${pic(s)}<span>${o.M.ideas[s].n}<small>${a.length?`Got it: ${d} of ${a.length}`:'No cards'}</small></span></button>`}).join('')}</section>`:''}).join('')}</div></div>`;
  document.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>{const k=b.dataset.kind;if(k==='learned')r.learned=!r.learned;else r.kinds.has(k)?r.kinds.delete(k):r.kinds.add(k);again(`[data-kind="${k}"]`)});
  document.querySelectorAll('[data-star]').forEach(b=>b.onclick=()=>{const s=b.dataset.star;r.stars.has(s)?r.stars.delete(s):r.stars.add(s);again(`[data-star="${s}"]`)});
  document.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{const l=o.stars.filter(s=>o.M.ideas[s].c===b.dataset.group),on=l.every(s=>r.stars.has(s));l.forEach(s=>on?r.stars.delete(s):r.stars.add(s));again(`[data-group="${b.dataset.group}"]`)});
  $('#go').onclick=()=>start(picked());o.wire();return}

 /* the end of the pack */
 if(r.n>=r.q.length){if(window.LK_PART_DONE)LK_PART_DONE('flash');/* a rocket part (lightkeeper/rocket-parts.js) */const m=last(),no=Object.keys(m).filter(id=>m[id]==='no').map(id=>by[id]),q=o.quiz(no.map(x=>x.c[0]));
  $('#lrn').innerHTML=o.head('')+`<div class="fc-end"><div class="fc-piles">${[['no','See it again'],['yes','Got it']].map(([k,w])=>`<div class="fc-pile fc-${k}"><span class="fc-deck"><i></i><i></i><b>${pile(k)}</b></span><span>${w}</span></div>`).join('')}</div><div class="l-acts l-end">${q}<button id="set">Choose cards</button>${no.length?`<button class="l-main" id="more">Practise ${no.length===1?'this one':'these '+no.length}${o.go()}</button>`:''}</div>${no.length?`<ul>${no.map(x=>`<li style="${colour(x.s)}">${x.k==='long'?x.c[2]:x.c[1]}</li>`).join('')}</ul>`:''}</div>`;
  $('#set').onclick=()=>{r.q=null;again('#go')};if(no.length)$('#more').onclick=()=>start(no);o.quizGo();o.wire();return}

 /* one card */
 const x=by[r.q[r.n]],c=x.c,long=x.k==='long',q=long?c[2]:c[1];
 $('#lrn').innerHTML=o.head('')+`<div class="fc-play" style="${colour(x.s)}"><div class="fc-bar"><button id="set">Choose cards</button><p>${many(r.q.length-r.n,'card')} left</p><i aria-hidden="true"><b style="width:${100*r.n/r.q.length}%"></b></i><button id="undo"${r.n?'':' disabled'}>Previous card</button></div>
<button class="fc-pile fc-no" id="no"${r.seen?'':' disabled'}><span class="fc-deck"><i></i><i></i><b>${pile('no')}</b></span><span>See it again</span></button>
<div class="fc${r.back?' fc-turned':''}${r.q.length-r.n<2?' fc-last':''}" id="card"><div class="fc-in"><div class="fc-f"${r.back?' inert':''}><header>${o.M.ideas[x.s].n}${o.only.has(x.s)?'<span>Physics only</span>':''}</header><div class="fc-t"><p data-check="question">${units(q)}</p></div></div><div class="fc-b"${r.back?'':' inert'}><header>${units(plain(q))}</header><div class="fc-t">${long?`<ol>${c[3].map(p=>`<li>${units(p)}</li>`).join('')}</ol>`:`<p>${units(c[2])}</p>${c[4]?`<p class="fc-eg">${/^(Because|So) /.test(c[4])?'':'For example: '}${units(c[4])}${/[.?!]$/.test(c[4])?'':'.'}</p>`:''}${c[3]?`<p class="fc-not"><b>Doesn’t score:</b> ${c[3]}</p>`:''}`}</div></div></div></div>
<button class="fc-pile fc-yes" id="yes"${r.seen?'':' disabled'}><span class="fc-deck"><i></i><i></i><b>${pile('yes')}</b></span><span>Got it</span></button>
<div class="fc-foot${long?' fc-long':''}"><${long?'textarea rows="3"':'input type="text"'} id="said" placeholder="Your answer" aria-label="Your answer" autocomplete="off"${long?'>'+esc(r.said[x.id]||'')+'</textarea>':` value="${esc(r.said[x.id]||'')}">`}<button class="l-main" id="turn">${TURN}Turn over</button><p class="fc-you">Only you can see your piles</p></div></div>`;
 fit();
 const turn=()=>{r.back=!r.back;r.seen=true;$('#card').classList.toggle('fc-turned',r.back);$('.fc-f').inert=r.back;$('.fc-b').inert=!r.back;$('#no').disabled=$('#yes').disabled=false},
  put=k=>{if(!r.seen)return;const back=k==='no'&&!r.log.some(l=>l[0]===x.id);r.log.push([x.id,k,back,mine[x.id]]);if(back)r.q.push(x.id);if(k==='yes')mine[x.id]=Date.now();else delete mine[x.id];Stu.save();r.n++;if(r.n>=r.q.length&&window.COSMOS_HUB&&COSMOS_HUB.did)COSMOS_HUB.did({what:'Flashcards',how:'finished',topic:+o.topic,got:pile('yes'),of:Object.keys(last()).length});r.back=r.seen=false;again(r.n<r.q.length?'#turn':'#more')};
 r.turn=turn;r.put=put;
 $('#turn').onclick=turn;$('#card').onclick=()=>{if(!String(getSelection()))turn()};$('#no').onclick=()=>put('no');$('#yes').onclick=()=>put('yes');
 $('#said').oninput=e=>r.said[x.id]=e.target.value;$('#said').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();if(!r.back)turn();focus('#turn')}};
 $('#undo').onclick=()=>{r.n--;const [id,,back,was]=r.log.pop();if(back)r.q.pop();if(was)mine[id]=was;else delete mine[id];Stu.save();r.back=r.seen=false;again('#turn')};
 $('#set').onclick=()=>{r.q=null;again('#go')};o.wire();now=r}
/** The words of a card as large as the card allows. */
function fit(){const card=$('#card');card.style.minHeight='';document.querySelectorAll('.fc-t').forEach(t=>{const over=()=>t.scrollHeight>t.clientHeight||t.scrollWidth>t.clientWidth;let s=innerWidth<761?34:46;t.style.fontSize=s+'px';while(over()&&s>18)t.style.fontSize=--s+'px';
 if(over())card.style.minHeight=t.scrollHeight+t.previousElementSibling.offsetHeight+8+'px'})}     // a phone: the card grows when its words no longer fit
let now=null;
addEventListener('resize',()=>$('#card')&&fit());document.fonts?.ready.then(()=>$('#card')&&fit());
addEventListener('keydown',e=>{if(!$('#card')||!now||e.target.matches('input,textarea')||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]'))return;
 if(e.key==='ArrowLeft')now.put('no');else if(e.key==='ArrowRight')now.put('yes');else if(e.key===' '&&!e.target.matches('button,a')){e.preventDefault();now.turn()}});
return{draw}})();
