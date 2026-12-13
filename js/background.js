/* =========================================================================
   background.js — the living backdrop: drifting hex/binary glyphs at three
   depths, soft nebula light tinted by the current era, and a hyperspace
   "time warp" that streaks everything outward between chapters.
   ========================================================================= */
(function () {
  'use strict';
  const GLYPHS = '0123456789abcdef01₿#{}<>/\\=+*'.split('');
  const BG = {
    canvas: null, ctx: null, w: 0, h: 0, dpr: 1, parts: [], warp: 0, warpTarget: 0,
    color: [247, 147, 26], target: [247, 147, 26], color2: [80, 120, 255], target2: [80, 120, 255],
    time: 0,

    init(canvas) {
      this.canvas = canvas; this.ctx = canvas.getContext('2d');
      this.resize(); window.addEventListener('resize', () => this.resize());
      for (let i = 0; i < 170; i++) this.parts.push(this.spawn(true));
    },
    resize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = window.innerWidth; this.h = window.innerHeight;
      this.canvas.width = this.w * this.dpr; this.canvas.height = this.h * this.dpr;
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.gs = Math.max(0.55, Math.min(1.2, Math.min(this.w, this.h) / 850));
    },
    spawn(anywhere) {
      const z = Math.random();
      return {
        x: (Math.random() - 0.5) * 2, y: anywhere ? (Math.random() - 0.5) * 2 : 1.15,
        z: 0.2 + z * 0.8, g: GLYPHS[(Math.random() * GLYPHS.length) | 0],
        sp: 0.02 + Math.random() * 0.03, rot: (Math.random() - 0.5) * 0.4, flick: Math.random() * 6,
      };
    },
    setColors(a, b) { this.target = hex(a); this.target2 = hex(b); },
    /** Trigger a warp pulse (0..1 strength). */
    pulse(s = 1) { this.warpTarget = s; clearTimeout(this._wt); this._wt = setTimeout(() => (this.warpTarget = 0), 900); },

    frame(dt) {
      this.time += dt;
      const { ctx, w, h } = this;
      for (let i = 0; i < 3; i++) {
        this.color[i] += (this.target[i] - this.color[i]) * Math.min(1, dt * 1.5);
        this.color2[i] += (this.target2[i] - this.color2[i]) * Math.min(1, dt * 1.5);
      }
      this.warp += (this.warpTarget - this.warp) * Math.min(1, dt * (this.warpTarget > this.warp ? 5 : 2.2));
      const [r, g, b] = this.color, [r2, g2, b2] = this.color2;

      // deep space base
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = `rgba(4,5,12,${0.55 + 0.4 * (1 - this.warp)})`;
      ctx.fillRect(0, 0, w, h);

      // nebulae
      const t = this.time;
      ctx.globalCompositeOperation = 'lighter';
      const neb = (cx, cy, rad, c, a) => {
        const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        gr.addColorStop(0, `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`);
        gr.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gr; ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
      };
      const m = Math.max(w, h);
      neb(w * (0.75 + 0.08 * Math.sin(t * 0.05)), h * (0.3 + 0.06 * Math.cos(t * 0.07)), m * 0.55, [r, g, b], 0.05);
      neb(w * (0.2 + 0.06 * Math.cos(t * 0.04)), h * (0.75 + 0.05 * Math.sin(t * 0.06)), m * 0.5, [r2, g2, b2], 0.045);

      // glyph field
      const cx = w / 2, cy = h / 2, warp = this.warp;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (const p of this.parts) {
        p.y -= p.sp * p.z * dt * (1 - warp * 0.9);
        // in warp the glyphs rush outward from the centre
        const sx = cx + p.x * w * 0.6 / (1 - warp * 0.55 * p.z), sy = cy + p.y * h * 0.6 / (1 - warp * 0.55 * p.z);
        if (warp > 0.02) {
          p.x *= 1 + dt * warp * 2.2 * p.z; p.y *= 1 + dt * warp * 2.2 * p.z;
          const dx = sx - cx, dy = sy - cy, len = warp * 120 * p.z;
          const d = Math.hypot(dx, dy) || 1;
          ctx.strokeStyle = `rgba(${r | 0},${g | 0},${b | 0},${0.5 * warp * p.z})`;
          ctx.lineWidth = 1.2 * p.z;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - dx / d * len, sy - dy / d * len); ctx.stroke();
        }
        if (p.y < -1.2 || Math.abs(p.x) > 1.8 || Math.abs(p.y) > 1.9) Object.assign(p, this.spawn(warp < 0.1), warp >= 0.1 ? { x: (Math.random() - 0.5) * 0.2, y: (Math.random() - 0.5) * 0.2 } : {});
        const fl = 0.55 + 0.45 * Math.sin(t * 1.3 + p.flick);
        const a = (0.05 + 0.2 * p.z * p.z) * fl;
        ctx.fillStyle = p.z > 0.75 ? `rgba(${r | 0},${g | 0},${b | 0},${a})` : `rgba(${(r2 + 120) / 2 | 0},${(g2 + 140) / 2 | 0},${(b2 + 180) / 2 | 0},${a * 0.8})`;
        ctx.font = `${((10 + 16 * p.z) * this.gs) | 0}px "JetBrains Mono", monospace`;
        ctx.fillText(p.g, sx, sy);
      }
      // central warp flare
      if (warp > 0.02) neb(cx, cy, m * 0.35 * warp, [r, g, b], 0.18 * warp);
      ctx.globalCompositeOperation = 'source-over';
    },
  };
  function hex(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  window.BG = BG;
})();
