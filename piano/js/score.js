// Convierte la notación compacta de canciones en notas.
// "e4:1 f# g" = nota, octava y duración en negras (octava y duración se heredan).
// "c4+e+g" acorde, "r" silencio, "_" alarga la nota anterior, "|" separa compases.
const PC = {c:0,d:2,e:4,f:5,g:7,a:9,b:11};
const LET = 'cdefgab';
const midiOf = (l, a, o) => 12 * (o + 1) + PC[l] + a;

function parseLine(str, hand, up = 0) {
  const notes = [], rests = [], bars = [];
  let oct = 4, dur = 1, t = 0, last = [];
  for (const bar of str.split('|')) {
    const t0 = t;
    for (const tok of bar.trim().split(/\s+/).filter(Boolean)) {
      const [head, d] = tok.split(':');
      if (d) dur = +d;
      if (!(dur > 0)) throw Error('duración: ' + tok);
      if (head === 'r') { rests.push({t, d: dur, h: hand}); last = []; }
      else if (head === '_') last.forEach(n => n.d += dur);
      else {
        last = head.split('+').map(x => {
          const m = /^([a-g])(#|b)?(\d)?$/.exec(x);
          if (!m) throw Error('nota: ' + tok);
          if (m[3]) oct = +m[3];
          const a = m[2] === '#' ? 1 : m[2] ? -1 : 0, o = oct + up;
          return {m: midiOf(m[1], a, o), l: m[1], a, o, t, d: dur, h: hand};
        });
        notes.push(...last);
      }
      t += dur;
    }
    bars.push({t: t0, d: t - t0});
  }
  return {notes, rests, bars, len: t};
}

const QUAL = {'':[[0,0],[2,4],[4,7]], m:[[0,0],[2,3],[4,7]], '7':[[0,0],[2,4],[6,10]], m7:[[0,0],[2,3],[6,10]]};
function chordTones(name, low) {
  const m = /^([A-G])(#|b)?(m7|m|7)?$/.exec(name);
  if (!m) throw Error('acorde: ' + name);
  const li = LET.indexOf(m[1].toLowerCase()), ra = m[2] === '#' ? 1 : m[2] ? -1 : 0;
  const root = PC[LET[li]] + ra;
  const spell = (step, semi) => {
    const l = LET[(li + step) % 7], pc = (root + semi + 120) % 12;
    let a = pc - PC[l]; if (a > 6) a -= 12; if (a < -6) a += 12;
    return {l, a, pc};
  };
  const at = (s, from) => { let x = from; while ((x % 12) !== s.pc) x++; return {l: s.l, a: s.a, o: Math.round((x - PC[s.l] - s.a) / 12) - 1, m: x}; };
  const tri = QUAL[m[3] || ''].map(([s, n]) => at(spell(s, n), low)).sort((a, b) => a.m - b.m);
  const bass = at(spell(0, 0), low - 7), fifth = at(spell(4, 7), bass.m), oct = at(spell(0, 0), bass.m + 1);
  return {tri, bass, fifth, oct};
}

// Mano izquierda a partir de acordes: "C | F:2 C:2 | G7"
function chordLine(str, bars, style, low, beat) {
  const notes = [], specs = str.split('|');
  const first = bars.length - specs.length;
  specs.forEach((spec, i) => {
    const bar = bars[i + first]; let t = bar.t;
    const items = spec.trim().split(/\s+/);
    items.forEach(it => {
      const [name, dd] = it.split(':'), d = dd ? +dd : bar.d / items.length;
      const c = chordTones(name, low), end = t + d;
      const put = (n, at, len) => at < end - 1e-6 && notes.push({...n, t: at, d: Math.min(len, end - at), h: 'L'});
      const all = (at, len) => c.tri.forEach(n => put(n, at, len));
      if (style === 'root') put(c.bass, t, d);
      else if (style === 'fifth') { put(c.bass, t, d); put(c.fifth, t, d); }
      else if (style === 'block') all(t, d);
      else if (style === 'waltz') { put(c.bass, t, 1); for (let b = 1; b < d - 1e-6; b++) all(t + b, 1); }
      else if (style === 'bass') for (let b = 0; b < d; b++) put(b % 2 ? c.fifth : c.bass, t + b, 1);
      else if (style === 'march') for (let b = 0; b < d; b++) { put(c.bass, t + b, .5); all(t + b + .5, .5); }
      else if (style === 'alberti') for (let b = 0; b < d * 2; b++) put(c.tri[[0, 2, 1, 2][b % 4]], t + b / 2, .5);
      else if (style === 'arp') for (let b = 0; b < d * 2; b++) put([c.bass, c.fifth, c.oct, c.fifth][b % 4], t + b / 2, .5);
      else if (style === 'tri') for (let b = 0; b < d * 2; b++) put(c.tri[b % 3], t + b / 2, .5);
      else if (style === 'boogie') {
        const x = [c.bass, chordTones(name.replace('7', ''), c.bass.m).tri.find(n => (n.m - c.bass.m) === 4), c.fifth,
          at6(c.bass)];
        for (let b = 0; b < d; b++) put(x[b % 4], t + b, 1);
      } else throw Error('estilo ' + style);
      t = end;
    });
    if (Math.abs(t - bar.t - bar.d) > 1e-6) throw Error('acordes no llenan el compás ' + (i + 1));
  });
  return notes;
}
const at6 = b => { // sexta mayor sobre el bajo
  const li = LET.indexOf(b.l), l = LET[(li + 5) % 7], m = b.m + 9, o = b.o + (li + 5 > 6 ? 1 : 0);
  return {l, o, m, a: m - midiOf(l, 0, o)};
};

function buildScore(s) {
  if (s.notes) return s;
  const [n, den] = s.sig || [4, 4], barLen = n * 4 / den;
  const R = parseLine(s.r, 'R', s.o || 0);
  let notes = R.notes, rests = R.rests, bars = R.bars, len = R.len;
  if (s.l) {
    const L = parseLine(s.l, 'L');
    if (Math.abs(L.len - R.len) > 1e-6) throw Error(`${s.id}: manos desiguales ${R.len}/${L.len}`);
    notes = notes.concat(L.notes); rests = rests.concat(L.rests);
  } else if (s.ch) {
    const lo = Math.min(...R.notes.map(x => x.m));
    notes = notes.concat(chordLine(s.ch, bars, s.st || 'block', lo < 59 ? 35 : 47));
  }
  if (s.fr) R.notes.forEach((x, i) => x.f = +s.fr[i] || 0);
  if (s.fl) notes.filter(x => x.h === 'L').forEach((x, i) => x.f = +s.fl[i] || 0);
  if (s.pos) { // posición fija de cinco dedos
    const wi = x => x.o * 7 + LET.indexOf(x.l), p = parseLine(s.pos, 'R').notes;
    const inPos = (h, base) => { const k = notes.filter(x => x.h === h); if (k.every(x => wi(x) >= wi(base) && wi(x) <= wi(base) + 4)) k.forEach(x => { const i = wi(x) - wi(base); x.f = h === 'R' ? i + 1 : 5 - i; }); };
    inPos('R', p[0]); if (p[1]) inPos('L', p[1]);
  }
  notes.sort((a, b) => a.t - b.t || a.m - b.m);
  return {...s, notes, rests, bars, len, barLen, sig: s.sig || [4, 4]};
}
if (typeof module !== 'undefined') module.exports = {buildScore, parseLine, chordTones};
