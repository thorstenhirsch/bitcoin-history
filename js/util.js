/* =========================================================================
   util.js — tiny helpers shared by every scene:
   SVG builders, easing, timeline segments, colour mixing, and pure-JS
   SHA-256 / SHA-1 so the hashes on screen are real, computed live.
   ========================================================================= */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';

  /** Create an SVG element with attributes, optionally appended to parent. */
  // On <text>/<tspan>, fill and font settings go into inline style so the
  // stylesheet's typographic classes cannot override them.
  const STYLED = { fill: 'fill', 'font-size': 'fontSize', 'font-weight': 'fontWeight' };
  const isText = n => n.tagName === 'text' || n.tagName === 'tspan';
  function el(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    if (tag === 'text') n.setAttributeNS('http://www.w3.org/XML/1998/namespace', 'xml:space', 'preserve');
    if (attrs) for (const k in attrs) {
      if (k === 'text') n.textContent = attrs[k];
      else if (attrs[k] === undefined || attrs[k] === null) continue;
      else if (STYLED[k] && isText(n)) n.style[STYLED[k]] = k === 'font-size' ? attrs[k] + 'px' : attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(n);
    return n;
  }
  /** Set attributes on an existing node (cheap per-frame updates). */
  function set(n, attrs) {
    for (const k in attrs) {
      if (k === 'text') { if (n.textContent !== String(attrs[k])) n.textContent = attrs[k]; }
      else if (STYLED[k] && isText(n)) n.style[STYLED[k]] = k === 'font-size' ? attrs[k] + 'px' : attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    return n;
  }
  function html(tag, attrs, parent) {
    const n = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'html') n.innerHTML = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(n);
    return n;
  }

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = {
    linear: t => t,
    inOut: t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    out: t => 1 - Math.pow(1 - t, 3),
    in: t => t * t * t,
    outBack: t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
    outElastic: t => (t === 0 || t === 1) ? t : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI) / 3) + 1,
  };
  /** Progress (0..1) of a segment starting at `a` lasting `d` seconds. */
  function seg(t, a, d, e) { return (e || ease.inOut)(clamp((t - a) / d)); }
  /** 0→1→0 window: fades in at a, out at b. */
  function win(t, a, b, f = 0.4) { return Math.min(seg(t, a, f, ease.out), 1 - seg(t, b - f, f, ease.in)); }

  function hexToRgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function rgbToHex(r, g, b) { return '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join(''); }
  function mix(a, b, t) { const A = hexToRgb(a), B = hexToRgb(b); return rgbToHex(lerp(A[0], B[0], t), lerp(A[1], B[1], t), lerp(A[2], B[2], t)); }

  /** Deterministic PRNG so scenes look the same every time. */
  function rng(seed) {
    let s = seed >>> 0 || 1;
    return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  }

  // ---------------------------------------------------------------- hashing
  const enc = new TextEncoder();
  const K256 = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2]);
  const W = new Uint32Array(80);

  function pad(bytes) {
    const l = bytes.length, bl = ((l + 9 + 63) >> 6) << 6;
    const m = new Uint8Array(bl); m.set(bytes); m[l] = 0x80;
    const bits = l * 8, dv = new DataView(m.buffer);
    dv.setUint32(bl - 8, Math.floor(bits / 4294967296)); dv.setUint32(bl - 4, bits >>> 0);
    return dv;
  }
  function toHex(words) { let s = ''; for (let i = 0; i < words.length; i++) s += (words[i] >>> 0).toString(16).padStart(8, '0'); return s; }

  /** SHA-256 of a string or Uint8Array. Returns Uint32Array(8). */
  function sha256raw(input) {
    const dv = pad(typeof input === 'string' ? enc.encode(input) : input);
    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a, h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    for (let off = 0; off < dv.byteLength; off += 64) {
      for (let i = 0; i < 16; i++) W[i] = dv.getUint32(off + i * 4);
      for (let i = 16; i < 64; i++) {
        const a = W[i - 15], b = W[i - 2];
        const s0 = ((a >>> 7) | (a << 25)) ^ ((a >>> 18) | (a << 14)) ^ (a >>> 3);
        const s1 = ((b >>> 17) | (b << 15)) ^ ((b >>> 19) | (b << 13)) ^ (b >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) | 0;
      }
      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let i = 0; i < 64; i++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const t1 = (h + S1 + ((e & f) ^ (~e & g)) + K256[i] + W[i]) | 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const t2 = (S0 + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0;
      h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
    }
    return new Uint32Array([h0, h1, h2, h3, h4, h5, h6, h7]);
  }
  function wordsToBytes(w) { const b = new Uint8Array(w.length * 4); const dv = new DataView(b.buffer); for (let i = 0; i < w.length; i++) dv.setUint32(i * 4, w[i]); return b; }
  const sha256 = s => toHex(sha256raw(s));
  /** Bitcoin-style double SHA-256. */
  const sha256d = s => toHex(sha256raw(wordsToBytes(sha256raw(s))));

  /** SHA-1 (Hashcash used SHA-1). */
  function sha1(input) {
    const dv = pad(typeof input === 'string' ? enc.encode(input) : input);
    let h0 = 0x67452301, h1 = 0xefcdab89, h2 = 0x98badcfe, h3 = 0x10325476, h4 = 0xc3d2e1f0;
    for (let off = 0; off < dv.byteLength; off += 64) {
      for (let i = 0; i < 16; i++) W[i] = dv.getUint32(off + i * 4);
      for (let i = 16; i < 80; i++) { const x = W[i - 3] ^ W[i - 8] ^ W[i - 14] ^ W[i - 16]; W[i] = (x << 1) | (x >>> 31); }
      let a = h0, b = h1, c = h2, d = h3, e = h4;
      for (let i = 0; i < 80; i++) {
        let f, k;
        if (i < 20) { f = (b & c) | (~b & d); k = 0x5a827999; }
        else if (i < 40) { f = b ^ c ^ d; k = 0x6ed9eba1; }
        else if (i < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8f1bbcdc; }
        else { f = b ^ c ^ d; k = 0xca62c1d6; }
        const t = (((a << 5) | (a >>> 27)) + f + e + k + W[i]) | 0;
        e = d; d = c; c = (b << 30) | (b >>> 2); b = a; a = t;
      }
      h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0; h4 = (h4 + e) | 0;
    }
    return toHex([h0, h1, h2, h3, h4]);
  }
  /** Count leading zero bits of a hex string. */
  function zeroBits(hex) {
    let n = 0;
    for (const ch of hex) { const v = parseInt(ch, 16); if (v === 0) { n += 4; continue; } return n + Math.clz32(v) - 28; }
    return n;
  }

  /** Lay out multi-line text in an SVG <text> using <tspan>s. */
  function textLines(parent, lines, attrs, lh) {
    const t = el('text', attrs, parent);
    lines.forEach((ln, i) => el('tspan', { x: attrs.x, dy: i ? lh : 0, text: ln }, t));
    return t;
  }

  /** Simple glow filter + gradients reused by scenes. */
  function defs(svg, accent) {
    const d = el('defs', null, svg);
    const f = el('filter', { id: 'glow', x: '-50%', y: '-50%', width: '200%', height: '200%' }, d);
    el('feGaussianBlur', { stdDeviation: 6, result: 'b' }, f);
    const m = el('feMerge', null, f); el('feMergeNode', { in: 'b' }, m); el('feMergeNode', { in: 'SourceGraphic' }, m);
    const f2 = el('filter', { id: 'softglow', x: '-50%', y: '-50%', width: '200%', height: '200%' }, d);
    el('feGaussianBlur', { stdDeviation: 14, result: 'b' }, f2);
    const m2 = el('feMerge', null, f2); el('feMergeNode', { in: 'b' }, m2); el('feMergeNode', { in: 'SourceGraphic' }, m2);
    return d;
  }

  window.U = { NS, el, set, html, clamp, lerp, ease, seg, win, mix, rng, sha256, sha256d, sha256raw, sha1, zeroBits, textLines, defs };
})();
