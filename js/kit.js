/* =========================================================================
   kit.js — the illustration vocabulary: flat, glowing vector props
   (people, padlocks, keys, envelopes, documents, coins, blocks) that every
   chapter's artwork is assembled from.
   ========================================================================= */
(function () {
  'use strict';
  const { el, set, mix, ease, clamp } = U;
  const K = {};

  K.tr = (n, x, y, s = 1, r = 0) => n.setAttribute('transform', `translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${Math.max(0, s).toFixed(3)})`);
  K.op = (n, o) => n.setAttribute('opacity', clamp(o).toFixed(3));
  /** Pop-in: position + overshoot scale + fade driven by p in 0..1. */
  K.pop = (n, x, y, p, r = 0) => { K.tr(n, x, y, ease.outBack(clamp(p)), r); K.op(n, p * 3); };
  K.label = (p, x, y, text, cls = 'lbl', anchor = 'middle', extra) => el('text', Object.assign({ x, y, class: cls, 'text-anchor': anchor, text }, extra || {}), p);
  K.g = (p, attrs) => el('g', attrs || {}, p);

  /** Friendly flat character. Origin = centre of the head. */
  K.person = (p, col, name, opts = {}) => {
    const g = el('g', null, p);
    el('ellipse', { cx: 0, cy: 82, rx: 34, ry: 6, fill: '#000', opacity: 0.35 }, g);
    el('path', { d: 'M-31,80 C-31,36 -19,25 0,25 C19,25 31,36 31,80 Z', fill: col }, g);
    el('path', { d: 'M-31,80 C-31,36 -19,25 0,25 C8,25 14,27 19,31 C2,40 -6,58 -8,80 Z', fill: '#fff', opacity: 0.12 }, g);
    el('circle', { cx: 0, cy: 0, r: 20, fill: mix(col, '#ffffff', 0.3) }, g);
    el('circle', { cx: -6, cy: -6, r: 7, fill: '#fff', opacity: 0.25 }, g);
    if (opts.eye) { // Eve: big eye on the chest
      el('ellipse', { cx: 0, cy: 52, rx: 15, ry: 9, fill: '#fff' }, g);
      el('circle', { cx: 0, cy: 52, r: 5, fill: '#111' }, g);
    }
    if (name) K.label(g, 0, 112, name, 'lbl');
    return g;
  };

  K.padlock = (p, col) => {
    const g = el('g', null, p);
    const sh = el('path', { d: 'M-15,-6 V-24 A15,15 0 0 1 15,-24 V-6', fill: 'none', stroke: '#cfd6e6', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
    el('rect', { x: -26, y: -8, width: 52, height: 42, rx: 7, fill: col }, g);
    el('rect', { x: -26, y: -8, width: 52, height: 12, rx: 6, fill: '#fff', opacity: 0.18 }, g);
    el('circle', { cx: 0, cy: 10, r: 5, fill: '#1a1a2e' }, g);
    el('rect', { x: -2, y: 12, width: 4, height: 11, fill: '#1a1a2e' }, g);
    return { g, setOpen(o) { sh.setAttribute('transform', `translate(${o * 15},${-o * 12}) rotate(${-o * 22} -15 -6)`); } };
  };

  K.key = (p, col) => {
    const g = el('g', null, p);
    el('circle', { cx: -22, cy: 0, r: 14, fill: 'none', stroke: col, 'stroke-width': 7 }, g);
    el('path', { d: 'M-8,0 H30 M18,0 V10 M28,0 V8', stroke: col, 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none' }, g);
    return g;
  };

  K.envelope = (p, col, w = 96, h = 62) => {
    const g = el('g', null, p);
    el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 5, fill: col }, g);
    el('path', { d: `M${-w / 2},${h / 2} L0,2 L${w / 2},${h / 2}`, fill: 'none', stroke: '#000', 'stroke-opacity': 0.18, 'stroke-width': 2 }, g);
    const flap = el('path', { d: `M${-w / 2},${-h / 2} L0,6 L${w / 2},${-h / 2} Z`, fill: mix(col, '#000000', 0.15) }, g);
    return { g, flap, setFlap(o) { flap.setAttribute('transform', `translate(0,${-h / 2}) scale(1,${1 - 2 * o}) translate(0,${h / 2})`); } };
  };

  K.doc = (p, col, w = 96, h = 124, lines = 6) => {
    const g = el('g', null, p);
    el('path', { d: `M${-w / 2},${-h / 2} H${w / 2 - 22} L${w / 2},${-h / 2 + 22} V${h / 2} H${-w / 2} Z`, fill: col }, g);
    el('path', { d: `M${w / 2 - 22},${-h / 2} V${-h / 2 + 22} H${w / 2}`, fill: mix(col, '#000000', 0.2) }, g);
    for (let i = 0; i < lines; i++) el('rect', { x: -w / 2 + 12, y: -h / 2 + 32 + i * 13, width: (w - 24) * (i % 3 === 2 ? 0.6 : 1), height: 5, rx: 2, fill: '#000', opacity: 0.18 }, g);
    return g;
  };

  K.coin = (p, r, col, label, sub) => {
    const g = el('g', null, p);
    el('circle', { r, fill: mix(col, '#000000', 0.25) }, g);
    el('circle', { r: r * 0.92, fill: col }, g);
    el('circle', { r: r * 0.74, fill: 'none', stroke: mix(col, '#000000', 0.25), 'stroke-width': Math.max(1.5, r * 0.05) }, g);
    el('path', { d: `M${-r * 0.6},${-r * 0.45} A${r * 0.8},${r * 0.8} 0 0 1 ${r * 0.45},${-r * 0.62}`, stroke: '#fff', 'stroke-opacity': 0.5, 'stroke-width': r * 0.08, fill: 'none', 'stroke-linecap': 'round' }, g);
    if (label) el('text', { y: r * 0.18, 'text-anchor': 'middle', class: 'coinlbl', 'font-size': r * (sub ? 0.42 : 0.55), fill: mix(col, '#000000', 0.55), text: label }, g);
    if (sub) el('text', { y: r * 0.52, 'text-anchor': 'middle', class: 'coinlbl', 'font-size': r * 0.2, fill: mix(col, '#000000', 0.55), text: sub }, g);
    return g;
  };

  /** Isometric block (cube). Returns group; size = edge. */
  K.cube = (p, size, col) => {
    const g = el('g', null, p), s = size, h = s * 0.58;
    el('path', { d: `M0,0 L${-s},${-h / 2 * 1} L${-s},${s - h / 2} L0,${s} Z`, fill: mix(col, '#000000', 0.45) }, g);
    el('path', { d: `M0,0 L${s},${-h / 2} L${s},${s - h / 2} L0,${s} Z`, fill: mix(col, '#000000', 0.2) }, g);
    el('path', { d: `M0,0 L${-s},${-h / 2} L0,${-h} L${s},${-h / 2} Z`, fill: col }, g);
    el('path', { d: `M0,0 L${-s},${-h / 2} L0,${-h} L${s},${-h / 2} Z M0,0 V${s}`, fill: 'none', stroke: '#fff', 'stroke-opacity': 0.5, 'stroke-width': 2 }, g);
    return g;
  };

  /** A bank / temple building. */
  K.bank = (p, col, w = 200) => {
    const g = el('g', null, p), h = w * 0.8;
    el('path', { d: `M${-w / 2 - 14},${-h / 2 + 10} L0,${-h / 2 - 50} L${w / 2 + 14},${-h / 2 + 10} Z`, fill: col }, g);
    el('rect', { x: -w / 2 - 6, y: -h / 2 + 10, width: w + 12, height: 14, fill: mix(col, '#000000', 0.2) }, g);
    for (let i = 0; i < 5; i++) el('rect', { x: -w / 2 + 6 + i * (w - 12) / 4 - 9, y: -h / 2 + 30, width: 18, height: h - 50, fill: mix(col, '#ffffff', 0.15) }, g);
    el('rect', { x: -w / 2 - 14, y: h / 2 - 20, width: w + 28, height: 20, fill: mix(col, '#000000', 0.2) }, g);
    return g;
  };

  /** Arrow along a straight line, returns path. */
  K.arrow = (p, x1, y1, x2, y2, col, w = 3) => {
    const g = el('g', null, p);
    const a = Math.atan2(y2 - y1, x2 - x1), hl = 12;
    el('line', { x1, y1, x2: x2 - Math.cos(a) * 4, y2: y2 - Math.sin(a) * 4, stroke: col, 'stroke-width': w, 'stroke-linecap': 'round' }, g);
    el('path', { d: `M${x2},${y2} L${x2 - hl * Math.cos(a - 0.45)},${y2 - hl * Math.sin(a - 0.45)} L${x2 - hl * Math.cos(a + 0.45)},${y2 - hl * Math.sin(a + 0.45)} Z`, fill: col }, g);
    return g;
  };

  /** Path drawing helper: stroke reveal from 0..1 using pathLength=1. */
  K.drawable = (p, d, attrs) => el('path', Object.assign({ d, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1, fill: 'none' }, attrs), p);
  K.draw = (n, prog) => n.setAttribute('stroke-dashoffset', (1 - clamp(prog)).toFixed(4));

  /** Quadratic bezier point. */
  K.qb = (x0, y0, cx, cy, x1, y1, t) => [(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1];

  /** Typewriter: returns substring for t given chars-per-second. */
  K.type = (s, t, cps = 30) => s.slice(0, Math.max(0, Math.floor(t * cps)));

  window.K = K;
})();
