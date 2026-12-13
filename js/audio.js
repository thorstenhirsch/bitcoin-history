/* =========================================================================
   audio.js — a small generative score built on the Web Audio API.
   No audio files: warm detuned pads, a soft sub bass, glassy plucks through
   a delay, a synthetic reverb, plus a few sound effects (whoosh, chime,
   typewriter tick, low thump). Everything starts on a user gesture.
   ========================================================================= */
(function () {
  'use strict';
  const MOODS = {
    calm: [
      { bass: 45, pad: [57, 60, 64, 71] },  // Am9
      { bass: 41, pad: [53, 57, 60, 64] },  // Fmaj7
      { bass: 48, pad: [55, 60, 62, 64] },  // Cadd9
      { bass: 43, pad: [55, 59, 62, 64] },  // G6
    ],
    tension: [
      { bass: 38, pad: [53, 57, 62, 65] },  // Dm
      { bass: 34, pad: [53, 58, 62, 65] },  // Bb
      { bass: 43, pad: [55, 58, 62, 65] },  // Gm
      { bass: 45, pad: [57, 61, 64, 69] },  // A
    ],
    hope: [
      { bass: 41, pad: [57, 60, 65, 69] },  // F
      { bass: 48, pad: [55, 60, 64, 67] },  // C
      { bass: 43, pad: [55, 59, 62, 67] },  // G
      { bass: 45, pad: [57, 60, 64, 71] },  // Am9
    ],
  };
  const midi = m => 440 * Math.pow(2, (m - 69) / 12);

  const A = {
    ctx: null, master: null, musicBus: null, sfxBus: null, reverb: null, delay: null,
    muted: false, started: false, mood: 'calm', chordIdx: 0, timer: null, pluckTimer: null,
    activePad: [], pluckRate: 1,

    start() {
      if (this.started) { this.resume(); return; }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = this.ctx = new AC();
      this.started = true;

      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18; comp.ratio.value = 3;
      comp.connect(ctx.destination);
      this.master = ctx.createGain(); this.master.gain.value = 0; this.master.connect(comp);
      this.master.gain.linearRampToValueAtTime(this.muted ? 0 : 0.8, ctx.currentTime + 3);

      this.musicBus = ctx.createGain(); this.musicBus.gain.value = 0.55; this.musicBus.connect(this.master);
      this.sfxBus = ctx.createGain(); this.sfxBus.gain.value = 0.6; this.sfxBus.connect(this.master);

      // Synthetic reverb: decaying stereo noise impulse.
      this.reverb = ctx.createConvolver();
      const len = ctx.sampleRate * 5, ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = ir.getChannelData(c);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
      }
      this.reverb.buffer = ir;
      const wet = ctx.createGain(); wet.gain.value = 0.9;
      this.reverb.connect(wet); wet.connect(this.master);

      // Feedback delay for the plucks.
      this.delay = ctx.createDelay(2); this.delay.delayTime.value = 0.45;
      const fb = ctx.createGain(); fb.gain.value = 0.38;
      const dlp = ctx.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 2400;
      this.delay.connect(dlp); dlp.connect(fb); fb.connect(this.delay);
      dlp.connect(this.musicBus); dlp.connect(this.reverb);

      this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const nd = this.noise.getChannelData(0);
      for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

      this.nextChord();
      this.schedulePluck();
    },

    resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); },

    setMuted(m) {
      this.muted = m;
      if (!this.ctx) return;
      const g = this.master.gain, t = this.ctx.currentTime;
      g.cancelScheduledValues(t); g.setValueAtTime(g.value, t);
      g.linearRampToValueAtTime(m ? 0 : 0.8, t + 0.6);
    },

    setMood(m) {
      if (!MOODS[m] || m === this.mood) return;
      this.mood = m; this.chordIdx = 0;
      this.pluckRate = m === 'hope' ? 1.6 : m === 'tension' ? 0.7 : 1;
      if (this.ctx) { clearTimeout(this.timer); this.nextChord(); }
    },

    nextChord() {
      const ctx = this.ctx, now = ctx.currentTime;
      const chord = MOODS[this.mood][this.chordIdx % 4];
      this.chordIdx++;
      this.current = chord;
      // release old voices
      this.activePad.forEach(v => {
        v.g.gain.cancelScheduledValues(now); v.g.gain.setValueAtTime(v.g.gain.value, now);
        v.g.gain.linearRampToValueAtTime(0, now + 4);
        v.oscs.forEach(o => o.stop(now + 4.2));
      });
      this.activePad = [];
      const voices = chord.pad.map(n => ({ n, type: 'sawtooth', lvl: 0.022 }))
        .concat([{ n: chord.bass, type: 'sine', lvl: 0.12 }, { n: chord.bass + 12, type: 'triangle', lvl: 0.03 }]);
      voices.forEach(v => {
        const g = ctx.createGain(); g.gain.value = 0;
        const f = ctx.createBiquadFilter(); f.type = 'lowpass';
        f.frequency.value = v.type === 'sawtooth' ? 700 : 400; f.Q.value = 0.6;
        // slow filter breathing
        const lfo = ctx.createOscillator(), lfoG = ctx.createGain();
        lfo.frequency.value = 0.07 + Math.random() * 0.05; lfoG.gain.value = v.type === 'sawtooth' ? 380 : 0;
        lfo.connect(lfoG); lfoG.connect(f.frequency);
        const oscs = [lfo];
        const dets = v.type === 'sawtooth' ? [-9, 7] : [0];
        dets.forEach(d => {
          const o = ctx.createOscillator(); o.type = v.type; o.frequency.value = midi(v.n); o.detune.value = d;
          o.connect(f); o.start(now); oscs.push(o);
        });
        lfo.start(now);
        f.connect(g); g.connect(this.musicBus); g.connect(this.reverb);
        g.gain.linearRampToValueAtTime(v.lvl, now + 3.5);
        this.activePad.push({ g, oscs });
      });
      this.timer = setTimeout(() => this.nextChord(), 9000);
    },

    schedulePluck() {
      const wait = (700 + Math.random() * 1400) / this.pluckRate;
      this.pluckTimer = setTimeout(() => {
        if (this.current && this.ctx.state === 'running' && Math.random() < 0.8) {
          const pool = this.current.pad.concat(this.current.pad.map(n => n + 12));
          const n = pool[Math.floor(Math.random() * pool.length)] + 12;
          this.pluck(midi(n), 0.05 + Math.random() * 0.03);
        }
        this.schedulePluck();
      }, wait);
    },

    pluck(freq, lvl, when) {
      const ctx = this.ctx; if (!ctx) return;
      const t = when || ctx.currentTime;
      const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.value = freq;
      o2.type = 'sine'; o2.frequency.value = freq * 2.01;
      const g2 = ctx.createGain(); g2.gain.value = 0.3;
      o.connect(g); o2.connect(g2); g2.connect(g);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(lvl, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
      g.connect(this.musicBus); g.connect(this.delay); g.connect(this.reverb);
      o.start(t); o2.start(t); o.stop(t + 2.3); o2.stop(t + 2.3);
    },

    // ------------------------------------------------------------- effects
    whoosh(dur = 1.6) {
      const ctx = this.ctx; if (!ctx || ctx.state !== 'running') return;
      const t = ctx.currentTime;
      const src = ctx.createBufferSource(); src.buffer = this.noise; src.loop = true;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.2;
      bp.frequency.setValueAtTime(200, t); bp.frequency.exponentialRampToValueAtTime(2600, t + dur * 0.55);
      bp.frequency.exponentialRampToValueAtTime(300, t + dur);
      const g = ctx.createGain(); g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.32, t + dur * 0.5); g.gain.linearRampToValueAtTime(0, t + dur);
      src.connect(bp); bp.connect(g); g.connect(this.sfxBus); g.connect(this.reverb);
      src.start(t); src.stop(t + dur + 0.1);
      // a gentle rising tone under the whoosh
      const o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'sine';
      o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(440, t + dur);
      og.gain.setValueAtTime(0, t); og.gain.linearRampToValueAtTime(0.05, t + dur * 0.6); og.gain.linearRampToValueAtTime(0, t + dur);
      o.connect(og); og.connect(this.reverb); o.start(t); o.stop(t + dur + 0.1);
    },

    chime(base = 76) {
      const ctx = this.ctx; if (!ctx || ctx.state !== 'running') return;
      const t = ctx.currentTime;
      [0, 4, 7, 12].forEach((iv, i) => this.pluck(midi(base + iv), 0.07, t + i * 0.07));
    },

    blip() {
      if (!this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      if (this._lastBlip && now - this._lastBlip < 0.12) return;
      this._lastBlip = now;
      const pool = (this.current ? this.current.pad : [69, 72, 76]).map(n => n + 24);
      this.pluck(midi(pool[Math.floor(Math.random() * pool.length)]), 0.035);
    },

    thump() {
      const ctx = this.ctx; if (!ctx || ctx.state !== 'running') return;
      const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.4);
      g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
      o.connect(g); g.connect(this.sfxBus); o.start(t); o.stop(t + 0.7);
    },

    tick() {
      const ctx = this.ctx; if (!ctx || ctx.state !== 'running') return;
      const t = ctx.currentTime, src = ctx.createBufferSource(); src.buffer = this.noise;
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2500 + Math.random() * 1500;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
      src.connect(hp); hp.connect(g); g.connect(this.sfxBus);
      src.start(t, Math.random()); src.stop(t + 0.05);
    },
  };
  window.Audio8 = A;
})();
