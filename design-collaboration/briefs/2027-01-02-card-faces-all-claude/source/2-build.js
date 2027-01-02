// node src/2-build.js [part of a name]   (serve this folder's parent on 127.0.0.1:8123 first)
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const want=process.argv[2]||'';
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:940,height:1316}});p.on('pageerror',e=>{console.log('ERR',e);process.exit(1)});
await p.goto('http://127.0.0.1:8123/cards/src/page.html');await p.waitForFunction('window.DONE',null,{timeout:60000});
await p.evaluate(()=>Promise.all([...document.querySelectorAll('image')].map(i=>new Promise(r=>{const n=new Image;n.onload=n.onerror=r;n.src=i.href.baseVal}))));await p.waitForTimeout(1500);
for(const id of await p.evaluate(()=>[...document.querySelectorAll('body>svg')].map(s=>s.id)))if(id.includes(want)){await p.locator('#'+id).screenshot({path:__dirname+'/../out/'+id+'.png',omitBackground:true})}
await b.close()})()
