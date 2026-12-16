/* Colours for SVG and canvas drawing, read from tokens.css so there is one source. */
window.PAL=(()=>{const cs=getComputedStyle(document.documentElement),g=n=>cs.getPropertyValue("--"+n).trim();
 return {arm:[1,2,3,4,5,6,7,8].map(i=>g("arm"+i)),ink:g("ink"),mut:g("mut"),dim:g("dim"),edge:g("edge"),edge2:g("edge2"),main:g("main"),done:g("done"),info:g("info"),fade:g("fade"),notyet:g("notyet"),
  conf:{r:g("conf-r"),a:g("conf-a"),g:g("conf-g")},st:{glimmer:g("st-glimmer"),proto:g("st-proto"),young:g("st-young"),bright:g("st-bright")},panel:g("panel-solid"),
  chart:{paper:g("chart-paper"),paper2:g("chart-paper-2"),stain:g("chart-stain"),ink:g("chart-ink"),sepia:g("chart-sepia"),pencil:g("chart-pencil"),desk:g("chart-desk"),halo:g("chart-halo")},
  night:{paper:g("night-bg"),paper2:g("night-bg"),stain:g("night-bg"),ink:g("night-ink"),sepia:g("night-dim"),pencil:g("night-grid"),desk:g("night-desk"),halo:g("night-halo")}}})();
