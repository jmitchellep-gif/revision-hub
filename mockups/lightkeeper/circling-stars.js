/* circling-stars.js (from "Make the ship view truly stunning"; colours moved to tokens.css, --orb-*): small bright stars going slowly round an artefact whose topic has every star at Main-sequence (John, 31 Dec 2026).
   LK_ORBIT(spec, n) gives {back, front}: two SVG strings. Lay them in this order, all in the same css pixels:
     main-<topic>.webp (the lit plinth), back, front-<topic>.webp (the artefact alone), front.
   spec = {c:[x,y], a:[x,y], b:[x,y], s} from places.json: a star at angle t stands at c + a cos t + b sin t; sin t > 0 is in front. n = the topic's own number of stars. */
(function(){
const N="http://www.w3.org/2000/svg",still=matchMedia("(prefers-reduced-motion: reduce)"),TURN=36000;
const P="M0-10C.9-2.6 2.6-.9 10 0 2.6.9.9 2.6 0 10-.9 2.6-2.6.9-10 0-2.6-.9-.9-2.6 0-10Z";
let id=0,run=false;
const at=(q,t)=>[q.c[0]+q.a[0]*Math.cos(t)+q.b[0]*Math.sin(t),q.c[1]+q.a[1]*Math.cos(t)+q.b[1]*Math.sin(t)];
const line=(q,f)=>{let d="";for(let i=0;i<=24;i++){const p=at(q,(f?0:Math.PI)+Math.PI*i/24);d+=(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)}return d};
function draw(ms){
  document.querySelectorAll("svg.orb").forEach(v=>{const q=v._q||(v._q=JSON.parse(v.dataset.q)),f=v.dataset.f==="1",n=q.n,z=q.s*Math.min(1,Math.sqrt(11/n)),el=v._e||(v._e=[...v.querySelectorAll(".os")]);
    for(let i=0;i<n;i++){const t=.35+2*Math.PI*(i/n-ms/TURN%1),d=Math.sin(t);
      if((d>=0)!==f){if(el[i]._h!==1){el[i]._h=1;el[i].style.display="none"}continue}
      if(el[i]._h!==0){el[i]._h=0;el[i].style.display=""}
      const p=at(q,t),k=z*(.86+.18*d)/10;el[i].setAttribute("transform",`translate(${p[0].toFixed(2)} ${p[1].toFixed(2)}) scale(${k.toFixed(3)})`)}})}
let last=0;function tick(ms){if(!document.querySelector("svg.orb")){run=false;return}if(!document.hidden&&ms-last>32){last=ms;draw(ms)}requestAnimationFrame(tick)}
function start(){draw(0);if(!still.matches&&!run){run=true;requestAnimationFrame(tick)}}
window.LK_ORBIT=function(q,n){const g="og"+(++id),J=JSON.stringify({...q,n}).replace(/"/g,"&quot;"),
  one=f=>`<svg class="orb" data-f="${f}" data-q="${J}" aria-hidden="true" style="position:absolute;left:0;top:0;width:1px;height:1px;overflow:visible;pointer-events:none"><defs><radialGradient id="${g}${f}"><stop offset="0" style="stop-color:var(--orb-1)" stop-opacity=".85"/><stop offset=".35" style="stop-color:var(--orb-2)" stop-opacity=".30"/><stop offset="1" style="stop-color:var(--orb-3)" stop-opacity="0"/></radialGradient></defs><path d="${line(q,f)}" fill="none" style="stroke:var(--orb-line)" stroke-width="${(q.s*.13).toFixed(2)}" opacity="${f?.9:.65}"/>${Array.from({length:n},()=>`<g class="os"><circle r="15" fill="url(#${g}${f})"/><path d="${P}" style="fill:var(--orb-star)"/></g>`).join("")}</svg>`;
  setTimeout(start,0);return{back:one(0),front:one(1)}};
window.LK_ORBIT.start=start;
})();
