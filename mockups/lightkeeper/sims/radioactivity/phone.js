/* Radioactivity Lab on a phone: how tall each section's picture is, and which controls go under it. Load before core/phone.js. */
{ const TALL = {atom:494, equation:430, decay:764, geiger:410, detect:410, uses:330, fission:400, chain:620, fusion:400}, STAY = ['tube'];
  for(const s of SIMS){ const over = s.overlay; if(!TALL[s.id]) continue;
    s.phoneH = function(){ return this.sub === 'mystery' ? 400 : this.scn === 'waste' ? 480 : TALL[this.id]; };
    if(over) s.overlay = function(){ const o = over.apply(this, arguments); if(!narrow() || !o || !o.boxes) return o;
      return Object.assign({}, o, {boxes:o.boxes.map(b => STAY.includes(b.id) ? Object.assign({}, b, {keep:true}) : Object.assign({}, b, {x:10, y:this.phoneH(), w:W - 20, cls:(b.cls || '').replace(' gnar', '')}))}); }; } }
