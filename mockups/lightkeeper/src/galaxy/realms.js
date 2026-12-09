// ---------- real Roman Space Telescope images, one per realm ----------
const REALM_IMG=[
 ["lmc-core","Large Magellanic Cloud core",[0,.1,1,.8]],
 ["orion-nebula","Orion Nebula",[.08,.12,.84,.72]],
 ["carina-nebula-complex","Carina Nebula complex",[.28,0,.72,1]],
 ["milky-way-core","dust lanes near the Milky Way's core",[0,.5,1,.45]],
 ["carina-nebula-complex","Carina Nebula complex",[0,0,.45,.62]],
 ["fornax-a","Fornax A and NGC 1317",[.12,.08,.72,.84]],
 ["star-forming-region","a star-forming region near the Milky Way's centre",[0,0,1,1]],
 ["abell-3128","Abell 3128 galaxy cluster",[0,0,1,1]]];
const CORE_IMG=["milky-way-core","the Milky Way's core",[.12,.38,.76,.34]];
const IMGS={},PATCHES=[];
function patch(img,crop,w,h){const c=document.createElement("canvas");c.width=900;c.height=Math.round(900*h/w);const x=c.getContext("2d"),[fx,fy,fw,fh]=crop,iw=img.naturalWidth*fw,ih=img.naturalHeight*fh,s=Math.max(c.width/iw,c.height/ih);
 x.drawImage(img,img.naturalWidth*fx,img.naturalHeight*fy,iw,ih,(c.width-iw*s)/2,(c.height-ih*s)/2,iw*s,ih*s);
 x.globalCompositeOperation="destination-in";x.save();x.translate(c.width/2,c.height/2);x.scale(1,c.height/c.width);const g=x.createRadialGradient(0,0,0,0,0,c.width/2);g.addColorStop(0,"#000");g.addColorStop(.55,"rgba(0,0,0,.85)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.beginPath();x.arc(0,0,c.width/2,0,7);x.fill();x.restore();return c}
function addRealm(i){const r=i<0?CORE_IMG:REALM_IMG[i],img=IMGS[r[0]];if(!img)return;let cxw,cyw,ang,w,h;
 if(i<0){cxw=0;cyw=0;ang=0;w=620;h=430}else{const [x1,y1]=armP(i,.6),[x2,y2]=armP(i,.62);cxw=x1;cyw=y1;ang=Math.atan2(y2-y1,x2-x1);w=780;h=470}
 const cvp=patch(img,r[2],w,h);PATCHES.push({i,cv:cvp,x:cxw,y:cyw,ang,w,h});
 const d=gDim.getContext("2d");d.save();try{d.filter="grayscale(0.85) brightness(0.6)"}catch(e){}d.globalAlpha=.45;d.translate(GX+cxw,GY+cyw);d.rotate(ang);d.drawImage(cvp,-w/2,-h/2,w,h);d.restore()}
function loadRealms(){const names=[...new Set(REALM_IMG.map(r=>r[0]).concat(CORE_IMG[0]))];names.forEach(n=>{const im=new Image();im.onload=()=>{IMGS[n]=im;REALM_IMG.forEach((r,i)=>{if(r[0]===n)addRealm(i)});if(CORE_IMG[0]===n)addRealm(-1)};im.src="img/"+n+".jpg"})}
const lc=document.createElement("canvas"),lctx=lc.getContext("2d"),hc=document.createElement("canvas"),hctx=hc.getContext("2d");
