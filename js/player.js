/* =========================================================================
   player.js — the projector. Runs the film: chapter transitions through
   time, narration timing, autoplay, pause-and-read mode, the timeline,
   keyboard / touch control, and the hand-off to the endless finale.
   ========================================================================= */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const SC = window.SCENES;
  const stage = $('stage'), svgEl = $('art'), body = document.body;
  const DESIGN_W = 1600, DESIGN_H = 900;

  const P = {
    i: -1, playing: false, started: false, sceneT: 0, progress: 0, duration: 15,
    update: null, lineTimes: [], detailsOpen: false, transitioning: false, muted: false,
  };

  // --------------------------------------------------------------- layout
  function fit() {
    const wide = window.innerWidth > 1000;
    const dw = P.detailsOpen && wide ? Math.min(480, window.innerWidth * 0.4) : 0;
    const w = window.innerWidth - dw, h = window.innerHeight;
    // tall screens (phones held upright) get a stacked portrait composition
    const portrait = h > w * 1.15;
    body.classList.toggle('portrait', portrait);
    const DW = portrait ? DESIGN_H : DESIGN_W, DH = portrait ? DESIGN_W : DESIGN_H;
    const s = Math.min(w / DW, h / DH);
    stage.style.transform = `translate(${(w - DW * s) / 2}px, ${(h - DH * s) / 2}px) scale(${s})`;
  }
  window.addEventListener('resize', fit);

  // -------------------------------------------------------------- odometer
  const odo = $('odo');
  const cols = [];
  for (let c = 0; c < 4; c++) {
    const col = document.createElement('span'); col.className = 'odo-col';
    const strip = document.createElement('span'); strip.className = 'odo-strip';
    for (let d = 0; d <= 9; d++) { const s = document.createElement('span'); s.textContent = d; strip.appendChild(s); }
    col.appendChild(strip); odo.appendChild(col); cols.push({ col, strip });
  }
  const era = document.createElement('span'); era.className = 'odo-era'; odo.appendChild(era);
  function setYear(y, suffix) {
    const s = String(y).padStart(4, '0');
    let lead = true;
    cols.forEach((c, k) => {
      const d = +s[k]; if (d !== 0) lead = false;
      c.strip.style.transform = `translateY(${-d * 10}%)`;
      c.col.classList.toggle('hide', lead && k < 3);
    });
    era.textContent = suffix ? ' ' + suffix : '';
  }

  // ------------------------------------------------------------ timeline
  const tl = $('timeline');
  const marks = SC.map((s, k) => {
    const b = document.createElement('button');
    b.className = 'tl-seg' + (s.finale ? ' fin' : ''); b.setAttribute('role', 'listitem');
    b.innerHTML = `<span class="tl-fill"></span><span class="tl-tip"><b>${s.finale ? (s.flash || '∞') : (s.era ? s.year + ' ' + s.era : s.year)}</b> ${s.title}</span>`;
    b.setAttribute('aria-label', `${s.year} ${s.title}`);
    b.addEventListener('click', () => go(k));
    tl.appendChild(b);
    return b;
  });

  // --------------------------------------------------------------- audio
  const sfxGate = {};
  const api = {
    sfx(name) {
      if (!window.Audio8 || !Audio8.ctx || P.transitioning) return;
      const now = performance.now();
      const gap = name === 'tick' ? 45 : 80;
      if (sfxGate[name] && now - sfxGate[name] < gap) return;
      sfxGate[name] = now;
      if (Audio8[name]) Audio8[name]();
    },
  };
  Finale.sfx = n => api.sfx(n);

  // -------------------------------------------------------------- scenes
  function computeLines(scene) {
    let t = 1.2; const times = [];
    scene.lines.forEach(l => {
      times.push(t);
      t += Math.max(4, l.split(/\s+/).length * 0.26 + 1.6);
    });
    P.lineTimes = times;
    return Math.max(t + 1.5, 14);
  }

  function build(k) {
    const s = SC[k];
    P.i = k; P.sceneT = 0; P.progress = 0;
    document.documentElement.style.setProperty('--accent', s.accent);
    document.documentElement.style.setProperty('--accent2', s.accent2);
    $('title').textContent = s.title;
    $('who').textContent = s.who;
    $('date').textContent = s.date;
    const cap = $('caption'); cap.innerHTML = '';
    s.lines.forEach(l => { const p = document.createElement('p'); p.textContent = l; cap.appendChild(p); });
    P.duration = s.finale ? Infinity : computeLines(s);
    body.classList.toggle('in-finale', !!s.finale);
    $('finale').hidden = !s.finale;
    svgEl.innerHTML = '';
    if (s.finale) {
      P.update = null;
      if (!Finale.root) Finale.mount($('finale'));
      Finale.onDate = ts => { $('date').textContent = new Date(ts * 1000).toUTCString().replace(' GMT', ' UTC').slice(5, 22) + ' UTC'; setYear(new Date(ts * 1000).getUTCFullYear()); };
      Finale.start();
      const last = Finale.blocks[Finale.blocks.length - 1];
      if (last) Finale.onDate(last.time);
    } else {
      U.defs(svgEl, s.accent);
      const state = Object.create(s);
      P.update = s.art.call(state, svgEl, api);
      P.update(0);
    }
    svgEl.setAttribute('aria-label', s.title);
    marks.forEach((m, j) => { m.classList.toggle('done', j < k); m.classList.toggle('cur', j === k); m.querySelector('.tl-fill').style.width = j < k ? '100%' : '0%'; });
    fillDetails(s);
    if (window.Audio8) Audio8.setMood(s.mood || 'calm');
    try { history.replaceState(null, '', '#' + s.id); } catch (e) { /* file:// in some browsers */ }
    $('btnPrev').disabled = k === 0;
    $('btnNext').disabled = k === SC.length - 1;
  }

  function go(k, opts = {}) {
    k = Math.max(0, Math.min(SC.length - 1, k));
    if (k === P.i && !opts.force) return;
    const s = SC[k], first = P.i < 0;
    P.transitioning = true;
    stage.classList.remove('entering');
    if (!first) stage.classList.add('leaving');
    stage.classList.toggle('back', k < P.i);
    BG.setColors(s.accent, s.accent2);
    BG.pulse(first ? 0.6 : 1);
    if (window.Audio8 && !first) Audio8.whoosh(1.5);
    setYear(s.year, s.era);
    flashChapter(s);
    clearTimeout(P._t1);
    P._t1 = setTimeout(() => {
      build(k);
      stage.classList.remove('leaving');
      void stage.offsetWidth;
      stage.classList.add('entering');
      P.transitioning = false;
    }, first ? 200 : 650);
  }

  function flashChapter(s) {
    const f = $('chapterflash');
    f.textContent = s.finale ? (s.flash || '∞') : (s.era ? s.year + ' ' + s.era : s.year);
    f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
  }

  // ------------------------------------------------------------ details
  function fillDetails(s) {
    $('dYear').textContent = s.yearLabel || (s.finale ? 'Since 2009' : (s.era ? s.year + ' ' + s.era : s.year));
    $('dDate').textContent = s.date;
    $('dTitle').textContent = s.title;
    $('dWho').textContent = s.who;
    $('dBody').innerHTML = s.details || '';
    $('dLinks').innerHTML = (s.links || []).length ? '<h3>Further reading</h3>' + s.links.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t} ↗</a>`).join('') : '';
    $('details').querySelector('.d-scroll').scrollTop = 0;
    $('dPrev').disabled = P.i <= 0;
    $('dNext').disabled = P.i >= SC.length - 1;
  }
  function openDetails(open) {
    P.detailsOpen = open;
    body.classList.toggle('details-open', open);
    $('details').setAttribute('aria-hidden', String(!open));
    fit();
  }

  // ------------------------------------------------------------ playback
  function setPlaying(p, { keepDetails } = {}) {
    P.playing = p;
    body.classList.toggle('paused', !p);
    if (p) { openDetails(false); if (window.Audio8) Audio8.resume(); }
    else if (!keepDetails) openDetails(true);
    if (p) wake();
  }
  const togglePlay = () => setPlaying(!P.playing);
  const next = () => go(P.i + 1);
  const prev = () => go(P.i - 1);

  // narration lines revealed by time (or all at once in reading mode)
  function updateCaption() {
    const ps = $('caption').children;
    let cur = -1;
    for (let j = 0; j < ps.length; j++) {
      const shown = !P.playing || P.sceneT >= P.lineTimes[j];
      ps[j].classList.toggle('on', shown);
      if (shown) cur = j;
    }
    for (let j = 0; j < ps.length; j++) ps[j].classList.toggle('cur', j === cur && P.playing);
  }

  // --------------------------------------------------------------- loop
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    BG.frame(dt);
    if (P.i >= 0 && !P.transitioning) {
      P.sceneT += dt;
      if (P.update) P.update(P.sceneT);
      if (SC[P.i].finale) Finale.update(dt);
      else {
        if (P.playing) P.progress += dt;
        updateCaption();
        const m = marks[P.i].querySelector('.tl-fill');
        m.style.width = Math.min(100, (P.progress / P.duration) * 100).toFixed(2) + '%';
        if (P.playing && P.progress >= P.duration) next();
      }
    }
    requestAnimationFrame(frame);
  }

  // ------------------------------------------------------- idle controls
  let idleT;
  function wake() {
    body.classList.add('awake');
    clearTimeout(idleT);
    idleT = setTimeout(() => { if (P.playing) body.classList.remove('awake'); }, 3200);
  }
  ['mousemove', 'touchstart', 'keydown'].forEach(e => window.addEventListener(e, wake, { passive: true }));

  function toast(msg) {
    const t = $('toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), 1600);
  }

  function setMuted(m) {
    P.muted = m; body.classList.toggle('muted', m);
    if (window.Audio8) Audio8.setMuted(m);
    toast(m ? 'Sound off' : 'Sound on');
  }

  function fullscreen() {
    const d = document, el = d.documentElement;
    try {
      const r = (d.fullscreenElement || d.webkitFullscreenElement)
        ? (d.exitFullscreen || d.webkitExitFullscreen).call(d)
        : (el.requestFullscreen || el.webkitRequestFullscreen || (() => {})).call(el);
      if (r && r.catch) r.catch(() => toast('Fullscreen is not available here'));
    } catch (e) { toast('Fullscreen is not available here'); }
  }

  // ---------------------------------------------------------------- start
  function begin(explore) {
    if (P.started) return;
    P.started = true;
    body.classList.add('started');
    try { Audio8.start(); } catch (e) { /* audio unavailable */ }
    const hash = location.hash.slice(1);
    let k = SC.findIndex(s => s.id === hash); if (k < 0) k = 0;
    go(k);
    setTimeout(() => setPlaying(!explore), 250);
  }

  $('btnStart').addEventListener('click', () => begin(false));
  $('btnExplore').addEventListener('click', () => begin(true));
  $('btnPlay').addEventListener('click', togglePlay);
  $('btnPrev').addEventListener('click', prev);
  $('btnNext').addEventListener('click', next);
  $('btnInfo').addEventListener('click', () => { if (P.detailsOpen) openDetails(false); else setPlaying(false); });
  $('btnClose').addEventListener('click', () => setPlaying(true));
  $('dPlay').addEventListener('click', () => setPlaying(true));
  $('dPrev').addEventListener('click', prev);
  $('dNext').addEventListener('click', next);
  $('btnMute').addEventListener('click', () => setMuted(!P.muted));
  $('btnFull').addEventListener('click', fullscreen);

  window.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (!P.started) { if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a,button')) { e.preventDefault(); begin(false); } return; }
    switch (e.key) {
      case ' ': case 'k': case 'K': e.preventDefault(); togglePlay(); break;
      case 'ArrowRight': case 'PageDown': e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'PageUp': e.preventDefault(); prev(); break;
      case 'Home': go(0); break;
      case 'End': go(SC.length - 1); break;
      case 'i': case 'I': $('btnInfo').click(); break;
      case 'm': case 'M': setMuted(!P.muted); break;
      case 'f': case 'F': fullscreen(); break;
      case 'Escape': if (P.detailsOpen) openDetails(false); break;
    }
  });

  // touch swipe on the stage
  let sx = null, sy = null;
  $('viewport').addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  $('viewport').addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? next : prev)();
    sx = null;
  });
  // links and buttons inside the stage (e.g. the next-chapter card) must not toggle playback
  $('viewport').addEventListener('click', e => { if (P.started && !e.target.closest('a,button')) togglePlay(); });

  document.addEventListener('visibilitychange', () => { if (!document.hidden && window.Audio8) Audio8.resume(); });

  // boot
  BG.init($('bg'));
  BG.setColors(SC[0].accent, SC[0].accent2);
  fit();
  setYear(SC[0].year, SC[0].era);
  requestAnimationFrame(frame);
  window.Player = P;
  window.__go = go;
})();
