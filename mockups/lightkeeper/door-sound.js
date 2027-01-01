/* Sound for the blast doors. It knows nothing about the picture: the scene names each moment as it happens and this plays it, so the timings can change freely.
     const s = LK_DOOR_SOUND('sound/doors/', 'deep' or 'iron');
     button.onclick = () => s.start().then(...)   // must be inside a click: nothing can sound before one
     s.cue('lock-1')   s.stop()   s.mute(true)
   Moments, in order: lights-out, line-1..3, turn-1, lock-1, turn-2, lock-2, turn-3, lock-3, bars, dark, crack, heave, roll, land, arm, flare, lamps.
   A turn lasts until its lock, the roll until the land, the arm until the flare (up to 3, 9 and 6 s). "dark" silences everything before it.
   A moment with no file is silent. A file that hasn't arrived is skipped, never played late. Where the recordings come from: sound/SOURCES.md */
window.LK_DOOR_SOUND = function (base, set) {
  const SILENT = { iron: ['arm', 'flare'] };
  const NAMES = ['lights-out', 'line-1', 'line-2', 'line-3', 'turn-1', 'lock-1', 'turn-2', 'lock-2', 'turn-3', 'lock-3', 'bars', 'dark', 'crack', 'heave', 'roll', 'land', 'arm', 'flare', 'lamps'];
  /* what each moment ends, and how gently (s) */
  const ENDS = { 'lock-1': ['turn-1', .05], 'lock-2': ['turn-2', .05], 'lock-3': ['turn-3', .05], dark: ['*', .12], land: ['roll', .3], flare: ['arm', .5] };
  const has = n => NAMES.includes(n) && !(SILENT[set] || []).includes(n);
  let ctx = null, out = null, muted = false, live = [];
  const buf = {}, raw = {};
  const fetchAll = () => NAMES.filter(has).forEach(n => { raw[n] = raw[n] || fetch(base + set + '/' + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : null).catch(() => null); });
  function start(audio) {
    if (!ctx) { ctx = audio || new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = muted ? 0 : 1; out.connect(ctx.destination); }
    fetchAll(); const woken = ctx.resume ? ctx.resume() : 0;
    return Promise.all([woken, ...Object.keys(raw).map(n => raw[n].then(b => b && !buf[n] ? ctx.decodeAudioData(b.slice(0)).then(d => { buf[n] = d; }) : 0).catch(() => 0))]);
  }
  function fade(v, s, t) { if (v.gone) return; v.gone = true; v.g.gain.cancelScheduledValues(t); v.g.gain.setValueAtTime(1, t); v.g.gain.linearRampToValueAtTime(0, t + s); v.src.stop(t + s + .02); }
  function cue(n, when) {
    if (!ctx) return; const t = Math.max(ctx.currentTime, when || 0), e = ENDS[n];
    if (e) live.forEach(v => { if (e[0] === '*' || v.n === e[0]) fade(v, e[1], t); });
    if (!has(n) || !buf[n]) return;
    const src = ctx.createBufferSource(), g = ctx.createGain(), v = { n, src, g }; src.buffer = buf[n]; src.connect(g); g.connect(out); src.start(t);
    live.push(v); src.onended = () => { live = live.filter(x => x !== v); };
  }
  return { NAMES, has, start, cue, load: fetchAll, stop(s) { if (ctx) live.forEach(v => fade(v, s == null ? .25 : s, ctx.currentTime)); },
    mute(m) { muted = m; if (out) out.gain.setTargetAtTime(m ? 0 : 1, ctx.currentTime, .03); } };
};
