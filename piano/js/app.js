// Pantallas, progreso y conexión del piano.
const $ = (s, r = document) => r.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const IC = {play: 'M7 4l13 8-13 8z', pause: 'M6 4h4v16H6zM14 4h4v16h-4z', back: 'M15 4l2 2-6 6 6 6-2 2-8-8z', rew: 'M5 5h3v14H5zM20 5v14L9 12z', close: 'M6 4l6 6 6-6 2 2-6 6 6 6-2 2-6-6-6 6-2-2 6-6-6-6z'};
const ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg>`;

const store = {
  data: {done: {}, best: {}, days: [], mine: []}, set: {names: 'sol', keyNames: true, view: 'both', localSound: false},
  load() { try { const d = JSON.parse(localStorage.getItem('piano.v1')); if (d) { Object.assign(this.data, d.data); Object.assign(this.set, d.set); } } catch (e) {} },
  save() { try { localStorage.setItem('piano.v1', JSON.stringify({data: this.data, set: this.set})); return true; } catch (e) { return false; } },
  today() { const d = new Date(), k = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; if (!this.data.days.includes(k)) this.data.days.push(k); },
};
store.load();
const mySongs = () => store.data.mine.map(midiScore), findSong = id => SONGS.find(s => s.id === id) || mySongs().find(s => s.id === id);
const nextLesson = () => LESSONS.find(l => !store.data.done[l.id]);
let toastT; const toast = m => { $('#toast').textContent = m; clearTimeout(toastT); toastT = setTimeout(() => $('#toast').textContent = '', 4000); };
let cleanup = []; const app = $('#app');
let wake; const awake = async on => { try { if (on) wake = await navigator.wakeLock.request('screen'); else { wake && wake.release(); wake = null; } } catch (e) {} };

// ---------- Conexión ----------
function connUI() {
  const b = $('#conn'), p = Input.piano; b.classList.toggle('on', !!(p || Input.mic));
  $('span', b).textContent = p || (Input.mic ? 'Micrófono' : 'Conectar piano'); b.title = p ? 'Piano conectado: ' + p : 'Conectar piano';
}
let lastPiano; Input.statusSubs.add(() => { connUI(); if (Input.piano && Input.piano !== lastPiano) toast('Piano conectado: ' + Input.piano); lastPiano = Input.piano; const s = $('#s-usb'); if (s && Input.names.length) s.textContent = 'Conectado: ' + Input.names.join(', ') + '. Toca una tecla.'; });
function dialog(html) { const d = $('#dlg'); d.innerHTML = `<button class="ic x" aria-label="Cerrar">${ic('close')}</button>` + html; $('.x', d).onclick = () => d.close(); if (!d.open) d.showModal(); return d; }
function connDialog() {
  const d = dialog(`<h2 id="dlg-t">Conectar tu piano</h2>
  <div class="way"><h3>Con cable USB</h3><p>La opción más rápida. Une el USB del piano (suele ser cuadrado, «USB to Host») con el móvil u ordenador. En un móvil Android puede hacer falta un adaptador OTG y activar «OTG» en los ajustes.</p><button class="btn" id="w-usb">Buscar piano por USB</button><p class="st" id="s-usb"></p></div>
  <div class="way"><h3>Por Bluetooth</h3><p>Para pianos con Bluetooth MIDI. Enciende el piano y no lo emparejes antes en los ajustes del móvil.</p><button class="btn" id="w-bt">Buscar por Bluetooth</button><p class="st" id="s-bt"></p></div>
  <div class="way"><h3>Con el micrófono</h3><p>Para pianos acústicos. Es menos preciso, sobre todo con acordes y notas graves. El sonido se analiza en tu dispositivo y no se graba.</p><button class="btn" id="w-mic">${Input.mic ? 'Dejar de escuchar' : 'Usar el micrófono'}</button><p class="st" id="s-mic"></p></div>
  <div class="way"><h3>Sin piano</h3><p>Toca las teclas de la pantalla. En un ordenador también sirven las letras A, W, S, E, D… desde el Do central.</p><p><a href="comprobar/">Comprobar si este móvil sirve</a></p></div>
  <h3 style="margin:18px 0 6px">Ajustes</h3>
  <label class="opt">Nombres de las notas<select id="o-names"><option value="sol">Do, Re, Mi</option><option value="abc">C, D, E</option></select></label>
  <label class="opt">Nombres escritos en las teclas<input type="checkbox" id="o-kn"></label>
  <label class="opt">Que la app suene al tocar mi piano<input type="checkbox" id="o-ls"></label>`);
  const say = (k, t) => $('#s-' + k, d).textContent = t;
  $('#w-usb', d).onclick = async () => {
    try { const n = await Input.usb(); say('usb', n ? 'Conectado: ' + Input.names.join(', ') + '. Toca una tecla.' : 'No veo ningún piano todavía. Revisa que esté encendido y el cable bien puesto; aparecerá solo.'); }
    catch (e) { say('usb', e.message === 'nomidi' ? 'Este navegador no admite pianos. Usa Chrome o Edge en Android, Windows, Mac o Linux.' : /NotAllowed|Security/.test(e.name) ? 'Falta el permiso. Toca el icono junto a la dirección de la web, permite los dispositivos MIDI y repite.' : 'El sistema no ha podido iniciar MIDI en este dispositivo.'); }
  };
  $('#w-bt', d).onclick = async () => {
    say('bt', 'Buscando…');
    try { await Input.bluetooth(); say('bt', 'Conectado: ' + Input.ble.name + '. Toca una tecla.'); }
    catch (e) { say('bt', e.message === 'nobt' ? 'Este navegador no permite Bluetooth. Usa Chrome o Edge.' : e.name === 'NotFoundError' ? 'No se eligió ningún piano. Si no aparece, comprueba que tenga Bluetooth MIDI y no solo audio.' : 'No se pudo conectar. Apaga y enciende el piano, y repite.'); }
  };
  $('#w-mic', d).onclick = async e => {
    if (Input.mic) { Input.micOff(); e.target.textContent = 'Usar el micrófono'; return say('mic', ''); }
    try { await Input.micOn(); e.target.textContent = 'Dejar de escuchar'; say('mic', 'Escuchando. Toca una nota y mira el teclado de la portada.'); } catch (x) { say('mic', 'No hay acceso al micrófono. Permítelo en los ajustes del navegador.'); }
  };
  const bind = (id, k, p) => { const x = $(id, d); x[p] = store.set[k]; x.onchange = () => { store.set[k] = x[p]; store.save(); }; };
  bind('#o-names', 'names', 'value'); bind('#o-kn', 'keyNames', 'checked'); bind('#o-ls', 'localSound', 'checked');
}
$('#conn').onclick = connDialog;

// ---------- Portada ----------
function chordName(ms) {
  const pcs = [...new Set(ms.map(m => m % 12))]; if (pcs.length < 3) return '';
  const T = {'0,4,7': '', '0,3,7': ' menor', '0,4,7,10': '7', '0,4,7,11': ' maj7', '0,3,7,10': ' menor 7', '0,3,6': ' disminuido', '0,4,8': ' aumentado', '0,4,10': '7'};
  for (const r of [Math.min(...ms) % 12, ...pcs]) { const k = pcs.map(p => (p - r + 12) % 12).sort((a, b) => a - b).join(); if (k in T) return 'Acorde de ' + nameOf(60 + r) + T[k]; }
  return '';
}
function liveBoard(box, lo, hi, color, onFrame) { // teclado suelto que reacciona a lo que toques
  const cv = document.createElement('canvas'); cv.className = 'still'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Teclado de piano'); box.append(cv);
  let keys = new Keys(lo, hi), rect = {y: 0, h: 1}, dead; touchKeys(cv, () => rect, () => keys);
  const f = () => { if (dead) return; requestAnimationFrame(f); const {g, w, h} = fitCanvas(cv); if (!w) return; const kh = onFrame ? Math.min(typeof onFrame.kh === 'number' ? onFrame.kh : 150, h) : h; rect = {y: h - kh, h: kh};
    if (onFrame) { g.fillStyle = '#231520'; g.fillRect(0, 0, w, h); onFrame(g, w, h - kh); }
    keys.draw(g, h - kh, w, kh, color, m => store.set.keyNames || m === 60 ? nameOf(m) : ''); g.fillStyle = '#7a0a26'; g.fillRect(0, h - kh, w, 4); };
  f(); cleanup.push(() => dead = 1); return cv;
}
function home() {
  const n = nextLesson(), d = store.data, started = Object.keys(d.done).length;
  app.innerHTML = `<section class="hero"><div class="in"><h1>${started ? 'Seguimos tocando' : 'Toca tu primera nota'}</h1>
  <p>${started ? `Llevas ${started} de ${LESSONS.length} clases.` : 'Pulsa las teclas de aquí abajo, o conecta tu piano y toca en él. Luego empieza la primera clase.'}</p>
  <div class="row">${n ? `<a class="btn inv" href="#c-${n.id}">${started ? 'Seguir' : 'Empezar'}: ${esc(n.t)}</a>` : ''}<a class="btn dk" href="#canciones">Elegir una canción</a></div></div></section>
  <div class="board" id="hb"></div><div class="now" id="now" aria-live="polite">Toca una tecla y te digo qué nota es</div>
  <div class="wrap">${started || Object.keys(d.best).length ? `<div class="stats"><div><b>${started}</b>clases hechas</div><div><b>${Object.keys(d.best).length}</b>canciones tocadas</div><div><b>${d.days.length}</b>días de práctica</div></div>` : ''}
  <h2 style="margin-bottom:18px">Tu camino, nivel a nivel</h2>${levels()}</div>`;
  const wide = innerWidth > 800; liveBoard($('#hb'), wide ? 48 : 60, wide ? 84 : 76, m => Input.held.has(m) ? '#ff7a59' : null);
  cleanup.push(Input.on(e => { if (!e.on) return; const ms = [...Input.held.keys()].sort((a, b) => a - b), c = chordName(ms); $('#now').innerHTML = `<b>${ms.map(nameOf).join(' ')}</b>${c}`; }));
}
const levels = () => LEVELS.map((t, i) => {
  const L = LESSONS.filter(l => l.n === i + 1), nx = nextLesson();
  return `<section class="lv"><div><h3>${i + 1}. ${t}</h3><p>${LEVEL_TXT[i]}</p></div><ul class="list">${L.map(l => `<li><a class="it ${l === nx ? 'next' : ''}" href="#c-${l.id}"><span><b>${esc(l.t)}</b><small>${l.s.length} pasos</small></span>${store.data.done[l.id] ? '<em>Hecha</em>' : l === nx ? '<em>Toca ahora</em>' : ''}</a></li>`).join('')}</ul></section>`; }).join('');
function classes() { app.innerHTML = `<div class="wrap"><h1 style="font-size:clamp(32px,5vw,46px)">Clases</h1><p style="margin:8px 0 20px">Van en orden, pero todas están abiertas: si ya tocas algo, empieza en tu nivel.</p>${levels()}</div>`; }

// ---------- Canciones ----------
let filt = {n: 0, q: ''};
function songs() {
  app.innerHTML = `<div class="wrap"><h1 style="font-size:clamp(32px,5vw,46px)">Canciones</h1><p style="margin-top:8px">${SONGS.filter(s => !s.tec).length} piezas tradicionales y clásicas, de una mano a concierto. Para cualquier otra, carga su archivo MIDI.</p>
  <div class="bar"><input type="search" id="q" placeholder="Buscar canción o autor" aria-label="Buscar canción o autor"><button class="btn alt" id="imp">Cargar archivo MIDI</button><input type="file" id="file" accept=".mid,.midi,audio/midi" hidden></div>
  <div class="bar" id="chips"></div><div id="sl"></div></div>`;
  const list = () => {
    const mine = mySongs(), F = ['Todas', ...LEVELS, 'Técnica', ...(mine.length ? ['Mías'] : [])]; if (filt.n >= F.length) filt.n = 0;
    $('#chips').innerHTML = F.map((f, i) => `<button class="chip" data-i="${i}" aria-pressed="${filt.n === i}">${f}</button>`).join('');
    const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), q = norm(filt.q.trim());
    const L = [...mine, ...SONGS].filter(s => (!q || norm(s.t + ' ' + s.a).includes(q)) && (filt.n === 0 || (filt.n <= 5 ? s.n === filt.n && !s.tec : filt.n === 6 ? s.tec : !s.n)));
    $('#sl').innerHTML = L.length ? `<ul class="list">${L.map(s => `<li><a class="it" href="#s-${s.id}"><span><b>${esc(s.t)}</b><small>${esc(s.a)}${s.n ? ', nivel ' + s.n : ''}</small></span>${store.data.best[s.id] ? `<em>${store.data.best[s.id]} %</em>` : ''}</a></li>`).join('')}</ul>` : '<p>No hay ninguna con ese nombre. Puedes cargar su archivo MIDI.</p>';
  };
  $('#q').value = filt.q; $('#q').oninput = e => { filt.q = e.target.value; list(); };
  $('#chips').onclick = e => { const b = e.target.closest('button'); if (b) { filt.n = +b.dataset.i; list(); } };
  $('#imp').onclick = () => $('#file').click();
  $('#file').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const s = readMidi(await f.arrayBuffer(), f.name); if (s.notes.length > 12000) throw Error('Es demasiado largo');
      store.data.mine.unshift({id: s.id, t: s.t, bpm: s.bpm, sig: s.sig, raw: s.raw});
      if (!store.save()) { store.data.mine.shift(); throw Error('No queda espacio para guardarlo'); }
      if (s.extra) toast('Tiene varios instrumentos: uso las dos pistas con más notas.'); location.hash = 's-' + s.id;
    } catch (x) { toast('No se pudo cargar: ' + (x instanceof RangeError ? 'el archivo está dañado' : x.message)); }
    e.target.value = '';
  };
  list();
}

// ---------- Práctica de una canción ----------
const MODES = {wait: 'Paso a paso', tempo: 'A tempo', listen: 'Escuchar'};
const VIEWS = {both: 'Todo', staff: 'Partitura', fall: 'Cascada'};
const seg = (id, o, cur) => `<div class="seg" id="${id}" role="group">${Object.entries(o).map(([k, v]) => `<button data-k="${k}" aria-pressed="${k === cur}">${v}</button>`).join('')}</div>`;
function onSeg(id, f) { const s = $(id); s.onclick = e => { const b = e.target.closest('button'); if (!b) return; [...s.children].forEach(x => x.setAttribute('aria-pressed', x === b)); f(b.dataset.k); }; }
function practice(id, opt = {}) {
  const song = findSong(id); if (!song) return songs();
  const sc = buildScore(song), two = sc.notes.some(n => n.h === 'L') && sc.notes.some(n => n.h === 'R'), hands = two ? opt.hands || 'RL' : sc.notes[0].h;
  document.body.classList.add('full'); awake(true);
  app.innerHTML = `<div class="prac"><div class="phead"><a class="ic" id="bk" href="${opt.back || '#canciones'}" aria-label="Volver">${ic('back')}</a><h1>${esc(song.t)}</h1>${song.n ? '' : '<button class="ic" id="del">Borrar</button>'}${opt.next ? '<button class="ic go" id="nx">Seguir</button>' : ''}</div>
  <div class="stagebox" id="sb"></div>
  <div class="ctl"><button class="ic go" id="pl" aria-label="Tocar">${ic('play')}</button><button class="ic" id="rs" aria-label="Volver al principio">${ic('rew')}</button>${seg('md', MODES, 'wait')}
  ${two ? seg('hd', {R: 'Derecha', L: 'Izquierda', RL: 'Las dos'}, hands) : ''}<label>Velocidad <input type="range" id="sp" min="30" max="130" step="5" value="100"><output id="spo">100 %</output></label>
  <button class="ic" id="lp" aria-pressed="false">Repetir compases</button><button class="ic" id="mt" aria-pressed="false">Metrónomo</button>${seg('vw', VIEWS, store.set.view)}</div></div>`;
  const st = window.stage = new Stage($('#sb'), sc, {hands, onState() { $('#pl').innerHTML = ic(st.playing ? 'pause' : 'play'); $('#pl').setAttribute('aria-label', st.playing ? 'Pausa' : 'Tocar'); }, onEnd(r) { result(r); }});
  cleanup.push(() => st.destroy());
  $('#pl').onclick = () => st.playing ? st.pause() : st.start(); $('#rs').onclick = () => st.restart();
  onSeg('#md', k => st.set({mode: k})); if (two) onSeg('#hd', k => st.set({hands: k})); onSeg('#vw', k => { store.set.view = k; store.save(); st.set({view: k}); });
  $('#sp').oninput = e => { st.set({rate: e.target.value / 100}); $('#spo').textContent = e.target.value + ' %'; };
  $('#mt').onclick = e => { st.set({metro: !st.metro}); e.currentTarget.setAttribute('aria-pressed', st.metro); };
  $('#lp').onclick = () => {
    const N = sc.bars.length, o = i => Array.from({length: N}, (_, k) => `<option value="${k}" ${k === i ? 'selected' : ''}>${k + 1}</option>`).join('');
    const d = dialog(`<h2 id="dlg-t">Repetir unos compases</h2><p>Elige un trozo corto y repítelo hasta que salga cómodo.</p><label class="opt">Desde el compás<select id="la">${o(st.loop ? st.loop[0] : 0)}</select></label><label class="opt">Hasta el compás<select id="lb">${o(st.loop ? st.loop[1] : Math.min(3, N - 1))}</select></label><div class="row" style="margin-top:14px"><button class="btn" id="lok">Repetir</button><button class="btn alt" id="lno">Tocar entera</button></div>`);
    $('#lok', d).onclick = () => { const a = +$('#la').value, b = +$('#lb').value; st.set({loop: [Math.min(a, b), Math.max(a, b)]}); $('#lp').setAttribute('aria-pressed', true); d.close(); };
    $('#lno', d).onclick = () => { st.set({loop: null}); $('#lp').setAttribute('aria-pressed', false); d.close(); };
  };
  if ($('#nx')) $('#nx').onclick = opt.next;
  if ($('#del')) $('#del').onclick = () => { const d = dialog(`<h2 id="dlg-t">¿Borrar «${esc(song.t)}»?</h2><p>Se quita de tus canciones en este dispositivo.</p><div class="row" style="margin-top:14px"><button class="btn" id="dy">Borrar</button></div>`); $('#dy', d).onclick = () => { store.data.mine = store.data.mine.filter(x => x.id !== id); store.save(); d.close(); location.hash = 'canciones'; }; };
  function result(r) {
    if (r.mode === 'listen') return;
    const full = !two || st.hands === 'RL'; store.today(); if (full) store.data.best[id] = Math.max(store.data.best[id] || 0, r.pct, 1); store.save();
    const avg = st.offs.length ? st.offs.reduce((a, b) => a + b, 0) / st.offs.length : 0;
    const tip = r.mode === 'wait' ? (r.pct >= 95 ? 'Muy limpio. Prueba ahora el modo «A tempo».' : r.pct >= 80 ? 'Vas bien. Repite los compases donde dudaste.' : 'Baja a una mano y repite de cuatro en cuatro compases.')
      : r.pct >= 90 ? (st.rate < 1 ? 'Sube un poco la velocidad.' : 'Lista para tocarla delante de alguien.') : avg > .07 ? 'Tiendes a llegar tarde: mira la nota siguiente antes de tocar.' : avg < -.07 ? 'Tiendes a adelantarte: escucha el metrónomo.' : 'Baja la velocidad y vuelve a intentarlo.';
    const d = dialog(`<h2 id="dlg-t">${esc(song.t)}</h2><div class="big">${r.pct} %</div><p>${r.total - r.missed} de ${r.total} notas${r.errors ? `, ${r.errors} ${r.errors === 1 ? 'tecla' : 'teclas'} de más` : ', sin teclas de más'}.${full ? '' : ' La marca se guarda al tocar con las dos manos.'}</p><p style="margin:10px 0 16px">${tip}</p><div class="row"><button class="btn" id="ag">Otra vez</button>${opt.next ? '<button class="btn alt" id="n2">Seguir la clase</button>' : '<button class="btn alt" id="n3">Más canciones</button>'}</div>`);
    $('#ag', d).onclick = () => { d.close(); st.restart(); };
    if ($('#n2', d)) $('#n2', d).onclick = () => { d.close(); opt.next(); }; if ($('#n3', d)) $('#n3', d).onclick = () => { d.close(); location.hash = 'canciones'; };
  }
}

// ---------- Clases ----------
const parseKeys = s => parseLine(s.replace(/ /g, ':1 ') + ':1', 'R').notes;
function lesson(id, i = 0) {
  const L = LESSONS.find(l => l.id === id); if (!L) return classes();
  clear(); const st = L.s[i], next = () => { if (i + 1 < L.s.length) lesson(id, i + 1); else finish(L); };
  if (st.k === 'song') return practice(st.id, {hands: st.hands, next, back: '#clases'});
  document.body.classList.add('full'); awake(true);
  const must = !['info'].includes(st.k);
  app.innerHTML = `<div class="les"><div class="lt"><div class="dots" role="img" aria-label="Paso ${i + 1} de ${L.s.length}">${L.s.map((_, k) => `<i class="${k <= i ? 'd' : ''}"></i>`).join('')}</div><h1>${esc(st.h)}</h1>${st.p ? `<p>${esc(st.p)}</p>` : ''}</div>
  <div class="stagebox" id="sb"></div><div class="foot"><button class="btn alt" id="pv">${i ? 'Atrás' : 'Salir'}</button><span class="msg" id="msg" aria-live="polite"></span>${st.k === 'play' || st.k === 'rhythm' ? '<button class="btn alt" id="hr">Escuchar</button><button class="btn" id="gg">Empezar</button>' : ''}<button class="btn ${must ? 'alt' : ''}" id="nx">${must ? 'Saltar' : i + 1 === L.s.length ? 'Terminar' : 'Seguir'}</button></div></div>`;
  $('#pv').onclick = () => i ? lesson(id, i - 1) : location.hash = 'clases'; $('#nx').onclick = next;
  const msg = t => $('#msg').textContent = t, good = t => { msg(t); $('#nx').textContent = i + 1 === L.s.length ? 'Terminar' : 'Seguir'; $('#nx').classList.remove('alt'); if ($('#gg')) $('#gg').classList.add('alt'); };
  const box = $('#sb');
  if (st.k === 'info') {
    const ks = parseKeys(st.keys || st.staff || 'c4'), S = new Set(st.keys || st.staff ? ks.map(n => n.m) : []);
    let lo = Math.min(60, ...S), hi = Math.max(72, ...S); lo -= lo % 12; hi += 11 - hi % 12; if (innerWidth > 700) while (hi - lo < 35) hi += 12;
    const paint = (g, w, h) => {
      if (h < 60) return; const ns = st.staff ? parseLine(st.staff.includes(':') ? st.staff : st.staff.replace(/ /g, ':1 ') + ':1', 'R').notes : S.size && L.n > 1 ? ks : null; if (!ns) return;
      const F = st.clef === 'F' || !st.clef && ns[0].m < 55, s = Math.min(15, h / 14), y0 = h / 2 - 2 * s; staffLines(g, 0, w, y0, s); g.fillStyle = COL.txt; clefAt(g, F ? 'F' : 'G', 12, y0, s);
      const x0 = 5 * s, step = Math.min(90, (w - x0 - 10) / ns.length); g.textAlign = 'center';
      ns.forEach((n, k) => { const x = x0 + step * (k + .5); chord(g, [n], F ? 'F' : 'G', x - s * .6, y0, s, () => COL.R); g.fillStyle = COL.txt; g.font = '600 15px Figtree,sans-serif'; if (step > 30) g.fillText(nm(n), x, Math.min(h - 8, y0 + 8.6 * s)); });
    };
    if (!st.staff && L.n === 1) paint.kh = 300; // al principio, solo el teclado
    liveBoard(box, lo, hi, m => Input.held.has(m) ? COL.ok : S.has(m) ? COL.R : null, paint);
  } else if (st.k === 'play' || st.k === 'rhythm') {
    const rh = st.k === 'rhythm', src = {bpm: 72, id: 'x', ...st};
    if (!src.r) { const b = parseLine(src.l, 'L'); src.r = b.bars.map(x => 'r:' + x.d).join(' | '); }
    if (src.pos && !st.r) src.pos = 'c4 ' + src.pos;
    const sc = src.r.includes('c') || st.r ? buildScore(src) : leftOnly(src);
    const g = window.stage = new Stage(box, sc, {mode: rh ? 'tempo' : 'wait', metro: rh, anyKey: rh, hands: st.r && st.l ? 'RL' : st.r ? 'R' : 'L', view: rh ? 'staff' : 'both',
      onState() { $('#gg').textContent = g.playing ? 'Parar' : g.done ? 'Otra vez' : 'Empezar'; },
      onEnd(r) { if (r.mode === 'listen') { g.set({mode: rh ? 'tempo' : 'wait'}); return msg('Ahora tú.'); } r.pct >= 60 ? good(r.errors || r.missed ? `Bien: ${r.pct} %. Puedes repetirlo o seguir.` : 'Perfecto.') : msg(`${r.pct} %. Prueba otra vez, sin prisa.`); }});
    cleanup.push(() => g.destroy()); const m0 = g.mode;
    $('#gg').onclick = () => { if (g.playing) { g.restart(); if (g.mode === 'listen') g.set({mode: m0}); } else { if (g.mode === 'listen') g.set({mode: m0}); msg(''); g.start(); } };
    $('#hr').onclick = () => { g.set({mode: 'listen'}); g.start(); msg('Escucha y mira.'); };
  } else if (st.k === 'find' || st.k === 'read') {
    const read = st.k === 'read', ns = parseKeys(st.notes); let n = 0, cur, last, busy = 0, errs = 0;
    const lo = read && st.clef === 'F' ? 48 : read ? 60 : innerWidth > 700 ? 48 : 60, hi = read ? lo + (Math.max(...ns.map(x => x.m)) > lo + 11 ? 23 : 12) : lo === 48 ? 84 : 83;
    let hint = null, bad = {};
    const cv = liveBoard(box, lo, hi, m => bad[m] > performance.now() ? COL.bad : Input.held.has(m) ? (busy ? COL.ok : '#b99aac') : hint && (read ? m === hint.m : m % 12 === hint.m % 12) ? COL.R : null, (g, w, h) => {
      if (read && h > 40) { const s = Math.min(18, h / 13), y0 = h / 2 - 2 * s, x = w / 2 - 6 * s; staffLines(g, x, 12 * s, y0, s); g.fillStyle = COL.txt; clefAt(g, st.clef, x + 4, y0, s); chord(g, [{...cur, d: 1}], st.clef, w / 2 + s, y0, s, () => busy ? COL.ok : COL.txt); }
    });
    const ask = document.createElement('div'); ask.className = 'ask'; if (!read) box.append(ask);
    const pick = () => { do cur = ns[Math.floor(Math.random() * ns.length)]; while (ns.length > 1 && cur === last); last = cur; busy = 0; hint = null; Input.expect = Input.mic ? (read ? [cur.m] : null) : null; ask.className = 'ask'; ask.innerHTML = `<b>${nm(cur)}</b>`; msg(`${n} de ${st.c}`); };
    const heard = new Set();
    cleanup.push(Input.on(e => {
      if (!e.on || busy) return;
      if (read ? e.m === cur.m : e.m % 12 === cur.m % 12 && !(ns.length === 1 && heard.has(e.m) && heard.size < 2)) {
        if (ns.length === 1) { heard.add(e.m); if (heard.size > 1) heard.clear(), heard.add(e.m); }
        busy = 1; n++; ask.classList.add('ok'); errs = 0; msg(`${n} de ${st.c}`);
        const t = setTimeout(() => { if (n >= st.c) { good('Conseguido.'); n = 0; pick(); $('#msg').textContent = 'Conseguido. Sigue cuando quieras.'; } else pick(); }, 450); cleanup.push(() => clearTimeout(t));
      } else { bad[e.m] = performance.now() + 400; if (++errs >= 2) hint = cur; msg(read ? `Eso es ${nameOf(e.m)}${e.m % 12 === cur.m % 12 ? ', pero en otra octava' : ''}.` : e.m % 12 === cur.m % 12 ? `Bien, ahora otro ${nm(cur)} distinto.` : `Eso es ${nameOf(e.m)}. Busca ${nm(cur)}.`); }
    }));
    cleanup.push(() => Input.expect = null); pick();
  } else if (st.k === 'dyn') {
    const ask = document.createElement('div'); ask.className = 'ask'; let want = 'Suave', n = 0, seen = [];
    liveBoard(box, 48, innerWidth > 700 ? 83 : 71, m => Input.held.has(m) ? COL.R : null, () => {}); box.append(ask);
    const show = () => ask.innerHTML = `<b>${want}</b>`; show(); msg(Input.piano ? '0 de 8' : 'Conecta tu piano para medir la fuerza.');
    cleanup.push(Input.on(e => { if (!e.on || e.src !== 'midi') return; seen.push(e.vel); const ok = want === 'Suave' ? e.vel < 60 : e.vel > 80;
      msg(ok ? `${++n} de 8` : want === 'Suave' ? 'Más suave: acompaña la tecla.' : 'Más fuerte: deja caer el peso del brazo.'); if (ok) { want = want === 'Suave' ? 'Fuerte' : 'Suave'; show(); } if (n === 8) good('Conseguido.');
      if (seen.length > 12 && new Set(seen).size === 1) good('Tu piano no envía la fuerza. Practícalo de oído.'); }));
  }
}
function leftOnly(src) { const b = parseLine(src.l, 'L'); const sc = buildScore({...src, r: src.l, l: undefined, fr: src.fl, pos: undefined}); sc.notes.forEach(n => n.h = 'L');
  if (src.pos) { const base = wi(parseLine(src.pos.split(' ').pop(), 'L').notes[0]); sc.notes.forEach(n => n.f = 5 - (wi(n) - base)); } sc.rests.forEach(r => r.h = 'L'); return sc; }
function finish(L) {
  store.data.done[L.id] = 1; store.today(); store.save(); const n = LESSONS[LESSONS.indexOf(L) + 1]; clear();
  app.innerHTML = `<section class="hero" style="flex:1;display:grid;align-content:center"><div class="in"><h1>Clase terminada</h1><p>${esc(L.t)}. ${n ? 'La siguiente es «' + esc(n.t) + '».' : 'Has completado el curso.'}</p><div class="row">${n ? `<a class="btn inv" href="#c-${n.id}">Siguiente clase</a>` : ''}<a class="btn dk" href="#clases">Ver todas</a><a class="btn dk" href="#canciones">Tocar canciones</a></div></div></section>`;
}

// ---------- Navegación ----------
function clear() { cleanup.splice(0).forEach(f => f()); Input.releaseAll(); Input.expect = null; document.body.classList.remove('full'); awake(false); app.textContent = ''; window.stage = null; }
function route() {
  clear(); if ($('#dlg').open) $('#dlg').close(); const h = location.hash.slice(1); scrollTo(0, 0);
  document.querySelectorAll('nav a').forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + h || h.startsWith('c-') && a.hash === '#clases' || h.startsWith('s-') && a.hash === '#canciones'));
  if (h.startsWith('s-')) practice(h.slice(2)); else if (h.startsWith('c-')) lesson(h.slice(2)); else if (h === 'clases') classes(); else if (h === 'canciones') songs(); else home();
}
addEventListener('hashchange', route);
addEventListener('pointerdown', () => Sound.init(), {once: true});
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (window.stage && stage.playing) stage.pause(); } else if (document.body.classList.contains('full')) awake(true); });
connUI(); route(); Input.auto();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
