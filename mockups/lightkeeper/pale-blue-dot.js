/* The Pale Blue Dot: Voyager 1's photo of Earth, with Carl Sagan's words in writing and his reading as audio.
   Used at the end of the launch sequence (rocket.html) and in the staff demo's closing (moment.html?m=closing).
   Sagan's text and recording are in copyright: John supplies both. Until then the photo shows on its own.
   To add them: put the passage's lines in LINES (one string per line, exactly as published) and the recording's file name in AUDIO. */
(function(){
const LINES=[];
const AUDIO="";                       /* e.g. "img/moments/pale-blue-dot-sagan.mp3" */
const BY="Carl Sagan, Pale Blue Dot (1994)";
const IMG="img/moments/pale-blue-dot.jpg";
const CREDIT="Voyager 1 looked back from 6 billion km on 14 Feb 1990. NASA/JPL-Caltech (2020 reprocessing).";

const css=`.pbd-ov{position:fixed;inset:0;z-index:200;background:#000;opacity:0;transition:opacity 1.4s ease}
.pbd-ov.in{opacity:1}
.pbd-ov .pic{position:absolute;inset:0;background:url(${IMG}) 59% 52%/cover}
.pbd-ov .txt{position:absolute;left:6vw;top:50%;transform:translateY(-50%);max-width:min(520px,44vw);font:400 clamp(18px,1.6vw,22px)/1.6 "IM Fell English",Georgia,serif;color:var(--ink);text-shadow:0 2px 12px #000;opacity:0;transition:opacity 2s ease 1.2s}
.pbd-ov.in .txt{opacity:1}
.pbd-ov .txt p{margin:0 0 .5em}.pbd-ov .txt cite{display:block;margin-top:14px;font-style:italic;color:var(--mut)}
.pbd-ov .cap{position:absolute;left:50%;bottom:7vh;transform:translateX(-50%);width:min(600px,90vw);text-align:center;background:var(--panel);border:1px solid var(--edge2);border-radius:16px;padding:20px 24px 18px;box-shadow:0 12px 40px rgba(0,0,0,.55);opacity:0;transition:opacity 1.6s ease 2.4s}
.pbd-ov.in .cap{opacity:1}
.pbd-ov .cap b{display:block;color:var(--ink);font:800 clamp(22px,2vw,28px)/1.25 var(--font-head);margin-bottom:6px}
.pbd-ov .cap span{display:block;color:var(--mut);font-size:16px}
.pbd-ov .cap .row{margin-top:18px;display:flex;justify-content:center}
@media (max-width:820px){.pbd-ov .txt{left:5vw;right:5vw;top:8vh;transform:none;max-width:none;font-size:17px}}
body:has(.pbd-ov) .lkd-pill{display:none}
@media (prefers-reduced-motion:reduce){.pbd-ov,.pbd-ov .txt,.pbd-ov .cap{transition:none}}`;

function show(opts){
 opts=opts||{};
 if(!document.getElementById("pbdCss")){const s=document.createElement("style");s.id="pbdCss";s.textContent=css;document.head.appendChild(s)}
 const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 const o=document.createElement("div");o.className="pbd-ov";o.tabIndex=-1;o.setAttribute("role","dialog");o.setAttribute("aria-label","The Pale Blue Dot");
 o.innerHTML=`<div class="pic" role="img" aria-label="Voyager 1's photo of Earth as a tiny dot in a band of scattered sunlight"></div>`
  +(LINES.length?`<blockquote class="txt">${LINES.map(l=>`<p>${esc(l)}</p>`).join("")}<cite>${esc(BY)}</cite></blockquote>`:"")
  +`<div class="cap"><b>That dot is Earth.</b><span>${esc(CREDIT)}</span><div class="row"><button class="main" type="button">Continue</button></div></div>`;
 document.body.appendChild(o);
 let au=null;if(AUDIO){au=new Audio(AUDIO);au.play().catch(()=>{})}
 const btn=o.querySelector("button");let gone=false;
 const done=()=>{if(gone)return;gone=true;removeEventListener("keydown",key,true);if(au)au.pause();o.classList.remove("in");setTimeout(()=>o.remove(),600);if(opts.onDone)opts.onDone()};
 const key=e=>{if(e.key==="Escape"){e.stopImmediatePropagation();e.preventDefault();done()}else if(e.key==="Tab"){e.preventDefault();btn.focus()}};
 btn.onclick=done;addEventListener("keydown",key,true);
 requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.add("in")));setTimeout(()=>btn.focus(),400);
 return {close:done};
}
window.LK_PBD={show,hasWords:()=>LINES.length>0,hasAudio:()=>!!AUDIO};
})();
