// Sonido de piano sintetizado: una muestra cada 3 semitonos, calculada al empezar.
const Sound = {
  ctx: null, bufs: {}, live: new Map(), vol: .8,
  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.out = this.ctx.createDynamicsCompressor();
      this.gain = this.ctx.createGain(); this.gain.gain.value = this.vol;
      this.gain.connect(this.out); this.out.connect(this.ctx.destination);
      let m = 60, i = 0; const order = [];
      for (let k = 21; k <= 108; k += 3) order.push(k);
      order.sort((a, b) => Math.abs(a - 60) - Math.abs(b - 60));
      const next = () => { if (i < order.length) { this.buf(order[i++]); setTimeout(next, 15); } };
      next();
    }
    if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {});
    return this.ctx;
  },
  buf(m) {
    if (this.bufs[m]) return this.bufs[m];
    const sr = 32000, f0 = 440 * 2 ** ((m - 69) / 12), life = Math.min(5, 1.3 + 3.6 * (108 - m) / 60), n = Math.floor(sr * life);
    const b = this.ctx.createBuffer(1, n, sr), x = b.getChannelData(0), B = .0003;
    for (let k = 1; k <= 14; k++) {
      const f = f0 * k * Math.sqrt(1 + B * k * k);
      if (f > sr * .45) break;
      const amp = Math.abs(Math.sin(Math.PI * k / 7.6)) / k ** (1 + (m - 40) / 90) + .02 / k;
      const tau = life / (2.6 + k * .55);
      for (const det of [1, 1.0006]) { // dos cuerdas ligeramente desafinadas
        const w = 2 * Math.PI * f * det / sr, c = 2 * Math.cos(w); let s1 = Math.sin(-w + k), s2 = Math.sin(-2 * w + k);
        const dec = Math.exp(-1 / (tau * sr)); let e = amp * .5;
        for (let i = 0; i < n; i++) { const s = c * s1 - s2; s2 = s1; s1 = s; x[i] += s * e; e *= dec; }
      }
    }
    let r = 1; for (let i = 0; i < sr * .02; i++) { r = (r * 16807) % 2147483647; x[i] += (r / 2147483647 - .5) * .25 * (1 - i / (sr * .02)); } // golpe del macillo
    let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(x[i]));
    for (let i = 0; i < n; i++) x[i] *= .7 / pk * Math.min(1, i / 60) * Math.min(1, (n - i) / 2000);
    return this.bufs[m] = b;
  },
  on(m, vel = 80, secs) {
    const c = this.init(), base = 21 + Math.round((m - 21) / 3) * 3;
    this.off(m);
    const s = c.createBufferSource(), g = c.createGain(), t = c.currentTime;
    s.buffer = this.buf(Math.max(21, Math.min(108, base))); s.playbackRate.value = 2 ** ((m - Math.max(21, Math.min(108, base))) / 12);
    g.gain.value = (vel / 127) ** 1.6 * .8;
    s.connect(g); g.connect(this.gain); s.start();
    const v = {s, g}; this.live.set(m, v);
    if (secs) v.tm = setTimeout(() => this.live.get(m) === v && this.off(m), secs * 1000);
  },
  off(m) {
    const v = this.live.get(m); if (!v) return;
    this.live.delete(m); clearTimeout(v.tm);
    const t = this.ctx.currentTime; v.g.gain.setTargetAtTime(0, t, .07); v.s.stop(t + .6);
  },
  hush() { [...this.live.keys()].forEach(m => this.off(m)); },
  tick(strong) {
    const c = this.init(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    o.frequency.value = strong ? 1600 : 1050; g.gain.setValueAtTime(.25, t); g.gain.exponentialRampToValueAtTime(.001, t + .06);
    o.connect(g); g.connect(this.out); o.start(); o.stop(t + .07);
  },
};
