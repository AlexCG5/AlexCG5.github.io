// Entrada de notas: USB (Web MIDI), Bluetooth MIDI, micrófono, pantalla y teclado del ordenador.
const Input = {
  held: new Map(), subs: new Set(), statusSubs: new Set(),
  midi: null, names: [], ble: null, mic: null, midiState: 'off',
  on(fn) { this.subs.add(fn); return () => this.subs.delete(fn); },
  get piano() { return this.names[0] || (this.ble && this.ble.name) || null; },
  changed() { this.statusSubs.forEach(f => f()); },
  down(m, vel = 80, src = 'touch') {
    this.held.set(m, {vel, src});
    const own = src === 'midi' ? store.set.localSound : src !== 'mic';
    if (own) Sound.on(m, vel);
    this.subs.forEach(f => f({m, vel, on: true, src}));
  },
  up(m, src = 'touch') {
    if (!this.held.delete(m)) return;
    if (src !== 'mic' && (src !== 'midi' || store.set.localSound)) Sound.off(m);
    this.subs.forEach(f => f({m, on: false, src}));
  },
  releaseAll() { [...this.held.keys()].forEach(m => this.up(m, this.held.get(m).src)); },
  msg(st, a, b) {
    const k = st & 0xf0;
    if (a === undefined) return;
    if (k === 0x90 && b > 0) this.down(a, b, 'midi');
    else if (k === 0x80 || k === 0x90) this.up(a, 'midi');
  },

  // --- USB ---
  async usb() {
    if (!navigator.requestMIDIAccess) throw Error('nomidi');
    if (!this.midi) {
      this.midi = await navigator.requestMIDIAccess({sysex: false});
      this.midi.onstatechange = () => this.scan();
    }
    this.scan(); return this.names.length;
  },
  scan() {
    this.names = [];
    for (const i of this.midi.inputs.values()) {
      if (i.state !== 'connected' || /midi through/i.test(i.name || '')) continue;
      i.onmidimessage = e => this.msg(e.data[0], e.data[1], e.data[2]);
      this.names.push(i.name || 'Piano MIDI');
    }
    if (!this.names.length && !this.ble) [...this.held].forEach(([m, h]) => h.src === 'midi' && this.up(m, 'midi'));
    this.changed();
  },
  async auto() { // reconecta sin preguntar si ya se dio permiso
    try { if ((await navigator.permissions.query({name: 'midi'})).state === 'granted') await this.usb(); } catch (e) {}
  },

  // --- Bluetooth MIDI ---
  async bluetooth() {
    if (!navigator.bluetooth) throw Error('nobt');
    const S = '03b80e5a-ede8-4b33-a751-6ce34ec4c700', C = '7772e5db-3868-4112-a1a9-f2669d106bf3';
    const dev = await navigator.bluetooth.requestDevice({filters: [{services: [S]}]});
    const ch = await (await (await dev.gatt.connect()).getPrimaryService(S)).getCharacteristic(C);
    ch.addEventListener('characteristicvaluechanged', e => this.packet(new Uint8Array(e.target.value.buffer)));
    await ch.startNotifications();
    dev.addEventListener('gattserverdisconnected', () => { this.ble = null; this.releaseAll(); this.changed(); });
    this.ble = {name: dev.name || 'Piano Bluetooth'}; this.changed();
  },
  packet(b) {
    let i = 1, st = 0;
    while (i < b.length) {
      if (b[i] & 0x80) { i++; if (b[i] & 0x80) st = b[i++]; } // marca de tiempo y, si cambia, estado
      if (st >= 0xf0 || !st) { i++; continue; }
      const one = (st & 0xf0) === 0xc0 || (st & 0xf0) === 0xd0;
      if (i + (one ? 0 : 1) >= b.length) break;
      this.msg(st, b[i], one ? 0 : b[i + 1]); i += one ? 1 : 2;
    }
  },

  // --- Micrófono ---
  // Cuando la app sabe qué notas espera (expect), comprueba solo esas; si no, estima la nota más clara.
  expect: null,
  async micOn() {
    const stream = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: false, noiseSuppression: false, autoGainControl: false}});
    const c = Sound.init(), src = c.createMediaStreamSource(stream), an = c.createAnalyser();
    an.fftSize = 8192; an.smoothingTimeConstant = 0; an.minDecibels = -110; src.connect(an);
    const F = new Float32Array(an.frequencyBinCount), T = new Float32Array(2048), hz = c.sampleRate / an.fftSize;
    const raw = new Float32Array(F.length); let before = new Float32Array(F.length).fill(-140), snaps = [], hist = [], got = 0, armed = 0, last = {};
    // Se queda con lo que ha crecido desde el ataque, para no confundir notas que aún resuenan
    const rise = () => { an.getFloatFrequencyData(raw); let t = -140; for (let i = 0; i < F.length; i++) { F[i] = Math.max(-115, 10 * Math.log10(Math.max(1e-12, 10 ** (raw[i] / 10) - .8 * 10 ** (before[i] / 10)))); if (i * hz > 70 && F[i] > t) t = F[i]; } return t; };
    const lev = f => { const b = f / hz; let v = -140; for (let i = Math.floor(b - .7); i <= Math.ceil(b + .7); i++) v = Math.max(v, F[i] ?? -140); return v; };
    const near = f => { const b = Math.round(f / hz), w = Math.max(4, Math.round(b * .1)); let s = 0, n = 0; for (let i = b - w; i <= b + w; i++) if (Math.abs(i - b) > 2) { s += F[i] ?? -140; n++; } return s / n; };
    const fr = m => 440 * 2 ** ((m - 69) / 12);
    const strength = m => { const f = fr(m), h = m < 52 ? [2, 3] : [1, 2]; const p = h.map(k => lev(f * k) - near(f * k)); return {p: Math.min(p[0], p[1] + 6), l: lev(f * h[0])}; };
    const guess = () => {
      let top = -140; for (let i = Math.floor(70 / hz); i < 3000 / hz; i++) top = Math.max(top, F[i]);
      if (top < -75) return null;
      let best = null, bs = 0;
      for (let m = 36; m <= 96; m++) {
        const f = fr(m); let s = 0;
        for (let k = 1; k <= 6; k++) { const l = lev(f * k); if (l > top - 40) s += (l - top + 40) / k ** .6; else if (k < 3) s -= 12 / k; }
        if (s > bs) { bs = s; best = m; }
      }
      return best;
    };
    const loop = () => {
      if (!this.mic) return;
      an.getFloatTimeDomainData(T); let r = 0; for (let i = 1024; i < 2048; i++) r += T[i] * T[i]; r = Math.sqrt(r / 1024);
      const now = performance.now();
      hist = hist.filter(x => now - x[0] < 90); const low = Math.min(r, ...hist.map(x => x[1])); hist.push([now, r]);
      if (!armed && r > .006 && r > low * 1.25 && now - (last.at || 0) > 90) { armed = last.at = now; const old = snaps.filter(x => now - x[0] > 70).pop(); if (old) before = old[1]; } // ataque
      if (!armed && (!snaps.length || now - snaps[snaps.length - 1][0] > 35)) { const x = new Float32Array(F.length); an.getFloatFrequencyData(x); snaps.push([now, x]); if (snaps.length > 5) snaps.shift(); }
      if (armed && now - armed > 110) {
        const top = rise();
        const hit = m => { if (now - (last[m] || 0) < 180) return; last[m] = now; this.down(m, 80, 'mic'); setTimeout(() => this.up(m, 'mic'), 200); };
        const ok = (this.expect || []).filter(m => { const s = strength(m); return s.p > 14 && s.l > Math.max(-85, top - 28); });
        if (ok.length) { got = armed; ok.forEach(hit); if (ok.length === this.expect.length || now - armed > 300) armed = 0; if (!armed) last.at = now; }
        else if (now - armed > 220) { const g = got !== armed && guess(); if (g) hit(g); armed = 0; last.at = now; }
      }
      this.mic.raf = requestAnimationFrame(loop);
    };
    this.mic = {stream, src}; loop(); this.changed();
  },
  micOff() { if (!this.mic) return; cancelAnimationFrame(this.mic.raf); this.mic.stream.getTracks().forEach(t => t.stop()); this.mic.src.disconnect(); this.mic = null; this.changed(); },
};

// Teclado del ordenador: A W S E D… empieza en Do central
const PCKEYS = 'awsedftgyhujkolpñ';
addEventListener('keydown', e => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  const i = PCKEYS.indexOf(e.key.toLowerCase()); if (i >= 0 && e.key.length === 1) Input.down(60 + i, 80, 'kbd');
});
addEventListener('keyup', e => { const i = PCKEYS.indexOf(e.key.toLowerCase()); if (i >= 0 && e.key.length === 1) Input.up(60 + i, 'kbd'); });
addEventListener('blur', () => Input.releaseAll());
