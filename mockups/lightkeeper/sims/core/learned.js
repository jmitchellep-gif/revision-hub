/* A finished Learn is a finished lesson: adds {id, star, t} to lk-learned (docs/hub.md, "Finished lessons"), which the student site reads and live.js saves.
   One row for each star of the simulation, each time a student reaches the end. Not when half the steps or more were skipped. The stars come from lab-map.js. */
{ const TEST = {}, file = location.pathname.split('/').pop(); for(const L of Object.values(window.COSMOS_LAB_MAP || {})) for(const [star, list] of Object.entries(L.stars)) for(const x of list) if((x.file || L.file) === file) (TEST[x.sim] = TEST[x.sim] || []).push(star);
  window.COSMOS_LEARNED = TEST; const save0 = saveProg, sent = new WeakSet();
  saveProg = function(){ for(const id in LRN){ const L = LRN[id]; if(!L || L.ph !== 'done' || sent.has(L)) continue; sent.add(L); if(!(TEST[id] || []).length || L.res.filter(r => r === 's').length*2 >= L.steps.length) continue;
      try{ const list = JSON.parse(localStorage.getItem('lk-learned') || '[]'); for(const star of TEST[id]) list.push({id:'lab-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10), star, t:Date.now()}); localStorage.setItem('lk-learned', JSON.stringify(list)); }catch(e){} }
    return save0.apply(this, arguments); }; }
