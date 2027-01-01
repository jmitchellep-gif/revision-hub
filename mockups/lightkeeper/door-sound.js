/* Sound for the blast doors: only what is moving, as it moves. It knows nothing about the picture or its timings: the scene announces each moment and this answers.
     const s = LK_DOOR_SOUND('sound/doors/'); s.load();
     button.onclick = () => { s.start(); ... }        // must be inside a click: nothing can sound before one
     s.listen(document)                                // hears the scene's "doors:moment" {name} and "doors:speed" {v: 0..1} events
     s.cue('lock-1')   s.speed(v)   s.stop()   s.mute(true)
   Sounds: turn-1..3 (a ring's motor, until its lock), lock-1..3, bars, load (the motor takes the weight), roll (until land), land.
   Moments with no sound here are silent on purpose. A file that hasn't arrived is skipped, never played late. Sources: sound/SOURCES.md */
window.LK_DOOR_SOUND = function (base) {
  const NAMES = ['turn-1', 'lock-1', 'turn-2', 'lock-2', 'turn-3', 'lock-3', 'bars', 'load', 'roll', 'land'];
  /* what each moment ends, and how gently (s) */
  const ENDS = { 'lock-1': ['turn-1', .07], 'lock-2': ['turn-2', .07], 'lock-3': ['turn-3', .07], roll: ['load', 1.6], land: ['roll', .22] };
  /* the scene's own names for the same moments */
  const SCENE = { 'ring-1-start': 'turn-1', 'ring-2-start': 'turn-2', 'ring-3-start': 'turn-3', 'ring-1': 'lock-1', 'ring-2': 'lock-2', 'ring-3': 'lock-3', 'bars-back': 'bars', 'doors-start': 'load', 'doors-moving': 'roll', 'doors-settle': 'land' };
  let ctx = null, out = null, muted = false, live = [], going = 1;
  const loud = u => .3 + .7 * Math.sqrt(u), pitch = u => .86 + .14 * u;
  const buf = {}, raw = {};
  const load = () => NAMES.forEach(n => { raw[n] = raw[n] || fetch(base + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : null).catch(() => null); });
  function start(audio) {
    if (!ctx) { ctx = audio || new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = muted ? 0 : 1; out.connect(ctx.destination); }
    load(); const woken = ctx.resume ? ctx.resume() : 0;
    return Promise.all([woken, ...NAMES.map(n => raw[n].then(b => b && !buf[n] ? ctx.decodeAudioData(b.slice(0)).then(d => { buf[n] = d; }) : 0).catch(() => 0))]);
  }
  function fade(v, s) { if (v.gone) return; v.gone = true; const t = ctx.currentTime; v.g.gain.setValueAtTime(1, t); v.g.gain.linearRampToValueAtTime(0, t + s); v.src.stop(t + s + .02); }
  function cue(n) {
    if (!ctx) return; const e = ENDS[n]; if (e) live.forEach(v => { if (v.n === e[0]) fade(v, e[1]); });
    if (!buf[n]) return;
    const src = ctx.createBufferSource(), g = ctx.createGain(), move = ctx.createGain(), v = { n, src, g, move };
    src.buffer = buf[n]; src.connect(move); move.connect(g); g.connect(out); if (n === 'roll') { move.gain.value = loud(going); src.playbackRate.value = pitch(going); } src.start(); live.push(v); src.onended = () => { live = live.filter(x => x !== v); };
  }
  /* the glide follows the doors: quieter and a little lower when they are slow */
  function speed(x) { const u = going = Math.max(0, Math.min(1, x)); if (!ctx) return; const t = ctx.currentTime; live.forEach(v => { if (v.n !== 'roll' || v.gone) return; v.move.gain.setTargetAtTime(loud(u), t, .05); v.src.playbackRate.setTargetAtTime(pitch(u), t, .08); }); }
  function stop(s) { if (ctx) live.forEach(v => fade(v, s == null ? .25 : s)); }
  return { NAMES, load, start, cue, speed, stop, get ready() { return NAMES.every(n => buf[n]); },
    listen(el) { el.addEventListener('doors:moment', e => { const n = e.detail && e.detail.name; if (n === 'skip') stop(); else cue(SCENE[n] || n); }); el.addEventListener('doors:speed', e => speed(e.detail.v)); },
    mute(m) { muted = m; if (out) out.gain.setTargetAtTime(m ? 0 : 1, ctx.currentTime, .03); } };
};
