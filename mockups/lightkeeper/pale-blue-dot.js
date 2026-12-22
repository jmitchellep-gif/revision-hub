/* The Pale Blue Dot: Voyager 1's photo of Earth, with Carl Sagan's words in writing and his reading as audio.
   Used at the end of the launch sequence (rocket.html) and in the staff demo's closing (moment.html?m=closing).
   Sagan's words and recording are in copyright: John supplied both (22 Dec 2026), and asked for them to be hosted here.
   PARAS: the words exactly as John gave them, one string per paragraph. They show a line or two at a time ("cues").
   AUDIO: the recording. START and END (seconds) pick the part that plays; END 0 = to the end of the file.
   TIMES: when each cue begins, in seconds into the file. Empty until John taps them out on pbd-timing.html;
   until then the student moves through the words by hand.
   The recording only plays when the student presses Play, or once they have pressed Play before (lk-sound). */
(function(){
const PARAS=[
"From this distant vantage point, the Earth might not seem of particular interest. But for us, it's different. Consider again that dot. That's here, that's home, that's us. On it everyone you love, everyone you know, everyone you ever heard of, every human being who ever was, lived out their lives. The aggregate of our joy and suffering, thousands of confident religions, ideologies, and economic doctrines, every hunter and forager, every hero and coward, every creator and destroyer of civilization, every king and peasant, every young couple in love, every mother and father, hopeful child, inventor and explorer, every teacher of morals, every corrupt politician, every \"superstar,\" every \"supreme leader,\" every saint and sinner in the history of our species lived there – on a mote of dust suspended in a sunbeam.",
"The Earth is a very small stage in a vast cosmic arena. Think of the rivers of blood spilled by all those generals and emperors so that, in glory and triumph, they could become the momentary masters of a fraction of a dot. Think of the endless cruelties visited by the inhabitants of one corner of this pixel on the scarcely distinguishable inhabitants of some other corner, how frequent their misunderstandings, how eager they are to kill one another, how fervent their hatreds.",
"Our posturings, our imagined self-importance, the delusion that we have some privileged position in the Universe, are challenged by this point of pale light. Our planet is a lonely speck in the great enveloping cosmic dark. In our obscurity, in all this vastness, there is no hint that help will come from elsewhere to save us from ourselves.",
"The Earth is the only world known so far to harbor life. There is nowhere else, at least in the near future, to which our species could migrate. Visit, yes. Settle, not yet. Like it or not, for the moment the Earth is where we make our stand.",
"It has been said that astronomy is a humbling and character-building experience. There is perhaps no better demonstration of the folly of human conceits than this distant image of our tiny world. To me, it underscores our responsibility to deal more kindly with one another, and to preserve and cherish the pale blue dot, the only home we've ever known"
];
const AUDIO="media/pale-blue-dot-reading.mp3";   /* 3 min 33 s; the first 8.7 s are silent */
const START=8.5, END=0;
const TIMES=[];
const BY="Carl Sagan, Pale Blue Dot (1994)";
const IMG="img/moments/pale-blue-dot.jpg";
const CREDIT="Voyager 1 looked back from 6 billion km on 14 Feb 1990. NASA/JPL-Caltech (2020 reprocessing).";
/* cues: each sentence, with long sentences broken after a comma or dash; short ones joined. Joined back they give PARAS exactly. */
const CUES=(()=>{const MAX=110,out=[];PARAS.forEach((p,pi)=>{const S=p.match(/[^.!?]+(?:[.!?]+["\u201d]?|$)\s*/g).map(s=>s.trim()).filter(Boolean);
 let buf="";const push=()=>{if(buf){out.push({t:buf,p:pi});buf=""}};
 S.forEach(s=>{let parts=[s];if(s.length>MAX){parts=[];let c="";s.split(/(?<=,|\u2013)\s+/).forEach(b=>{if(c&&(c+" "+b).length>MAX){parts.push(c);c=b}else c=c?c+" "+b:b});if(c)parts.push(c)}
  parts.forEach(x=>{if(buf&&(buf+" "+x).length<=MAX&&x.length<45&&buf.length<60)buf+=" "+x;else{push();buf=x}})});push()});return out})();

const css=`.pbd-ov{position:fixed;inset:0;z-index:200;background:#000;opacity:0;transition:opacity 1.4s ease;outline:none}
.pbd-ov.in{opacity:1}
.pbd-ov .pic{position:absolute;inset:0;background:url(${IMG}) 59% 52%/cover}
.pbd-ov .words{position:absolute;left:50%;top:9vh;transform:translateX(-50%);width:min(860px,88vw);text-align:center;opacity:0;transition:opacity 1.6s ease 1s}
.pbd-ov.in .words{opacity:1}
.pbd-ov .cue{margin:0;min-height:3.2em;display:flex;align-items:center;justify-content:center;font:400 clamp(24px,2.3vw,34px)/1.45 "IM Fell English",Georgia,serif;color:var(--ink);text-shadow:0 2px 14px #000,0 0 3px #000;transition:opacity .5s ease}
.pbd-ov .cue.out{opacity:0}
.pbd-ov .wnav{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:12px}
.pbd-ov .wnav .n{font:700 var(--fs-cap) var(--font-body);color:var(--mut);min-width:5.5em;font-variant-numeric:tabular-nums}
.pbd-ov button.ic{min-width:48px;min-height:48px;padding:0;display:inline-flex;align-items:center;justify-content:center}
.pbd-ov .cap{position:absolute;left:50%;bottom:6vh;transform:translateX(-50%);width:min(600px,90vw);text-align:center;background:var(--panel);border:1px solid var(--edge2);border-radius:16px;padding:18px 24px 16px;box-shadow:0 12px 40px rgba(0,0,0,.55);opacity:0;transition:opacity 1.6s ease 2.4s}
.pbd-ov.in .cap{opacity:1}
.pbd-ov .cap b{display:block;color:var(--ink);font:800 clamp(22px,2vw,28px)/1.25 var(--font-head);margin-bottom:6px}
.pbd-ov .cap span{display:block;color:var(--mut);font-size:var(--fs-cap)}
.pbd-ov .cap .row{margin-top:14px;display:flex;justify-content:center;gap:12px;flex-wrap:wrap}
.pbd-ov .aud{position:absolute;right:20px;top:20px;display:flex;align-items:center;gap:10px}
.pbd-ov .aud .t{font:700 var(--fs-cap) var(--font-body);color:var(--ink);background:rgba(3,5,13,.7);border-radius:10px;padding:6px 10px;font-variant-numeric:tabular-nums}
.pbd-ov .full{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.6);z-index:3}
.pbd-ov .full.on{display:flex}
.pbd-ov .pbd-fbox{width:min(720px,92vw);max-height:min(640px,86vh);display:flex;flex-direction:column;background:var(--panel-solid);border:1px solid var(--edge2);border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,.7)}
.pbd-ov .pbd-fh{display:flex;align-items:center;gap:12px;padding:14px 20px;border-bottom:1px solid var(--edge)}
.pbd-ov .pbd-fh h2{margin:0;flex:1;font:800 1.3rem var(--font-head)}
.pbd-ov .pbd-fb{overflow:auto;padding:16px 22px 20px;font:400 19px/1.6 "IM Fell English",Georgia,serif;color:var(--ink)}
.pbd-ov .pbd-fb p{margin:0 0 .8em}.pbd-ov .pbd-fb cite{display:block;font-style:italic;color:var(--mut)}
@media (max-width:820px){.pbd-ov .words{top:76px}.pbd-ov .cue{font-size:21px}.pbd-ov .aud{right:12px;top:12px}}
@media (max-height:760px){.pbd-ov .words{top:72px}.pbd-ov .cap{bottom:3vh;padding:14px 20px 12px}}
body:has(.pbd-ov) .lkd-pill{display:none}
@media (prefers-reduced-motion:reduce){.pbd-ov,.pbd-ov .words,.pbd-ov .cap,.pbd-ov .cue{transition:none}}`;
const SVG=d=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const PLAY='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
const PAUSE='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>';
const PREV=SVG('<path d="M15 5l-7 7 7 7"/>'),NEXT=SVG('<path d="M9 5l7 7-7 7"/>');
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const soundOn=()=>{try{return localStorage.getItem("lk-sound")==="on"}catch(e){return false}};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const TIMED=TIMES.length===CUES.length;

function show(opts){
 opts=opts||{};
 if(!document.getElementById("pbdCss")){const s=document.createElement("style");s.id="pbdCss";s.textContent=css;document.head.appendChild(s);
  if(!document.querySelector('link[href*="IM+Fell"]')){const l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=IM+Fell+English&display=swap";document.head.appendChild(l)}}
 const o=document.createElement("div");o.className="pbd-ov";o.tabIndex=-1;o.setAttribute("role","dialog");o.setAttribute("aria-label","The Pale Blue Dot");
 o.innerHTML=`<div class="pic" role="img" aria-label="Voyager 1's photo of Earth as a tiny dot in a band of scattered sunlight"></div>
  <div class="words"><p class="cue" aria-live="polite"></p><div class="wnav"><button type="button" class="quiet ic pv" title="Previous line" aria-label="Previous line">${PREV}</button><span class="n"></span><button type="button" class="quiet ic nx" title="Next line" aria-label="Next line">${NEXT}</button></div></div>
  <div class="aud">${AUDIO?`<span class="t"></span><button type="button" class="ic pp" title="Play the reading" aria-label="Play the reading">${PLAY}</button>`:""}<button type="button" class="quiet sk">Skip</button></div>
  <div class="cap"><b>That dot is Earth.</b><span>${esc(CREDIT)}</span><div class="row"><button type="button" class="quiet fl">Read it all</button><button class="main go" type="button">Continue</button></div></div>
  <div class="full" role="dialog" aria-label="Pale Blue Dot, the whole passage"><div class="pbd-fbox"><div class="pbd-fh"><h2>Pale Blue Dot</h2><button type="button" class="done fd">Done</button></div><div class="pbd-fb">${PARAS.map(p=>`<p>${esc(p)}</p>`).join("")}<cite>${esc(BY)}</cite></div></div></div>`;
 document.body.appendChild(o);
 const q=c=>o.querySelector(c),go=q(".go"),sk=q(".sk"),pp=q(".pp"),tm=q(".t"),cue=q(".cue"),num=q(".wnav .n"),pv=q(".pv"),nx=q(".nx"),full=q(".full"),fd=q(".fd"),fl=q(".fl");
 let k=0,au=null;
 const setCue=i=>{i=Math.max(0,Math.min(CUES.length-1,i));if(i===k&&cue.textContent)return;k=i;cue.classList.add("out");setTimeout(()=>{cue.textContent=CUES[k].t;cue.classList.remove("out")},cue.textContent?250:0);num.textContent=(k+1)+" of "+CUES.length;pv.disabled=k===0;nx.disabled=k===CUES.length-1};
 const jump=i=>{setCue(i);if(au&&TIMED&&!au.paused)au.currentTime=TIMES[k]};
 pv.onclick=()=>jump(k-1);nx.onclick=()=>jump(k+1);
 cue.textContent="";k=-1;setCue(0);
 if(AUDIO){
  au=new Audio(AUDIO);au.preload="metadata";
  const end=()=>END>0?END:(au.duration||0),len=()=>Math.max(0,end()-START);
  const paint=()=>{const on=!au.paused,w=on?"Pause the reading":"Play the reading";pp.innerHTML=on?PAUSE:PLAY;pp.title=w;pp.setAttribute("aria-label",w);tm.textContent=mmss(Math.max(0,au.currentTime-START))+" / "+mmss(len())};
  const play=()=>{if(au.currentTime<START||(END>0&&au.currentTime>=END)||au.ended)au.currentTime=TIMED?Math.max(START,TIMES[k]):START;au.play().then(paint).catch(paint)};
  au.addEventListener("loadedmetadata",()=>{if(au.currentTime<START)au.currentTime=START;paint()});
  au.addEventListener("timeupdate",()=>{if(END>0&&au.currentTime>=END){au.pause();au.currentTime=START}
   if(TIMED&&!au.paused){let i=0;while(i+1<TIMES.length&&TIMES[i+1]<=au.currentTime)i++;setCue(i)}paint()});
  au.addEventListener("pause",paint);au.addEventListener("play",paint);
  pp.onclick=()=>{if(au.paused){try{localStorage.setItem("lk-sound","on")}catch(e){}play()}else au.pause()};
  paint();if(soundOn())play();
 }
 const openFull=()=>{full.classList.add("on");fd.focus()},shutFull=()=>{full.classList.remove("on");fl.focus()};
 fl.onclick=openFull;fd.onclick=shutFull;full.onclick=e=>{if(e.target===full)shutFull()};
 let gone=false;
 const close=cb=>{if(gone)return;gone=true;removeEventListener("keydown",key,true);if(au){au.pause();au.removeAttribute("src");au.load()}o.classList.remove("in");setTimeout(()=>o.remove(),600);if(cb)cb()};
 const done=()=>close(opts.onDone),skip=()=>close(opts.onSkip||opts.onDone);
 const key=e=>{const fo=full.classList.contains("on");
  if(e.key==="Escape"){e.stopImmediatePropagation();e.preventDefault();fo?shutFull():done()}
  else if(e.key==="Tab"){e.preventDefault();const f=(fo?[fd]:[pv,nx,pp,sk,fl,go]).filter(b=>b&&!b.disabled);let i=f.indexOf(document.activeElement);i=(i+(e.shiftKey?-1:1)+f.length)%f.length;f[i<0?0:i].focus()}
  else if(!fo&&(e.key==="ArrowRight"||e.key==="ArrowLeft")){e.preventDefault();jump(k+(e.key==="ArrowRight"?1:-1))}};
 go.onclick=done;sk.onclick=skip;addEventListener("keydown",key,true);
 requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.add("in")));setTimeout(()=>go.focus(),400);
 return {close:done};
}
window.LK_PBD={show,cues:CUES,paras:PARAS,audio:AUDIO,start:START,end:END,times:TIMES};
})();
