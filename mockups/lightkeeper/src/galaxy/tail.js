document.getElementById("earthBtn").onclick=openEarth;
const mb2=document.getElementById("modeBtn");function showMode(){mb2.innerHTML=MODE==="story"?"&#127918; Story mode":"&#129517; Free mode";document.getElementById("earthBtn").style.display=MODE==="story"?"":"none"}
mb2.onclick=()=>{MODE=MODE==="story"?"free":"story";try{localStorage.setItem("lk-mode",MODE)}catch(e){}showMode();dock();chapter();if(sel>=0)renderPanel(sel);toast(MODE==="story"?"STORY MODE":"FREE MODE",MODE==="story"?"Unlock as you go":"Everything open",MODE==="story"?"Branches open as your class reaches them, and the rocket must launch first.":"Every branch and the hangar are open. Stars still light up only from your real results.")};showMode();
addEventListener("keydown",e=>{if(e.key==="Escape"&&EMBED&&document.body.classList.contains("cinema")){try{parent.postMessage({lk:"close"},"*")}catch(x){}return}if(e.key==="Escape"){if(story.classList.contains("open"))story.classList.remove("open");else if(hOpen)document.getElementById("hClose").click();else closeSys()}});
addEventListener("keydown",e=>{if(e.key!=="Tab"||!hOpen)return;const f=[...document.querySelectorAll("#hangar button,#hangar a[href]")].filter(x=>x.offsetParent);if(!f.length)return;const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&(i===-1||i===f.length-1)){e.preventDefault();f[0].focus()}});
addEventListener("resize",resize);
makeGalaxy();loadRealms();resize();dock();chapter();cam.x=cam.tx;cam.y=cam.ty;cam.z=cam.tz;
const h=location.hash;const mb=h.match(/^#branch-(\d)$/);
if(mb)openSys(+mb[1]-1);else if(h==="#hangar")openHangar();else if(h.startsWith("#unlock-"))openHangar(h.slice(8));else if(h==="#log")storyLog();else if(h==="#replay"){WEEK=0;playing=true}else if(h==="#free"){MODE="free";showMode()}else if(h==="#earth"||(h===""&&MODE==="story"&&!EMBED)){openEarth()}
if(EMBED)document.body.classList.add("embed");if(h==="#replay")document.body.classList.add("replaying");
requestAnimationFrame(frame);
}</script></body></html>
