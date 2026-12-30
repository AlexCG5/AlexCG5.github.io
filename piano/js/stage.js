// Dibujo del pentagrama, las notas que caen y el teclado, y lógica de práctica.
const SOL = {c:'Do',d:'Re',e:'Mi',f:'Fa',g:'Sol',a:'La',b:'Si'};
const SHARP = ['c','c#','d','d#','e','f','f#','g','g#','a','a#','b'];
const spellOf = m => { const s = SHARP[m % 12]; return {l: s[0], a: s[1] ? 1 : 0, o: Math.floor(m / 12) - 1, m}; };
const nm = n => (store.set.names === 'abc' ? n.l.toUpperCase() : SOL[n.l]) + (n.a > 0 ? '♯' : n.a < 0 ? '♭' : '');
const nameOf = m => nm(spellOf(m));
const isBlack = m => [1, 3, 6, 8, 10].includes(m % 12);
const COL = {R: '#ff7a59', Rd: '#d9512f', L: '#4fb8f0', Ld: '#2687c4', ok: '#58c98a', bad: '#e8264d', key: '#fffdf8', blk: '#17131a', felt: '#c0143c', line: '#5a4654', mute: '#a08e9b', txt: '#f6eef2'};
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const P2 = {}; const glyph = k => P2[k] || (P2[k] = new Path2D(GLYPHS[k]));

function fitCanvas(cv) {
  const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width * d), h = Math.round(r.height * d);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return {g, w: r.width, h: r.height};
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }

// ---------- Teclado ----------
class Keys {
  constructor(lo, hi) { this.lo = lo; this.hi = hi; while (isBlack(this.lo)) this.lo--; while (isBlack(this.hi)) this.hi++; }
  layout(w) {
    if (this.w === w) return; this.w = w; this.x = {};
    let n = 0; for (let m = this.lo; m <= this.hi; m++) if (!isBlack(m)) n++;
    this.ww = w / n; let i = 0;
    for (let m = this.lo; m <= this.hi; m++) if (isBlack(m)) this.x[m] = [i * this.ww - this.ww * .3, this.ww * .6]; else this.x[m] = [i++ * this.ww, this.ww];
  }
  draw(g, y, w, h, color, label) {
    this.layout(w); g.textAlign = 'center';
    for (let m = this.lo; m <= this.hi; m++) if (!isBlack(m)) {
      const [x, kw] = this.x[m], c = color(m);
      g.fillStyle = c || COL.key; rr(g, x + .5, y, kw - 1, h - 1, [0, 0, 5, 5]); g.fill();
      g.fillStyle = 'rgba(60,20,40,.16)'; g.fillRect(x + 2, y + h - 6, kw - 4, 4);
      const t = label && label(m);
      if (t && kw > 13) { g.fillStyle = c ? '#fff' : '#6b5561'; g.font = `600 ${Math.max(9, Math.min(14, kw * .42))}px Figtree,sans-serif`; g.fillText(t, x + kw / 2, y + h - 13); }
    }
    for (let m = this.lo; m <= this.hi; m++) if (isBlack(m)) {
      const [x, kw] = this.x[m], c = color(m), bh = h * .62;
      g.fillStyle = COL.blk; rr(g, x, y, kw, bh, [0, 0, 4, 4]); g.fill();
      g.fillStyle = c || '#3a313d'; rr(g, x + kw * .14, y, kw * .72, bh - 5, [0, 0, 3, 3]); g.fill();
    }
    g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(0, y, w, 4);
  }
  hit(x, y, h) {
    if (y < 0 || y > h) return null;
    if (y < h * .62) for (let m = this.lo; m <= this.hi; m++) if (isBlack(m)) { const [a, w] = this.x[m]; if (x >= a && x < a + w) return m; }
    for (let m = this.lo; m <= this.hi; m++) if (!isBlack(m)) { const [a, w] = this.x[m]; if (x >= a && x < a + w) return m; }
    return null;
  }
}
// Dedos sobre el lienzo; varios a la vez y deslizando
function touchKeys(cv, getRect, keys) {
  const p = new Map();
  const at = e => { const r = cv.getBoundingClientRect(), k = getRect(); return keys().hit(e.clientX - r.left, e.clientY - r.top - k.y, k.h); };
  cv.addEventListener('pointerdown', e => { const m = at(e); if (m == null) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} p.set(e.pointerId, m); Input.down(m, 85, 'touch'); });
  cv.addEventListener('pointermove', e => { if (!p.has(e.pointerId)) return; const m = at(e), o = p.get(e.pointerId); if (m != null && m !== o) { Input.up(o); p.set(e.pointerId, m); Input.down(m, 80, 'touch'); } });
  for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, e => { if (p.has(e.pointerId)) { Input.up(p.get(e.pointerId)); p.delete(e.pointerId); } });
}

// ---------- Pentagrama ----------
const wi = n => n.o * 7 + 'cdefgab'.indexOf(n.l);
const staffY = (n, clef, y0, s) => clef === 'G' ? y0 + (wi({l: 'f', o: 5}) - wi(n)) * s / 2 : y0 + (wi({l: 'a', o: 3}) - wi(n)) * s / 2;
function gl(g, k, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fill(glyph(k)); g.restore(); }
function staffLines(g, x, w, y0, s) { g.fillStyle = COL.mute; for (let i = 0; i < 5; i++) g.fillRect(x, y0 + i * s - .5, w, 1); }
const clefAt = (g, clef, x, y0, s) => clef === 'G' ? gl(g, 'treble', x, y0 + 3 * s, s) : gl(g, 'bass', x, y0 + s, s);
// Dibuja un acorde (o nota) con plica, corchete, puntillo y alteraciones
function chord(g, ns, clef, x, y0, s, color, acc) {
  const d = ns[0].d, ys = ns.map(n => staffY(n, clef, y0, s)), top = Math.min(...ys), bot = Math.max(...ys);
  const head = d >= 3.99 ? 'whole' : d >= 1.99 ? 'half' : 'black', hw = 1.18 * s;
  ns.forEach((n, i) => {
    const y = ys[i]; g.fillStyle = COL.mute;
    for (let l = y0 + 5 * s; l <= y + .1; l += s) g.fillRect(x - .4 * s, l - .5, 2 * s, 1);
    for (let l = y0 - s; l >= y - .1; l -= s) g.fillRect(x - .4 * s, l - .5, 2 * s, 1);
    g.fillStyle = color(n); gl(g, head, x, y, s);
    const a = acc ? acc(n) : n.a ? (n.a > 0 ? 'sharp' : 'flat') : null; if (a) gl(g, a, x - 1.25 * s, y, s);
    const b = d >= 3.99 ? 0 : [3, 1.5, .75].some(v => Math.abs(d - v) < .02); if (b) { g.beginPath(); g.arc(x + hw + .5 * s, y - (Math.round((y - y0) / s * 2) % 2 ? 0 : s / 2), .2 * s, 0, 7); g.fill(); }
  });
  if (d < 3.99) {
    const up = (top + bot) / 2 > y0 + 2 * s; g.fillStyle = color(ns[0]);
    const sx = up ? x + hw - 1.2 : x, ey = up ? top - 3.4 * s : bot + 3.4 * s;
    g.fillRect(sx, up ? ey : top, 1.3, up ? bot - ey : ey - top);
    if (d < .99) gl(g, (d < .45 ? 'f16' : 'f8') + (up ? 'u' : 'd'), sx, ey, s);
  }
}
const restOf = d => d >= 3.99 ? ['r1', 1] : d >= 1.99 ? ['r2', 2] : d >= .99 ? ['r4', 2] : d >= .49 ? ['r8', 2] : ['r16', 2];

// ---------- Escenario de práctica ----------
class Stage {
  constructor(box, score, opt = {}) {
    this.s = buildScore(score);
    Object.assign(this, {mode: 'wait', hands: 'RL', rate: 1, metro: false, view: store.set.view, loop: null, playing: false, anyKey: false, onEnd() {}, onState() {}}, opt);
    this.bpb = this.s.barLen; this.cv = document.createElement('canvas'); this.cv.className = 'stage'; this.cv.setAttribute('role', 'img');
    this.cv.setAttribute('aria-label', 'Partitura, notas que caen y teclado'); box.append(this.cv);
    this.range(); this.accidentals();
    touchKeys(this.cv, () => this.kr || {y: 0, h: 0}, () => this.keys);
    this.unsub = Input.on(e => this.note(e));
    this.flash = {}; this.reset();
    const f = now => { if (this.dead) return; this.raf = requestAnimationFrame(f); this.step(Math.min(.1, (now - (this.t0 || now)) / 1000)); this.t0 = now; this.draw(); };
    this.raf = requestAnimationFrame(f);
  }
  destroy() { this.dead = true; cancelAnimationFrame(this.raf); this.unsub(); Input.expect = null; Sound.hush(); this.cv.remove(); }
  range() {
    const ms = this.s.notes.filter(n => this.hands.includes(n.h) || this.mode === 'listen' || this.s.notes.every(x => x.h === n.h)).map(n => n.m);
    let lo = Math.min(...ms), hi = Math.max(...ms); lo -= lo % 12; hi += 11 - hi % 12;
    while (hi - lo < 23) { if (lo > 48) lo -= 12; else hi += 12; }
    if (hi - lo > 40) { lo = Math.min(...ms) - 1; hi = Math.max(...ms) + 1; }
    this.keys = new Keys(lo, hi);
  }
  accidentals() { // sostenidos, bemoles y becuadros según el compás
    this.acc = new Map(); let bar = -1, mem = {};
    const T = [...this.s.notes].sort((a, b) => a.t - b.t); let bi = 0;
    for (const n of T) {
      while (bi < this.s.bars.length - 1 && n.t >= this.s.bars[bi + 1].t - 1e-6) bi++;
      if (bi !== bar) { bar = bi; mem = {}; }
      const k = n.l + n.o, was = mem[k] || 0;
      if (n.a !== was) this.acc.set(n, n.a > 0 ? 'sharp' : n.a < 0 ? 'flat' : 'nat');
      mem[k] = n.a;
    }
  }
  get mine() { return n => this.mode !== 'listen' && this.hands.includes(n.h); }
  span() { const b = this.s.bars; return this.loop ? [b[this.loop[0]].t, b[this.loop[1]].t + b[this.loop[1]].d] : [0, this.s.len]; }
  reset() {
    const [a, z] = this.span(); this.pos = a; this.hit = new Set(); this.miss = new Set(); this.sounded = new Set(); this.errors = 0; this.offs = [];
    const inR = this.s.notes.filter(n => n.t >= a - 1e-6 && n.t < z - 1e-6);
    this.play = inR; const g = {};
    inR.filter(this.mine).forEach(n => (g[n.t.toFixed(4)] ||= []).push(n));
    this.groups = Object.values(g).sort((x, y) => x[0].t - y[0].t); this.gi = 0; this.wrongAt = -1;
    this.lastBeat = null; Sound.hush();
  }
  start() { Sound.init(); if (this.done) { this.reset(); this.done = false; } const [a] = this.span(); if (this.mode !== 'wait' && this.pos <= a + 1e-6 && this.mode === 'tempo') this.pos = a - Math.max(this.bpb, 2); this.playing = true; this.lastBeat = null; this.onState(); }
  pause() { this.playing = false; Sound.hush(); this.onState(); }
  restart() { this.playing = false; this.done = false; this.reset(); this.onState(); }
  set(o) { Object.assign(this, o); if ('hands' in o || 'mode' in o || 'loop' in o) { this.playing = false; this.done = false; this.range(); this.reset(); } this.onState(); }
  get bps() { return this.s.bpm * this.rate / 60; }

  auto(n) { if (Input.mic && this.mode !== 'listen') return; Sound.on(n.m, n.h === 'R' ? 80 : 60, n.d / this.bps * .95); }
  step(dt) {
    const g = this.groups[this.gi];
    Input.expect = this.playing && this.mode !== 'listen' ? (g ? [...new Set(g.filter(n => !this.hit.has(n)).map(n => n.m))] : []) : null;
    if (!this.playing) return;
    const [, z] = this.span(); let p = this.pos + dt * this.bps;
    if (this.mode === 'wait' && g && p >= g[0].t) p = g[0].t;
    const beat = Math.floor(p + 1e-6);
    if (this.mode === 'tempo' || this.metro && this.mode === 'listen') {
      if (this.lastBeat !== null && beat > this.lastBeat && beat < z && (this.metro || beat < this.span()[0]) && !Input.mic) {
        const b = this.s.bars.findLast ? this.s.bars.findLast(b => b.t <= beat + 1e-6) : null; Sound.tick(!b || Math.abs(b.t - beat) < 1e-6);
      }
      this.lastBeat = beat;
    }
    for (const n of this.play) if (n.t <= p + 1e-6 && !this.sounded.has(n) && !(this.mode === 'wait' && g && n.t >= g[0].t - 1e-6)) { // la otra mano espera a la tuya
      this.sounded.add(n);
      if (!this.mine(n)) this.auto(n);
    }
    if (this.mode === 'tempo') {
      const w = this.win();
      while (this.gi < this.groups.length && this.groups[this.gi][0].t < p - w) { this.groups[this.gi].forEach(n => this.hit.has(n) || this.miss.add(n)); this.gi++; }
    }
    this.pos = p;
    if (p >= z && (this.mode !== 'wait' || !g)) this.finish();
  }
  win() { return Math.max(.18, .24 * this.bps); }
  finish() {
    if (this.loop) { const k = this.mode; this.reset(); if (k === 'tempo') this.pos -= Math.max(this.bpb, 2); return; }
    this.playing = false; this.done = true;
    const tot = this.groups.reduce((a, g) => a + g.length, 0);
    const pct = !tot ? 0 : this.mode === 'tempo' ? Math.round(100 * this.hit.size / (tot + this.errors * .5)) : Math.round(100 * tot / (tot + this.errors));
    this.onState(); this.onEnd({mode: this.mode, pct, errors: this.errors, total: tot, missed: this.miss.size});
  }
  note(e) {
    if (!e.on || this.mode === 'listen') return;
    if (!this.playing) { // tocar la primera nota también arranca
      const g = this.groups[0];
      if (this.mode === 'wait' && !this.done && this.gi === 0 && g && g.some(n => n.m === e.m)) this.start(); else return;
    }
    if (this.mode === 'wait') {
      const g = this.groups[this.gi]; if (!g) return;
      const k = g.filter(n => (this.anyKey || n.m === e.m) && !this.hit.has(n));
      if (!k.length) { if (!g.some(n => n.m === e.m)) { this.errors++; this.flash[e.m] = performance.now(); } return; }
      k.forEach(n => this.hit.add(n));
      if (g.every(n => this.hit.has(n))) {
        this.pos = Math.max(this.pos, g[0].t); this.gi++;
      }
    } else {
      const w = this.win(); let best = null;
      for (let i = this.gi; i < this.groups.length && this.groups[i][0].t < this.pos + w; i++)
        for (const n of this.groups[i]) if ((this.anyKey || n.m === e.m) && !this.hit.has(n) && !this.miss.has(n) && Math.abs(n.t - this.pos) <= w && (!best || Math.abs(n.t - this.pos) < Math.abs(best.t - this.pos))) best = n;
      if (best) { this.hit.add(best); this.offs.push((this.pos - best.t) / this.bps); }
      else if (this.pos > this.span()[0] - w) { this.errors++; this.flash[e.m] = performance.now(); }
    }
  }

  draw() {
    const {g, w, h} = fitCanvas(this.cv); if (!w || !h) return;
    g.fillStyle = '#231520'; g.fillRect(0, 0, w, h);
    const kh = Math.min(170, Math.max(78, h * .24)), both = this.s.notes.some(n => n.h === 'L');
    let y = 0;
    if (this.view !== 'fall') { const sh = this.view === 'staff' ? h - kh - 4 : Math.min(h * .46, both ? 230 : 140); this.staff(g, w, sh, both); y = sh; }
    if (this.view !== 'staff') this.fall(g, w, y, h - kh - 4 - y);
    g.fillStyle = COL.felt; g.fillRect(0, h - kh - 4, w, 5);
    this.kr = {y: h - kh, h: kh};
    const now = performance.now(), want = {}, G = this.groups[this.gi];
    if (this.mode === 'wait' && G) G.forEach(n => { if (!this.hit.has(n)) want[n.m] = n.h; });
    const sounding = {}; if (this.mode === 'listen' || this.playing) for (const n of this.play) if (!this.mine(n) && this.pos >= n.t && this.pos < n.t + n.d * .95 && this.sounded.has(n)) sounding[n.m] = n.h;
    const inG = m => this.play.some(n => n.m === m && this.hit.has(n) && n.t <= this.pos + .5 && n.t + n.d > this.pos - .5);
    this.keys.draw(g, h - kh, w, kh, m => {
      if (this.flash[m] && now - this.flash[m] < 350) return COL.bad;
      if (Input.held.has(m)) return inG(m) ? COL.ok : '#b99aac';
      if (want[m] && !this.hide) return COL[want[m]];
      return sounding[m] ? COL[sounding[m] + 'd'] : null;
    }, m => store.set.keyNames ? (m === 60 && store.set.names === 'abc' ? 'C4' : nameOf(m)) : m === 60 ? nameOf(m) : '');
    if (this.pos < this.span()[0] - .01 && this.playing) {
      g.fillStyle = COL.txt; g.font = '400 72px "Young Serif",serif'; g.textAlign = 'center'; g.fillText(Math.ceil(this.span()[0] - this.pos - 1e-6), w / 2, (h - kh) / 2 + 24);
    }
  }
  nc(n) { return this.hit.has(n) ? COL.ok : this.miss.has(n) ? COL.bad : this.hands.includes(n.h) || this.mode === 'listen' ? COL[n.h] : '#7d6b78'; }
  fall(g, w, y0, H) {
    if (H < 20) return; this.keys.layout(w);
    g.save(); g.beginPath(); g.rect(0, y0, w, H); g.clip();
    const beats = Math.max(4, Math.min(8, H / 62)), px = H / beats, Y = t => y0 + H - (t - this.pos) * px;
    for (let m = this.keys.lo; m <= this.keys.hi; m++) if (m % 12 === 0 || m % 12 === 5) { g.fillStyle = m % 12 ? '#33222f' : '#4a3344'; g.fillRect(this.keys.x[m][0], y0, 1, H); }
    for (const b of this.s.bars) { const y = Y(b.t); if (y > y0 - 2 && y < y0 + H + 2) { g.fillStyle = COL.line; g.fillRect(0, y, w, 1); } }
    for (const n of this.s.notes) {
      const yb = Y(n.t), nh = n.d * px; if (yb - nh > y0 + H || yb < y0) continue;
      const k = this.keys.x[n.m]; if (!k) continue;
      const dim = !this.hands.includes(n.h) && this.mode !== 'listen';
      g.globalAlpha = dim ? .5 : 1; g.fillStyle = this.nc(n); const r = Math.min(7, k[1] / 3);
      rr(g, k[0] + 1, yb - nh + 1.5, k[1] - 2, Math.max(6, nh - 3), r); g.fill();
      if (isBlack(n.m)) { g.fillStyle = 'rgba(0,0,0,.28)'; g.fill(); }
      if (k[1] > 14 && nh > 15 && !dim) {
        g.fillStyle = isBlack(n.m) ? '#fff' : '#2a0f1a'; g.textAlign = 'center'; const fs = Math.max(9.5, Math.min(15, k[1] * .5));
        g.font = `700 ${fs}px Figtree,sans-serif`; g.fillText(nm(n), k[0] + k[1] / 2, yb - 6);
        if (n.f && nh > 34) { g.font = `500 ${fs}px Figtree,sans-serif`; g.fillText(n.f, k[0] + k[1] / 2, yb - 9 - fs); }
      }
      g.globalAlpha = 1;
    }
    g.restore();
  }
  staff(g, w, H, both) {
    g.save(); g.beginPath(); g.rect(0, 0, w, H); g.clip(); g.fillStyle = '#2d1c29'; g.fillRect(0, 0, w, H);
    const s = Math.max(6, Math.min(13, H / (both ? 19.5 : 13))), y1 = both ? 4.4 * s + (H - 19.5 * s) / 2 : (H - 4 * s) / 2, y2 = y1 + 9.2 * s, x0 = 5.2 * s + 14;
    const px = Math.max(46, Math.min(90, w / 9)) * (this.dens ||= Math.min(2.4, Math.max(1, .5 / Math.min(...this.s.notes.map(n => n.d))))), X = t => x0 + 1.6 * s + (t - this.pos) * px;
    staffLines(g, 0, w, y1, s); if (both) staffLines(g, 0, w, y2, s);
    const yEnd = (both ? y2 : y1) + 4 * s;
    for (const b of this.s.bars) { const x = X(b.t) - 1.9 * s; if (x > x0 - 8 && x < w) { g.fillStyle = COL.mute; g.fillRect(x, y1, 1, yEnd - y1); } }
    { const x = X(this.s.len) - s; if (x < w) { g.fillStyle = COL.mute; g.fillRect(x, y1, 1, yEnd - y1); g.fillRect(x + 4, y1, 3, yEnd - y1); } }
    if (!this.cg) { const c = {}; this.s.notes.forEach(n => (c[n.h + n.t.toFixed(4) + '/' + (n.d >= 1.99 ? n.d : Math.round(n.d * 100))] ||= []).push(n)); this.cg = Object.values(c); }
    for (const c of this.cg) { const x = X(c[0].t); if (x > x0 - 40 && x < w + 20) { const bass = c[0].h === 'L'; g.globalAlpha = x < x0 ? .35 : 1; chord(g, c, bass ? 'F' : 'G', x, bass ? y2 : y1, s, n => this.nc(n), n => this.acc.get(n)); } }
    g.fillStyle = COL.mute; g.globalAlpha = 1;
    for (const r of this.s.rests || []) { const x = X(r.t); if (x > x0 && x < w) { const [k, l] = restOf(r.d); gl(g, k, x, (r.h === 'L' ? y2 : y1) + l * s, s); } }
    g.fillStyle = '#2d1c29'; g.fillRect(0, 0, x0 - 4, H); g.save(); g.beginPath(); g.rect(0, 0, x0 - 4, H); g.clip(); staffLines(g, 0, w, y1, s); if (both) staffLines(g, 0, w, y2, s); g.restore();
    g.fillStyle = COL.txt; clefAt(g, 'G', 6, y1, s); if (both) clefAt(g, 'F', 6, y2, s);
    g.textAlign = 'center'; g.font = `${2.6 * s}px "Young Serif",serif`; for (const y of both ? [y1, y2] : [y1]) { g.fillText(this.s.sig[0], 4.3 * s + 6, y + 1.9 * s); g.fillText(this.s.sig[1], 4.3 * s + 6, y + 3.95 * s); }
    g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(X(this.pos) - .5 * s, 0, 2.2 * s, H);
    g.restore();
  }
}

// Pentagrama fijo para leer notas sueltas
function drawStill(cv, ns, clef) {
  const {g, w, h} = fitCanvas(cv), s = Math.min(16, h / 13), y0 = (h - 4 * s) / 2; g.clearRect(0, 0, w, h);
  staffLines(g, 0, w, y0, s); g.fillStyle = COL.txt; clefAt(g, clef, 14, y0, s);
  const x0 = 14 + 4 * s, step = (w - x0) / ns.length; ns.forEach((n, i) => chord(g, [{...n, d: 1}], clef, x0 + step * (i + .5) - s * .6, y0, s, () => n.c || COL.R));
}
