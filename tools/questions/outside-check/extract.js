// Pull the labs' own Learn and Check questions and the core skill questions out of the live pages, as plain records.
const {chromium}=require('playwright'); const fs=require('fs');
const LABS=['forces','electricity','waves','energy','matter','magnetism','astrophysics','radioactivity'];
(async()=>{const b=await chromium.launch(); const recs=[];
for(const lab of LABS){ const p=await b.newPage(); p.on('dialog',d=>d.dismiss());
 await p.goto(`http://localhost:8765/sims/${lab}-lab.html`); await p.waitForTimeout(2500);
 const r=await p.evaluate((lab)=>{ const out=[]; const strip=h=>String(typeof h==='function'?(()=>{try{const v=h();return v==null||v===''?'FN⟪⟫':v}catch(e){return 'FN⟪⟫'}})():h==null?'':h).replace(/<span class="ework[^"]*">((?:<span[^>]*>[^<]*<\/span>)*)<\/span>/g,'\n$1\n').replace(/<br\s*\/?>/g,'\n').replace(/<\/(p|li|div)>/g,'\n').replace(/<(p|div)\b[^>]*>/g,'\n').replace(/<span class="wl">([^<]*)<\/span><span>=<\/span><span>([^<]*)<\/span>/g,'\n$1 = $2').replace(/<[^>]+>/g,'').replace(/&nbsp;|\u00a0/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\n\s*\n+/g,'\n').trim();
  const norm=s=>s.replace(/\d+(\.\d+)?/g,'#');
  const ans=a=>{ if(!a) return {type:'none'}; const t=a.type;
    if(t==='num'||t==='own') return {type:'num',v:a.v,unit:a.unit||'',label:a.label||'',tol:a.tol,wv:a.wv||{}};
    if(t==='mc') return {type:'mc',o:(a.o||[]).map((x,i)=>({t:strip(x),ok:i===a.c,why:strip((a.w||{})[i]||'')}))};
    if(t==='dd'){ const z={}, word=a.mode==='word'; (a.zones||[]).forEach((q,i)=>z[q.id]=word?'gap '+(i+1):strip(q.name));
      const r={type:'dd',mode:a.mode,cards:(a.cards||[]).map(c=>({t:strip(c.t),ok:c.ok,z:c.z==null?null:(z[c.z]||c.z)})),zones:(a.zones||[]).map(q=>z[q.id]),order:a.order};
      if(word){ let n=0; r.text=strip((a.parts||[]).map(p=>typeof p==='string'?p:'[gap '+(++n)+']').join('')); r.typed=!!a.typed; if(a.typed) r.gaps=(a.zones||[]).map(q=>(q.gap&&q.gap.ans)||[]); }
      return r; }
    return {type:t,raw:JSON.stringify(a).slice(0,300)}; };
  const one=x=>({kind:x.kind,q:strip(x.q),sub:strip(x.sub||''),a:ans(x.a),why:strip(x.why||''),hint:strip(x.hint||''),plain:typeof EMPTY!=='undefined'&&EMPTY.test(String(x.fig)),fig:String(x.fig||'').slice(0,200)});
  for(const s of SIMS){ const stars=(typeof TEST!=='undefined'&&TEST[s.id])||[];
   // Check questions
   let T=[]; try{T=s.checkGen?stdTemplates(s):[]}catch(e){}
   T.forEach((t,i)=>{ if(typeof t!=='function') return; const g={};
     for(let k=0;k<60;k++){ let q; try{q=t()}catch(e){q=null} if(!q) continue; const parts=[].concat(q).map(one); const key=norm(parts.map(x=>x.q+'|'+(x.a.o||[]).map(o=>o.t).sort().join('/')+'|'+(x.a.cards||[]).map(o=>o.t).sort().join('/')).join('#'));
       if(!g[key]) g[key]={parts,raw:new Set()}; g[key].raw.add(JSON.stringify(parts.map(x=>[x.q,x.a.v]))); }
     Object.values(g).forEach((v,j,arr)=>out.push({src:'lab',lab,sim:s.id,simName:s.name||s.title,stars,code:`L-${lab}-${s.id}-C${i+1}`+(arr.length>1?'.'+(j+1):''),part:'Check',parts:v.parts,varies:v.raw.size>1}));
   });
   // Learn steps
   for(const [tag,fn] of [['L',s.learnSteps],['E',s.learnStepsEasy]]){ if(!fn) continue; let L=[]; try{L=fn.call(s)}catch(e){}
    L.forEach((st,i)=>{ if(!st) return; const code=`L-${lab}-${s.id}-${tag}${i+1}`, base={src:'lab',lab,sim:s.id,simName:s.name||s.title,stars,code,part:tag==='L'?'Learn':'Learn (easier)',title:strip(st.title),do:strip(st.do),ok:strip(st.ok||''),teach:strip(st.teach||''),hint:strip(st.hint||'')};
     if(st.pred) out.push(Object.assign(base,{parts:[{kind:'learn',q:strip(st.pred.q),a:{type:'mc',o:(st.pred.o||[]).map((x,k)=>({t:strip(x),ok:k===st.pred.c,why:strip((st.pred.w||{})[k]||'')}))}}]}));
     else if(st.num) out.push(Object.assign(base,{parts:[{kind:'learn',q:'',a:{type:'num',v:st.num.v,unit:st.num.unit||'',label:st.num.label||''}}]}));
     else if(st.q||st.dd) out.push(Object.assign(base,{parts:[{kind:'learn',q:strip(typeof st.q==='string'?st.q:(st.q&&st.q.q)||''),a:st.dd?ans(Object.assign({type:'dd'},st.dd)):ans(st.a||(st.q&&st.q.a))}]}));
    });}
  } return out; }, lab);
 recs.push(...r); await p.close(); console.error(lab, r.length); }
// core
{ const p=await b.newPage(); await p.goto('http://localhost:8765/skills/index.html'); await p.waitForTimeout(2500);
 const r=await p.evaluate(()=>{ const C=window.COSMOS_CHECK, out=[]; const strip=h=>String(h==null?'':h).replace(/<\/(p|li|div)>/g,'\n').replace(/<li>/g,'- ').replace(/<p class="qh">([^<]*)<\/p>/g,'**$1:**\n').replace(/<sup>([^<]*)<\/sup>/g,(m,d)=>d.replace(/[−0-9]/g,c=>'⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['−0123456789'.indexOf(c)])).replace(/<[^>]+>/g,'').replace(/⟦|⟧/g,'').replace(/&nbsp;|\u00a0/g,' ').replace(/&amp;/g,'&').replace(/\n\s*\n+/g,'\n').trim();
  const norm=s=>s.replace(/\d+(\.\d+)?/g,'#'); let seed=11; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
  for(const k in C.STARS){ const S=C.STARS[k]; for(const pt of S.points){ const T=(C[pt]||{}).T||{}; Object.keys(T).forEach(n=>{ const g={};
    for(let i=0;i<80;i++){ let it; try{it=T[n](rnd)}catch(e){continue} if(!it) continue; const rec={stem:strip(it.stem),type:it.type,unit:it.unit||'',answer:it.answer,opts:(it.opts||[]).slice().sort((a,b)=>a.n-b.n).map(o=>({t:strip(o.t),ok:o.k===it.answer,why:strip(o.why||'')})),say:strip(it.say||''),work:(it.work||[]).map(w=>w[0]+' = '+w[1]),fig:String(it.fig||''),figText:strip(it.fig||'')};
      const key=norm(rec.stem+'|'+rec.figText+'|'+rec.opts.map(o=>o.t).sort().join('/')); if(!g[key]) g[key]={rec,raw:new Set()}; g[key].raw.add(rec.stem+rec.figText+rec.opts.map(o=>o.t).join()); }
    Object.values(g).forEach((v,j,arr)=>out.push({src:'core',star:k,starName:S.name,skill:S.skill,point:pt,code:`C-${k}-${pt}-${n}`+(arr.length>1?'.'+(j+1):''),rec:v.rec,varies:v.raw.size>1})); }); } }
  return out;});
 recs.push(...r); console.error('core', r.length); }
fs.mkdirSync('/tmp/qx',{recursive:true}); fs.writeFileSync('/tmp/qx/live.json',JSON.stringify(recs)); await b.close();})();
