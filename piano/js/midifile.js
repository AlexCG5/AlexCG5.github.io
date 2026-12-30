// Lee un archivo .mid y lo convierte en una partitura practicable.
function readMidi(buf, name) {
  const b = new DataView(buf); let p = 0;
  const str = n => { let s = ''; while (n--) s += String.fromCharCode(b.getUint8(p++)); return s; };
  if (str(4) !== 'MThd') throw Error('No es un archivo MIDI');
  const hl = b.getUint32(p); const nt = b.getUint16(p + 6), div = b.getUint16(p + 8); p += 4 + hl;
  if (div & 0x8000) throw Error('Formato de tiempo no compatible');
  const tracks = []; let bpm = 0, sig = null;
  for (let k = 0; k < nt && p + 8 <= b.byteLength; k++) {
    const id = str(4), len = b.getUint32(p); p += 4; const end = p + len; if (id !== 'MTrk') { p = end; continue; }
    const vl = () => { let v = 0, c; do { c = b.getUint8(p++); v = v << 7 | c & 127; } while (c & 128); return v; };
    let t = 0, st = 0; const open = {}, notes = [];
    while (p < end) {
      t += vl(); let x = b.getUint8(p); if (x & 128) { p++; if (x < 0xf0) st = x; } else x = st;
      if (x === 0xff) { const ty = b.getUint8(p++), l = vl(); if (ty === 0x51 && !bpm) bpm = 6e7 / (b.getUint8(p) << 16 | b.getUint8(p + 1) << 8 | b.getUint8(p + 2)); if (ty === 0x58 && !sig) sig = [b.getUint8(p), 2 ** b.getUint8(p + 1)]; p += l; }
      else if (x >= 0xf0) { const l = vl(); p += l; }
      else {
        const c = x & 0xf0, a = b.getUint8(p++), v = c === 0xc0 || c === 0xd0 ? 0 : b.getUint8(p++), key = (x & 15) + ':' + a;
        if ((c === 0x90 || c === 0x80) && (x & 15) !== 9) {
          if (open[key]) { const o = open[key]; o.d = (t - o.tk) / div; delete open[key]; }
          if (c === 0x90 && v) { const o = {m: a, tk: t, d: .25}; notes.push(o); open[key] = o; }
        }
      }
    }
    p = end; if (notes.length) tracks.push(notes);
  }
  if (!tracks.length) throw Error('El archivo no tiene notas');
  const avg = n => n.reduce((s, x) => s + x.m, 0) / n.length, q = v => Math.round(v * 24) / 24;
  tracks.sort((x, y) => y.length - x.length);
  const use = tracks.slice(0, 2).sort((x, y) => avg(y) - avg(x));
  const raw = use.flatMap((tr, i) => tr.map(x => ({m: x.m, t: q(x.tk / div), d: Math.max(.125, q(x.d)), h: use.length > 1 ? (i ? 'L' : 'R') : x.m >= 60 ? 'R' : 'L'}))).filter(x => x.m >= 21 && x.m <= 108);
  return midiScore({t: name.replace(/\.midi?$/i, '').slice(0, 80), bpm: Math.round(bpm || 100), sig: sig || [4, 4], raw, extra: tracks.length > 2, id: 'm' + Date.now()});
}
function midiScore(o) {
  const notes = o.raw.map(x => ({...spellOf(x.m), ...x})).sort((a, b) => a.t - b.t || a.m - b.m);
  const len = Math.max(...notes.map(n => n.t + n.d)), bl = o.sig[0] * 4 / o.sig[1], bars = [];
  for (let t = 0; t < len - 1e-6; t += bl) bars.push({t, d: bl});
  return {...o, n: 0, a: 'Tu archivo MIDI', notes, rests: [], bars, len: bars.length * bl, barLen: bl};
}
