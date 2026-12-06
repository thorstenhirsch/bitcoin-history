/* =========================================================================
   scenes-c.js — Chapters: 1997 → January 2009, plus the endless finale.
   ========================================================================= */
(function () {
  'use strict';
  const { el, set, seg, win, ease, clamp, lerp, mix, rng } = U;
  const S = window.SCENES;

  // ----------------------------------------------------------------------
  S.push({
    id: 'hashcash', year: 1997, date: '28 March 1997',
    title: 'Hashcash', who: 'Adam Back',
    accent: '#4fa8ff', accent2: '#5dff9d', mood: 'calm',
    lines: [
      'British cryptographer Adam Back posts a practical anti-spam stamp to the cypherpunks list: Hashcash.',
      'Keep changing a counter and hashing, until the hash starts with 20 zero bits. About a million tries, pure luck, no shortcuts.',
      'Anyone can verify the stamp with a single hash. Twelve years later, this exact mechanism will secure Bitcoin.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const PRE = '1:20:970328:alice@example.org::Fq3Rb81xU2kq:', SOL = 0x1ba0de;
      const st = el('g', null, svg);
      // perforated postage stamp
      const w = 760, h = 200;
      let d = `M${-w / 2},${-h / 2}`;
      for (let x = -w / 2; x < w / 2; x += 20) d += ` h10 a5,5 0 0 0 10,0`;
      for (let y = -h / 2; y < h / 2; y += 20) d += ` v10 a5,5 0 0 0 0,10`;
      for (let x = w / 2; x > -w / 2; x -= 20) d += ` h-10 a5,5 0 0 0 -10,0`;
      for (let y = h / 2; y > -h / 2; y -= 20) d += ` v-10 a5,5 0 0 0 0,-10`;
      const shape = el('path', { d: d + 'Z', fill: '#f2efe6' }, st);
      el('rect', { x: -w / 2 + 18, y: -h / 2 + 18, width: w - 36, height: h - 36, fill: 'none', stroke: A, 'stroke-width': 2 }, st);
      el('text', { x: -w / 2 + 34, y: -h / 2 + 50, class: 'lbl', fill: '#123', 'font-weight': 700, text: 'HASHCASH  ·  v1  ·  20 bits' }, st);
      const stampT = el('text', { x: -w / 2 + 34, y: 18, class: 'mono', 'font-size': 23, fill: '#123' }, st);
      const pre = el('tspan', { text: PRE }, stampT), ctr = el('tspan', { fill: '#c0392b', 'font-weight': 700 }, stampT);
      el('text', { x: -w / 2 + 34, y: 66, class: 'lbl small', fill: '#456', text: 'version : bits : date : resource :: random : counter' }, st);
      K.tr(st, 450, 150);
      const arrow = K.label(svg, 450, 300, '↓  SHA-1  ↓', 'lbl wide accent');
      const hashT = el('text', { x: 450, y: 380, 'text-anchor': 'middle', class: 'mono', 'font-size': 32 }, svg);
      const hz = el('tspan', { fill: A2, 'font-weight': 700 }, hashT), hr = el('tspan', { fill: '#cfd6ea' }, hashT);
      const bitsT = el('text', { x: 450, y: 440, 'text-anchor': 'middle', class: 'lbl' }, svg);
      const triesT = el('text', { x: 450, y: 480, 'text-anchor': 'middle', class: 'mono', 'font-size': 20, fill: '#8fa0c8' }, svg);
      const bar = el('rect', { x: 150, y: 505, height: 10, rx: 5, fill: A }, svg);
      el('rect', { x: 150, y: 505, width: 600, height: 10, rx: 5, fill: '#fff', opacity: 0.08 }, svg);
      const ok = el('text', { x: 450, y: 590, 'text-anchor': 'middle', class: 'lbl big', fill: A2, text: '✓ VALID STAMP' }, svg);
      const okL = K.label(svg, 450, 630, 'costly to make · verified with one single hash', 'lbl dim');

      return t => {
        K.pop(st, 450, 150, seg(t, 0.2, 0.6));
        K.op(arrow, seg(t, 1, 0.5));
        const p = seg(t, 1.2, 8.4, x => x < 0.85 ? Math.pow(x / 0.85, 2.2) * 0.985 : 0.985 + (x - 0.85) / 0.15 * 0.015);
        const done = t >= 9.6;
        const c = done ? SOL : Math.floor(p * SOL) + (t > 1.2 ? (Math.floor(t * 997) % 13) : 0);
        const hex = c.toString(16);
        set(ctr, { text: t < 1.2 ? '0' : hex });
        const h = U.sha1(PRE + (t < 1.2 ? '0' : hex));
        const zb = U.zeroBits(h), zh = Math.floor(zb / 4);
        set(hz, { text: h.slice(0, zh) }); set(hr, { text: h.slice(zh) });
        K.op(hashT, seg(t, 1.2, 0.4));
        set(bitsT, { text: `leading zero bits: ${zb} / 20`, fill: zb >= 20 ? A2 : '#cfd6ea' }); K.op(bitsT, seg(t, 1.2, 0.4));
        set(triesT, { text: `attempts: ${(c + 1).toLocaleString('en-US')}` }); K.op(triesT, seg(t, 1.2, 0.4));
        set(bar, { width: 600 * (done ? 1 : p) }); K.op(bar, seg(t, 1.2, 0.4));
        K.pop(ok, 0, 0, seg(t, 9.7, 0.5)); ok.setAttribute('transform', `translate(450,590) scale(${ease.outBack(seg(t, 9.7, 0.5))}) translate(-450,-590)`);
        K.op(okL, seg(t, 10.3, 0.5));
        shape.setAttribute('fill', done ? '#eafff1' : '#f2efe6');
        if (done && !this._d) { this._d = 1; api.sfx('chime'); }
        if (!done && t > 1.2 && Math.floor(t * 8) !== this._k) { this._k = Math.floor(t * 8); api.sfx('tick'); }
      };
    },
    details: `
      <p>On 28 March 1997 <b>Adam Back</b> announced <b>Hashcash</b> on the cypherpunks list as a practical, decentralised postage system against spam and denial-of-service attacks. Unlike Dwork and Naor’s scheme it needed no trusted authority.</p>
      <p>A stamp is a short text line containing the recipient’s address, the date, a random value and a counter. The sender increments the counter until the <b>SHA-1</b> hash of the line begins with a required number of zero bits. For 20 bits that takes on average about a million attempts. The receiver verifies it with <b>one</b> hash. The stamp on screen was really mined: the hash shown is computed live in your browser, and the final counter genuinely produces 20 leading zero bits. <small>(The layout shown is the later v1 stamp format.)</small></p>
      <p>Back is also known for printing RSA as three lines of Perl on a T-shirt to protest US export controls, which made the shirt legally a “munition”.</p>
      <div class="why"><b>Why it matters for Bitcoin:</b> Bitcoin mining <i>is</i> Hashcash, with SHA-256 applied twice instead of SHA-1 and a difficulty that adjusts automatically. The whitepaper cites Back’s 2002 Hashcash paper, and in August 2008 Adam Back was one of the first people Satoshi contacted. Back pointed Satoshi to Wei Dai’s b-money.</div>`,
    links: [['Hashcash', 'https://en.wikipedia.org/wiki/Hashcash'], ['Hashcash paper (2002, PDF)', 'http://www.hashcash.org/papers/hashcash.pdf']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'bmoney', year: 1998, date: '1998',
    title: 'b-money & bit gold', who: 'Wei Dai · Nick Szabo',
    accent: '#ffcf4a', accent2: '#4fe0c0', mood: 'calm',
    lines: [
      'Wei Dai, a young cypherpunk, posts b-money: an anonymous currency created by solving computational problems, where every participant keeps a copy of the ledger.',
      'Nick Szabo designs bit gold: chains of proof-of-work, each puzzle built from the previous solution — digital gold that is costly to create.',
      'Both are close. Neither solves the hardest problem: how do strangers agree on one single history?',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      el('line', { x1: 450, y1: 40, x2: 450, y2: 640, stroke: '#fff', 'stroke-opacity': 0.12, 'stroke-width': 2 }, svg);
      K.label(svg, 225, 50, 'b-money · Wei Dai', 'lbl accent2 wide');
      K.label(svg, 675, 50, 'bit gold · Nick Szabo', 'lbl accent wide');
      // --- b-money: ledgers on a ring
      const C = [225, 340], R = 165, N = 6, nodes = [];
      for (let i = 0; i < N; i++) {
        const a = -Math.PI / 2 + i / N * Math.PI * 2, x = C[0] + Math.cos(a) * R, y = C[1] + Math.sin(a) * R;
        nodes.push({ x, y });
      }
      nodes.forEach((n, i) => nodes.forEach((m, j) => { if (j > i) el('line', { x1: n.x, y1: n.y, x2: m.x, y2: m.y, stroke: A2, 'stroke-opacity': 0.12 }, svg); }));
      const rows = ['A 12', 'B  5', 'C  8'];
      nodes.forEach(n => {
        n.g = el('g', null, svg);
        el('rect', { x: -44, y: -38, width: 88, height: 76, rx: 8, fill: '#0b1d22', stroke: A2, 'stroke-width': 2 }, n.g);
        n.rows = rows.map((r, k) => el('text', { x: -32, y: -12 + k * 22, class: 'mono', 'font-size': 15, fill: '#cfe', text: r }, n.g));
      });
      const tx = el('text', { x: C[0], y: C[1] + 6, 'text-anchor': 'middle', class: 'mono', 'font-size': 18, fill: A2 }, svg);
      const ripple = el('circle', { cx: C[0], cy: C[1], fill: 'none', stroke: A2, 'stroke-width': 3 }, svg);
      K.label(svg, 225, 600, 'everyone keeps the full ledger', 'lbl small');
      K.label(svg, 225, 625, 'money is created by computational work', 'lbl small dim');
      // --- bit gold: chain of PoW solutions
      const bars = [], P = [[560, 140], [700, 220], [580, 310], [720, 400], [600, 490]];
      let prev = 'genesis';
      P.forEach(([x, y], i) => {
        const g = el('g', null, svg);
        el('path', { d: 'M-62,22 L-44,-22 H44 L62,22 Z', fill: '#d9a521' }, g);
        el('path', { d: 'M-44,-22 H44 L36,-12 H-36 Z', fill: '#ffe08a' }, g);
        const sol = U.sha256('bitgold' + prev).slice(0, 8); prev = sol;
        el('text', { x: 0, y: 12, 'text-anchor': 'middle', class: 'mono', 'font-size': 14, fill: '#3b2a00', text: sol }, g);
        const ar = i < P.length - 1 ? el('path', { d: `M${x},${y + 26} Q${(x + P[i + 1][0]) / 2},${(y + P[i + 1][1]) / 2 + 30} ${P[i + 1][0]},${P[i + 1][1] - 26}`, stroke: A, 'stroke-width': 2, 'stroke-dasharray': '5 6', fill: 'none' }, svg) : null;
        bars.push({ g, x, y, ar });
      });
      bars.forEach(b => svg.appendChild(b.g));
      const gear = el('g', null, svg);
      for (let i = 0; i < 8; i++) el('rect', { x: -5, y: -24, width: 10, height: 12, fill: A, transform: `rotate(${i * 45})` }, gear);
      el('circle', { r: 16, fill: 'none', stroke: A, 'stroke-width': 7 }, gear);
      K.label(svg, 675, 600, 'each solution seeds the next puzzle', 'lbl small');
      K.label(svg, 675, 625, '“unforgeable costly bits”', 'lbl small dim');

      return t => {
        nodes.forEach((n, i) => K.pop(n.g, n.x, n.y, seg(t, 0.3 + i * 0.15, 0.5)));
        // a transaction every 3 s
        if (t > 2) {
          const k = Math.floor((t - 2) / 3), f = ((t - 2) % 3) / 3;
          const amt = 1 + (k % 4);
          set(tx, { text: `A → B : ${amt}`, opacity: Math.min(1, f * 5) * (f < 0.8 ? 1 : (1 - f) * 5) });
          set(ripple, { r: f * 200, opacity: (1 - f) * 0.8 });
          let a = 12, b = 5; for (let j = 0; j < k; j++) { a -= 1 + (j % 4); b += 1 + (j % 4); }
          const done = f > 0.35;
          nodes.forEach((n, i) => {
            const upd = done && f > 0.35 + i * 0.04;
            set(n.rows[0], { text: 'A ' + String(upd ? a - amt : a).padStart(2), fill: upd && f < 0.8 ? A2 : '#cfe' });
            set(n.rows[1], { text: 'B ' + String(upd ? b + amt : b).padStart(2), fill: upd && f < 0.8 ? A2 : '#cfe' });
          });
          if (k !== this._k) { this._k = k; api.sfx('blip'); }
          if (a < 0) { /* keep numbers sane over long pauses */ }
        }
        // bit gold chain
        const per = 1.6, cycle = per * bars.length + 2;
        const tt = t < 1 ? -1 : (t - 1) % cycle;
        bars.forEach((b, i) => {
          const p = seg(tt, i * per + 0.9, 0.5);
          K.pop(b.g, b.x, b.y, p);
          if (b.ar) { K.op(b.ar, seg(tt, i * per + 1.2, 0.4)); b.ar.setAttribute('stroke-dashoffset', -t * 20); }
        });
        const gi = Math.min(bars.length - 1, Math.floor(Math.max(0, tt) / per));
        const gb = bars[gi];
        K.tr(gear, gb.x + 88, gb.y - 6, 0.8, t * 240); K.op(gear, tt >= 0 && tt < per * bars.length ? 1 : 0);
      };
    },
    details: `
      <p>In November 1998 <b>Wei Dai</b> published <b>b-money</b> on the cypherpunks list. It opens: <i>“I am fascinated by Tim May’s crypto-anarchy.”</i> Money would be created by broadcasting the solution to a computational problem whose cost could be measured, transfers would be signed broadcast messages, and in the first version every participant would keep a database of how much money belongs to each pseudonym. Contracts would be enforced through deposits and arbitration.</p>
      <p>Around the same time <b>Nick Szabo</b> designed <b>bit gold</b> (described publicly in 2005): participants solve proof-of-work puzzles whose challenge is derived from the previous solution, producing a chain of “unforgeable costly bits”. A distributed property registry would record who owns which solutions.</p>
      <p>Both left open how participants would reliably agree on the state of the ledger without a trusted party, and how to value solutions of different difficulty.</p>
      <div class="why"><b>Why it matters for Bitcoin:</b> The very first reference in the Bitcoin whitepaper is <b>[1] W. Dai, “b-money”</b>. Satoshi emailed Wei Dai in August 2008. Bit gold is often called Bitcoin’s closest precursor. Bitcoin’s breakthrough was <b>Nakamoto consensus</b>: the chain with the most accumulated proof-of-work is the valid history.</div>`,
    links: [['b-money (original post)', 'http://www.weidai.com/bmoney.txt'], ['Bit gold (Szabo)', 'https://unenumerated.blogspot.com/2005/12/bit-gold.html']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'p2p', year: 1999, date: '1999 – 2002',
    title: 'The Peer-to-Peer Revolution', who: 'Napster · Gnutella · BitTorrent · Tor',
    accent: '#7c8cff', accent2: '#ff5f6d', mood: 'calm',
    lines: [
      'Napster lets millions share music, but all searches run through its central servers. In 2001 a court order switches it off.',
      'Its successors have no center: Gnutella, BitTorrent, Tor. Every participant is both client and server. Remove nodes, and the network routes around them.',
      'Lesson learned: what has a head can be cut off. Bitcoin will have no head.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      el('line', { x1: 450, y1: 60, x2: 450, y2: 620, stroke: '#fff', 'stroke-opacity': 0.12, 'stroke-width': 2 }, svg);
      K.label(svg, 225, 50, 'centralised', 'lbl wide');
      K.label(svg, 675, 50, 'peer-to-peer', 'lbl wide');
      // star
      const C = [225, 330], star = [];
      for (let i = 0; i < 10; i++) {
        const a = i / 10 * Math.PI * 2, x = C[0] + Math.cos(a) * 165, y = C[1] + Math.sin(a) * 165;
        const l = el('line', { x1: C[0], y1: C[1], x2: x, y2: y, stroke: A, 'stroke-width': 2, opacity: 0.5 }, svg);
        star.push({ x, y, l });
      }
      const pk1 = star.map(() => el('circle', { r: 5, fill: '#fff' }, svg));
      star.forEach(s => { s.n = el('circle', { cx: s.x, cy: s.y, r: 13, fill: A }, svg); });
      const hub = el('g', null, svg);
      el('rect', { x: -38, y: -48, width: 76, height: 96, rx: 8, fill: '#2c3470', stroke: A, 'stroke-width': 3 }, hub);
      for (let i = 0; i < 4; i++) el('rect', { x: -26, y: -36 + i * 22, width: 52, height: 12, rx: 3, fill: A, opacity: 0.6 }, hub);
      K.tr(hub, C[0], C[1]);
      const x1 = el('g', { opacity: 0 }, svg);
      el('path', { d: 'M-50,-50 L50,50 M50,-50 L-50,50', stroke: A2, 'stroke-width': 12, 'stroke-linecap': 'round' }, x1);
      K.tr(x1, C[0], C[1]);
      const shutL = K.label(svg, 225, 560, 'Napster, 2001: shut down by court order', 'lbl small accent2');
      // mesh
      const r = rng(2001), mesh = [];
      for (let i = 0; i < 16; i++) mesh.push({ x: 500 + r() * 350, y: 110 + r() * 430, alive: true });
      const edges = [];
      mesh.forEach((a, i) => {
        const near = mesh.map((b, j) => [Math.hypot(a.x - b.x, a.y - b.y), j]).sort((p, q) => p[0] - q[0]).slice(1, 4);
        near.forEach(([, j]) => { if (!edges.some(e => (e.a === i && e.b === j) || (e.a === j && e.b === i))) edges.push({ a: i, b: j }); });
      });
      edges.forEach(e => { e.l = el('line', { x1: mesh[e.a].x, y1: mesh[e.a].y, x2: mesh[e.b].x, y2: mesh[e.b].y, stroke: A, 'stroke-width': 2, opacity: 0.5 }, svg); e.p = el('circle', { r: 4, fill: '#fff' }, svg); e.ph = r(); });
      mesh.forEach(m => { m.n = el('circle', { cx: m.x, cy: m.y, r: 12, fill: A }, svg); m.x_ = el('path', { d: `M${m.x - 12},${m.y - 12} L${m.x + 12},${m.y + 12} M${m.x + 12},${m.y - 12} L${m.x - 12},${m.y + 12}`, stroke: A2, 'stroke-width': 5, opacity: 0 }, svg); });
      const kill = [2, 7, 11, 13];
      const meshL = K.label(svg, 675, 600, 'nodes knocked out — the network keeps running', 'lbl small accent');

      return t => {
        const dead = seg(t, 5.0, 0.6);
        K.op(x1, dead); K.op(shutL, seg(t, 5.4, 0.5));
        hub.setAttribute('opacity', 1 - dead * 0.6);
        star.forEach((s, i) => {
          K.op(s.l, 0.5 * (1 - dead)); s.n.setAttribute('fill', dead > 0.5 ? '#3a3f5c' : A);
          const f = (t * 0.6 + i * 0.13) % 1, out = i % 2;
          const p = out ? f : 1 - f;
          set(pk1[i], { cx: lerp(C[0], s.x, p), cy: lerp(C[1], s.y, p), opacity: 1 - dead });
        });
        kill.forEach((k, i) => { mesh[k].alive = t < 6.8 + i * 0.5; set(mesh[k].x_, { opacity: t > 6.8 + i * 0.5 ? 1 : 0 }); mesh[k].n.setAttribute('fill', mesh[k].alive ? A : '#3a3f5c'); });
        edges.forEach(e => {
          const ok = mesh[e.a].alive && mesh[e.b].alive;
          K.op(e.l, ok ? 0.5 : 0.05);
          const f = (t * 0.5 + e.ph) % 1;
          set(e.p, { cx: lerp(mesh[e.a].x, mesh[e.b].x, f), cy: lerp(mesh[e.a].y, mesh[e.b].y, f), opacity: ok ? 1 : 0 });
        });
        K.op(meshL, seg(t, 8.8, 0.6));
        if (dead > 0 && !this._d) { this._d = 1; api.sfx('thump'); }
      };
    },
    details: `
      <p><b>Napster</b> (1999) let tens of millions of people swap music files directly, but its search index ran on central servers. Lawsuits by the music industry forced it offline in July 2001. One court order was enough.</p>
      <p>The next generation was built without a centre. <b>Gnutella</b> (2000) spread searches from peer to peer. <b>BitTorrent</b> (2001), written by former cypherpunk <b>Bram Cohen</b>, split files into pieces and had every downloader upload to others. <b>Tor</b> (released 2002) applied Chaum’s mix-network ideas to route traffic anonymously through volunteer relays. These networks proved that robust global systems could run on thousands of untrusted, unpaid volunteers.</p>
      <blockquote>“Governments are good at cutting off the heads of a centrally controlled networks like Napster, but pure P2P networks like Gnutella and Tor seem to be holding their own.”<cite>Satoshi Nakamoto, November 2008</cite></blockquote>
      <div class="why"><b>Why it matters for Bitcoin:</b> Bitcoin is a peer-to-peer network. Every full node independently validates and relays blocks and transactions, so there is no server to unplug. The whitepaper’s title begins with “A Peer-to-Peer”.</div>`,
    links: [['Peer-to-peer', 'https://en.wikipedia.org/wiki/Peer-to-peer'], ['BitTorrent', 'https://en.wikipedia.org/wiki/BitTorrent'], ['Tor', 'https://en.wikipedia.org/wiki/Tor_(network)']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'sha256', year: 2001, date: '2001',
    title: 'SHA-256', who: 'Designed by the NSA · published by NIST',
    accent: '#58c4ff', accent2: '#ffd34d', mood: 'calm',
    lines: [
      'The US standards body NIST publishes the SHA-2 family of hash functions. Its 256-bit member will become the engine of Bitcoin.',
      'Any input, a word or a library, becomes a fixed 256-bit fingerprint. Change a single character and about half of all bits flip.',
      'No one can run it backwards, and no one has ever found two inputs with the same fingerprint.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const inputs = ['Satoshi', 'satoshi', 'Satoshi.', 'Cypherpunks write code.', 'Cypherpunks write code!'];
      const H = inputs.map(s => U.sha256(s));
      const box = el('rect', { x: 120, y: 50, width: 660, height: 70, rx: 12, fill: '#0b1530', stroke: A, 'stroke-width': 2 }, svg);
      const inT = el('text', { x: 450, y: 96, 'text-anchor': 'middle', class: 'mono', 'font-size': 32, fill: '#fff' }, svg);
      K.label(svg, 140, 40, 'input', 'lbl small dim', 'start');
      // machine
      const mach = el('g', null, svg);
      el('rect', { x: -110, y: -70, width: 220, height: 140, rx: 18, fill: '#132044', stroke: A, 'stroke-width': 3 }, mach);
      el('text', { y: 8, 'text-anchor': 'middle', class: 'mono', 'font-size': 30, 'font-weight': 700, fill: A, text: 'SHA-256' }, mach);
      const gears = [[-70, -40], [72, 40]].map(([x, y]) => { const g = el('g', null, mach); for (let i = 0; i < 8; i++) el('rect', { x: -4, y: -20, width: 8, height: 9, fill: A2, transform: `rotate(${i * 45})` }, g); el('circle', { r: 13, fill: 'none', stroke: A2, 'stroke-width': 6 }, g); return { g, x, y }; });
      K.tr(mach, 260, 270);
      el('path', { d: 'M450,124 Q450,170 380,200', stroke: A, 'stroke-width': 2, fill: 'none', 'stroke-dasharray': '4 6' }, svg);
      el('path', { d: 'M260,344 Q260,400 300,430', stroke: A, 'stroke-width': 2, fill: 'none', 'stroke-dasharray': '4 6' }, svg);
      // bit grid
      const grid = [], gx = 560, gy = 170, cs = 15;
      for (let i = 0; i < 256; i++) grid.push(el('rect', { x: gx + (i % 16) * cs, y: gy + Math.floor(i / 16) * cs, width: cs - 2, height: cs - 2, rx: 2, fill: '#1b2a50' }, svg));
      K.label(svg, gx + 120, gy - 12, '256 output bits', 'lbl small dim');
      const outL = [0, 1].map(i => el('text', { x: 450, y: 480 + i * 46, 'text-anchor': 'middle', class: 'mono', 'font-size': 30, fill: '#cfd6ea', 'letter-spacing': 1 }, svg));
      const stat = el('text', { x: 450, y: 600, 'text-anchor': 'middle', class: 'lbl' }, svg);
      const bits = h => { const b = []; for (const c of h) { const v = parseInt(c, 16); for (let k = 3; k >= 0; k--) b.push((v >> k) & 1); } return b; };
      const B = H.map(bits);

      return t => {
        const P = 3.6, k = t < 0.8 ? 0 : Math.floor((t - 0.8) / P) % inputs.length, f = t < 0.8 ? 0 : ((t - 0.8) % P);
        const prevK = (k + inputs.length - 1) % inputs.length;
        set(inT, { text: inputs[k] }); K.op(inT, seg(t, 0.3, 0.4));
        gears.forEach((g, i) => g.g.setAttribute('transform', `translate(${g.x},${g.y}) rotate(${(i ? -1 : 1) * t * (f < 0.6 ? 400 : 60)})`));
        // split-flap reveal
        const h = H[k], hp = t < 4.4 ? null : H[prevK];
        let s = '';
        for (let i = 0; i < 64; i++) {
          const settle = 0.15 + i * 0.012;
          s += f > settle || t < 0.8 ? h[i] : '0123456789abcdef'[(Math.floor(t * 30) + i * 7) % 16];
        }
        set(outL[0], { text: s.slice(0, 32) }); set(outL[1], { text: s.slice(32) });
        outL.forEach(o => K.op(o, seg(t, 0.8, 0.4)));
        let changed = 0;
        grid.forEach((g, i) => {
          const on = B[k][i], diff = hp && B[prevK][i] !== on;
          if (diff) changed++;
          set(g, { fill: diff && f < 2.4 ? A2 : on ? A : '#1b2a50' });
        });
        set(stat, { text: hp ? `input changed slightly → ${changed} of 256 bits flipped` : 'a fixed-size fingerprint of any data', fill: hp ? A2 : '#cfd6ea' });
        K.op(stat, seg(t, 1.4, 0.5));
        if (k !== this._k) { this._k = k; if (t > 1) api.sfx('blip'); }
      };
    },
    details: `
      <p>A <b>cryptographic hash function</b> maps any input to a short, fixed-size digest. A good one is <b>one-way</b> (you cannot reconstruct the input), <b>collision-resistant</b> (you cannot find two inputs with the same digest) and shows the <b>avalanche effect</b>: a tiny change in input changes about half the output bits, as the live demo on screen shows. Every hash is computed in your browser.</p>
      <p>The SHA-2 family, including <b>SHA-256</b>, was designed by the NSA and published by NIST in 2001 (standardised as FIPS 180-2 in 2002). Its predecessor SHA-1 was later broken in practice (first collision in 2017), but no practical attack on SHA-256 is known.</p>
      <div class="why"><b>Why it matters for Bitcoin:</b> SHA-256 is everywhere in Bitcoin. Blocks are identified by their double-SHA-256 hash, mining means searching for a header whose hash is below a target, transaction IDs and Merkle trees use it, and addresses are derived from public keys using SHA-256 and RIPEMD-160.</div>`,
    links: [['SHA-2', 'https://en.wikipedia.org/wiki/SHA-2'], ['Avalanche effect', 'https://en.wikipedia.org/wiki/Avalanche_effect']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'rpow', year: 2004, date: 'August 2004',
    title: 'Reusable Proofs of Work', who: 'Hal Finney',
    accent: '#b48cff', accent2: '#ffd166', mood: 'calm',
    lines: [
      'Hal Finney, PGP developer and veteran cypherpunk, builds RPOW: Hashcash tokens that can be passed from person to person like coins.',
      'A server swaps every spent token for a fresh one. To keep it honest, it runs inside tamper-proof hardware that proves to everyone which code it runs.',
      'It works — but still depends on one server. Four years later, Hal will be the first to download Bitcoin.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const srv = el('g', null, svg);
      el('rect', { x: -110, y: -90, width: 220, height: 180, rx: 14, fill: '#1a1640', stroke: A, 'stroke-width': 3, opacity: 0.9 }, srv);
      el('rect', { x: -110, y: -90, width: 220, height: 180, rx: 14, fill: '#fff', opacity: 0.05 }, srv);
      el('rect', { x: -50, y: -40, width: 100, height: 70, rx: 6, fill: '#2b2470', stroke: A2, 'stroke-width': 2 }, srv);
      for (let i = 0; i < 6; i++) { el('rect', { x: -60, y: -32 + i * 11, width: 10, height: 4, fill: A2 }, srv); el('rect', { x: 50, y: -32 + i * 11, width: 10, height: 4, fill: A2 }, srv); }
      el('text', { y: -2, 'text-anchor': 'middle', class: 'mono', 'font-size': 12, fill: A2, text: 'secure' }, srv);
      el('text', { y: 14, 'text-anchor': 'middle', class: 'mono', 'font-size': 12, fill: A2, text: 'coprocessor' }, srv);
      el('text', { y: 70, 'text-anchor': 'middle', class: 'lbl small', text: 'RPOW server' }, srv);
      const att = el('text', { y: -105, 'text-anchor': 'middle', class: 'lbl small accent', text: 'code hash attested ✓' }, srv);
      K.tr(srv, 450, 300);
      const ledger = el('g', null, svg);
      el('rect', { x: 0, y: 0, width: 150, height: 150, rx: 8, fill: '#0b0d22', stroke: A, 'stroke-opacity': 0.4 }, ledger);
      el('text', { x: 75, y: 24, 'text-anchor': 'middle', class: 'lbl small', text: 'spent tokens' }, ledger);
      const lrows = [0, 1, 2, 3].map(i => el('text', { x: 18, y: 54 + i * 24, class: 'mono', 'font-size': 14, fill: '#9aa' }, ledger));
      K.tr(ledger, 690, 470);
      const P = { alice: [130, 150], bob: [770, 150], carol: [130, 480] };
      const alice = K.person(svg, '#ff7a90', 'Alice'), bob = K.person(svg, '#4fb4ff', 'Bob'), carol = K.person(svg, '#7ee081', 'Carol');
      K.tr(alice, ...P.alice); K.tr(bob, ...P.bob); K.tr(carol, ...P.carol);
      const gear = el('g', null, svg);
      for (let i = 0; i < 8; i++) el('rect', { x: -4, y: -20, width: 8, height: 9, fill: A2, transform: `rotate(${i * 45})` }, gear);
      el('circle', { r: 13, fill: 'none', stroke: A2, 'stroke-width': 6 }, gear);
      const tok = K.coin(svg, 26, A2, 'PoW');
      const rtok = K.coin(svg, 26, A, 'RPOW');
      const step = el('text', { x: 450, y: 640, 'text-anchor': 'middle', class: 'lbl accent' }, svg);
      const S0 = [450, 300];
      const ids = ['9c1e…', '4f7a…', 'b20d…', '61aa…', 'e3c9…', '07bf…'];

      return t => {
        K.pop(srv, 450, 300, seg(t, 0.2, 0.6));
        K.op(att, 0.5 + 0.5 * Math.sin(t * 3));
        const T = t < 1 ? -1 : (t - 1) % 13, loop = t < 1 ? 0 : Math.floor((t - 1) / 13);
        const mv = (a, b, s, d) => { const p = seg(T, s, d); return [lerp(a[0], b[0], p), lerp(a[1], b[1], p)]; };
        let tk = null, rk = null, msg = '';
        K.tr(gear, P.alice[0] + 50, P.alice[1] - 40, 1, t * 300); K.op(gear, T >= 0 && T < 1.5 ? 1 : 0);
        if (T >= 0 && T < 1.5) msg = 'Alice mints a Hashcash token';
        if (T >= 1.5 && T < 3) { tk = mv([P.alice[0] + 40, P.alice[1]], S0, 1.5, 1.5); msg = 'sends it to the RPOW server'; }
        if (T >= 3 && T < 5.5) { rk = mv(S0, [P.alice[0] + 40, P.alice[1]], 4, 1.5); msg = 'gets a reusable RPOW token'; }
        if (T >= 5.5 && T < 7) { rk = mv([P.alice[0] + 40, P.alice[1]], [P.bob[0] - 40, P.bob[1]], 5.5, 1.5); msg = 'Alice pays Bob with it'; }
        if (T >= 7 && T < 8.5) { rk = mv([P.bob[0] - 40, P.bob[1]], S0, 7, 1.5); msg = 'Bob exchanges it: old token marked spent'; }
        if (T >= 8.5 && T < 10.5) { rk = mv(S0, [P.bob[0] - 40, P.bob[1]], 9, 1.5); msg = 'fresh token — no double spending'; }
        if (T >= 10.5 && T < 13) { rk = mv([P.bob[0] - 40, P.bob[1]], [P.carol[0] + 40, P.carol[1]], 10.5, 2); msg = 'Bob pays Carol…'; }
        if (tk) { K.tr(tok, tk[0], tk[1]); K.op(tok, 1); } else K.op(tok, 0);
        if (rk) { K.tr(rtok, rk[0], rk[1]); K.op(rtok, 1); } else K.op(rtok, 0);
        set(step, { text: msg });
        const spent = loop * 2 + (T > 8 ? 2 : T > 3.5 ? 1 : 0);
        lrows.forEach((r, i) => { const j = spent - 1 - i; set(r, { text: j >= 0 ? ids[j % ids.length] + '  ✓' : '' }); });
        K.op(ledger, seg(t, 1, 0.5));
        if (spent !== this._s) { this._s = spent; if (spent) api.sfx('blip'); }
      };
    },
    details: `
      <p><b>Hal Finney</b> (1956–2014) was one of the most respected cypherpunks: an early PGP developer, operator of some of the first anonymous remailers, and a long-time thinker on digital cash. In August 2004 he launched <b>RPOW (Reusable Proofs of Work)</b>.</p>
      <p>A Hashcash token is costly to create but can only be used once. RPOW let it circulate: a server accepted a token and issued a new one of equal value, recording the old one as spent to prevent double-spending. To avoid having to trust the operator, the server ran on an <b>IBM 4758 secure coprocessor</b> that could prove remotely (“attest”) exactly which open-source code it was running.</p>
      <p>It was an ingenious way to reduce trust, but it still relied on a single server and on the hardware manufacturer.</p>
      <div class="why"><b>Why it matters for Bitcoin:</b> RPOW combined proof-of-work with double-spend prevention, which is the core of Bitcoin. Hal Finney was among the first to respond positively to the whitepaper, ran the Bitcoin software on its first day, and received the first bitcoin transaction, sent by Satoshi on 12 January 2009.</div>`,
    links: [['Hal Finney', 'https://en.wikipedia.org/wiki/Hal_Finney_(computer_scientist)'], ['RPOW (archived site)', 'https://nakamotoinstitute.org/finney/rpow/']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'crisis', year: 2008, date: 'September 2008',
    title: 'The Global Financial Crisis', who: 'Lehman Brothers · bailouts · lost trust',
    accent: '#ff4d4d', accent2: '#ffb020', mood: 'tension',
    lines: [
      'On 15 September 2008, the investment bank Lehman Brothers collapses. Panic spreads through the world’s financial system.',
      'Governments spend hundreds of billions to rescue banks considered too big to fail. Central banks print money on an unprecedented scale.',
      'For many, the crisis exposes how much our money depends on trust in a few institutions.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      // axes
      const ox = 70, oy = 400, w = 780, h = 330;
      el('line', { x1: ox, y1: oy, x2: ox + w, y2: oy, stroke: '#fff', 'stroke-opacity': 0.25 }, svg);
      el('line', { x1: ox, y1: oy, x2: ox, y2: oy - h, stroke: '#fff', 'stroke-opacity': 0.25 }, svg);
      ['2006', '2007', '2008', '2009'].forEach((y, i) => el('text', { x: ox + 40 + i * 230, y: oy + 26, class: 'mono', 'font-size': 15, fill: '#8890a8', text: y }, svg));
      K.label(svg, ox + 10, oy - h - 10, 'stock markets (illustrative)', 'lbl small dim', 'start');
      const vals = [0.55, 0.58, 0.6, 0.63, 0.66, 0.7, 0.68, 0.74, 0.78, 0.82, 0.8, 0.85, 0.83, 0.78, 0.72, 0.74, 0.66, 0.6, 0.62, 0.55, 0.4, 0.3, 0.33, 0.25, 0.22, 0.27, 0.2];
      const pts = vals.map((v, i) => [ox + 10 + i * (w - 20) / (vals.length - 1), oy - v * h]);
      const line = K.drawable(svg, 'M' + pts.map(p => p.join(',')).join(' L'), { stroke: A, 'stroke-width': 4, filter: 'url(#glow)', 'stroke-linejoin': 'round' });
      const area = el('path', { d: 'M' + pts.map(p => p.join(',')).join(' L') + ` L${pts[pts.length - 1][0]},${oy} L${pts[0][0]},${oy} Z`, fill: A, opacity: 0 }, svg);
      // bank
      const bank = K.bank(svg, '#556080', 200); K.tr(bank, 450, 560);
      const crack = K.drawable(svg, 'M450,470 L440,505 L462,530 L444,565 L458,610', { stroke: '#0a0a12', 'stroke-width': 6 });
      // headlines
      const H = [
        ['RUN ON NORTHERN ROCK', 'September 2007', -6, 40, 120],
        ['LEHMAN BROTHERS FILES FOR BANKRUPTCY', '15 September 2008', 4, 200, 230],
        ['$700 BILLION BANK BAILOUT SIGNED', '3 October 2008', -3, 640, 140],
        ['STOCK MARKETS IN FREEFALL', 'October 2008', 5, 560, 300],
      ];
      const hs = H.map(([t1, t2, rot, x, y]) => {
        const g = el('g', null, svg);
        const wdt = Math.max(260, t1.length * 13.5);
        el('rect', { x: -wdt / 2, y: -34, width: wdt, height: 68, fill: '#f1ece0', rx: 2 }, g);
        el('text', { y: -4, 'text-anchor': 'middle', class: 'type', 'font-size': 20, 'font-weight': 700, fill: '#151515', text: t1 }, g);
        el('text', { y: 22, 'text-anchor': 'middle', class: 'type', 'font-size': 14, fill: '#7a1010', text: t2 }, g);
        return { g, rot, x: Math.max(wdt / 2 + 5, Math.min(900 - wdt / 2 - 5, x)), y };
      });

      return t => {
        K.draw(line, seg(t, 0.3, 4.5, ease.linear)); K.op(area, seg(t, 4.5, 1) * 0.12);
        hs.forEach((o, i) => {
          const p = seg(t, 2.0 + i * 1.6, 0.5, ease.out);
          K.tr(o.g, o.x, o.y + (1 - p) * -60, lerp(1.6, 1, p), o.rot); K.op(o.g, p);
          if (p > 0.9 && !this['_h' + i]) { this['_h' + i] = 1; api.sfx('thump'); }
        });
        K.op(bank, seg(t, 0.5, 0.8)); K.draw(crack, seg(t, 7.5, 1.5));
        bank.setAttribute('transform', `translate(450,560) rotate(${t > 8.5 ? Math.sin(t * 30) * seg(t, 8.5, 0.2) * (1 - seg(t, 9, 0.5)) * 1.5 : 0})`);
      };
    },
    details: `
      <p>After years of cheap credit and risky mortgage lending, the US housing bubble burst in 2007. Losses on mortgage-backed securities spread through the global banking system. In September 2007 British savers queued to withdraw their money from <b>Northern Rock</b>, the first UK bank run in over a century.</p>
      <p>On <b>15 September 2008</b> <b>Lehman Brothers</b> filed for the largest bankruptcy in US history. Credit markets froze. On 3 October 2008 the US passed the $700 billion <b>Troubled Asset Relief Program (TARP)</b>, and governments across the world nationalised or rescued banks. Central banks cut rates to near zero and began large-scale “quantitative easing”.</p>
      <p>The crisis did not create Bitcoin; Satoshi said he had been working on it since 2007. But it shaped its reception, and Satoshi chose to embed a bailout headline in the very first block.</p>
      <blockquote>“The root problem with conventional currency is all the trust that’s required to make it work. The central bank must be trusted not to debase the currency, but the history of fiat currencies is full of breaches of that trust.”<cite>Satoshi Nakamoto, February 2009</cite></blockquote>`,
    links: [['2007–2008 financial crisis', 'https://en.wikipedia.org/wiki/2007%E2%80%932008_financial_crisis'], ['Bankruptcy of Lehman Brothers', 'https://en.wikipedia.org/wiki/Bankruptcy_of_Lehman_Brothers']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'whitepaper', year: 2008, date: '31 October 2008',
    title: 'Bitcoin: A Peer-to-Peer Electronic Cash System', who: 'Satoshi Nakamoto',
    accent: '#f7931a', accent2: '#ffd9a0', mood: 'hope',
    lines: [
      'Halloween 2008. An unknown author named Satoshi Nakamoto posts to a cryptography mailing list: “I’ve been working on a new electronic cash system that’s fully peer-to-peer, with no trusted third party.”',
      'Nine pages long, the paper weaves together three decades of ideas: public keys and signatures, hash chains, Merkle trees, proof-of-work, peer-to-peer networking.',
      'The missing piece: whoever extends the chain with the most work defines history. No bank, no server, no one in charge.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const C = [450, 340];
      const badges = [
        ['1976', 'Public-key crypto', '#ffb347'], ['1979', 'Merkle trees', '#7ee081'], ['1982', 'e-cash', '#ff5fa2'],
        ['1985', 'Elliptic curves', '#3ef0ff'], ['1991', 'Timestamp chain', '#5dff9d'], ['1992', 'Proof-of-work', '#ffb020'],
        ['1997', 'Hashcash', '#4fa8ff'], ['1998', 'b-money', '#ffcf4a'], ['1999', 'Peer-to-peer', '#7c8cff'],
        ['2001', 'SHA-256', '#58c4ff'], ['2004', 'RPOW', '#b48cff'],
      ];
      const links = el('g', null, svg);
      const page = el('g', null, svg);
      el('rect', { x: -150, y: -210, width: 300, height: 420, rx: 4, fill: '#fbfaf6' }, page);
      el('text', { y: -170, 'text-anchor': 'middle', class: 'serif', 'font-size': 17, 'font-weight': 700, fill: '#111', text: 'Bitcoin: A Peer-to-Peer' }, page);
      el('text', { y: -148, 'text-anchor': 'middle', class: 'serif', 'font-size': 17, 'font-weight': 700, fill: '#111', text: 'Electronic Cash System' }, page);
      el('text', { y: -122, 'text-anchor': 'middle', class: 'serif', 'font-size': 12, fill: '#333', text: 'Satoshi Nakamoto' }, page);
      el('text', { y: -106, 'text-anchor': 'middle', class: 'serif', 'font-size': 10, fill: '#555', text: 'www.bitcoin.org' }, page);
      el('text', { x: -126, y: -82, class: 'serif', 'font-size': 10, 'font-weight': 700, fill: '#111', text: 'Abstract.' }, page);
      const abs = [];
      for (let i = 0; i < 6; i++) abs.push(el('rect', { x: -126, y: -74 + i * 10, width: i === 5 ? 140 : 252, height: 4, fill: '#999' }, page));
      const secs = ['1. Introduction', '2. Transactions', '3. Timestamp Server', '4. Proof-of-Work', '5. Network', '6. Incentive', '7. Reclaiming Disk Space', '8. Simplified Payment Verification', '9. Combining and Splitting Value', '10. Privacy', '11. Calculations', '12. Conclusion'];
      const secN = secs.map((s, i) => el('text', { x: -126, y: 0 + i * 16, class: 'serif', 'font-size': 11.5, fill: '#222', text: s }, page));
      const glow = el('circle', { r: 120, fill: A, opacity: 0, filter: 'url(#softglow)' }, svg);
      const btc = el('g', null, svg);
      el('circle', { r: 90, fill: A }, btc);
      el('text', { y: 38, 'text-anchor': 'middle', 'font-size': 120, 'font-weight': 700, fill: '#fff', class: 'lbl', transform: 'rotate(14)', text: '₿' }, btc);
      const B = badges.map(([y, n, c], i) => {
        const a = -Math.PI / 2 + (i / badges.length) * Math.PI * 2;
        const x = C[0] + Math.cos(a) * 360, yy = C[1] + Math.sin(a) * 270;
        const g = el('g', null, svg);
        const w = 22 + n.length * 9.5 + 50;
        el('rect', { x: -w / 2, y: -20, width: w, height: 40, rx: 20, fill: '#0d1126', stroke: c, 'stroke-width': 2 }, g);
        el('text', { x: -w / 2 + 16, y: 6, class: 'mono', 'font-size': 14, fill: c, text: y }, g);
        el('text', { x: -w / 2 + 62, y: 6, class: 'lbl small', text: n }, g);
        const l = el('line', { x1: x, y1: yy, x2: C[0], y2: C[1], stroke: c, 'stroke-width': 1.5, opacity: 0 }, links);
        return { g, x, yy, a, l };
      });

      return t => {
        K.pop(page, C[0], C[1], seg(t, 0.3, 0.8));
        abs.forEach((r, i) => K.op(r, seg(t, 1 + i * 0.12, 0.3)));
        secN.forEach((n, i) => K.op(n, seg(t, 1.6 + i * 0.12, 0.3)));
        const absorb = seg(t, 9.2, 1.3, ease.in);
        B.forEach((b, i) => {
          const p = seg(t, 2.6 + i * 0.35, 0.8, ease.out);
          const fx = lerp(C[0] + Math.cos(b.a) * 900, b.x, p), fy = lerp(C[1] + Math.sin(b.a) * 700, b.yy, p);
          const x = lerp(fx, C[0], absorb), y = lerp(fy, C[1], absorb);
          K.tr(b.g, x, y + Math.sin(t * 1.5 + i) * 4 * (1 - absorb), lerp(1, 0.2, absorb)); K.op(b.g, Math.min(p * 2, 1 - absorb));
          set(b.l, { x1: x, y1: y, opacity: seg(t, 6.8 + i * 0.05, 0.5) * 0.6 * (1 - absorb) });
          if (p > 0.5 && !this['_b' + i]) { this['_b' + i] = 1; api.sfx('blip'); }
        });
        const g = seg(t, 10.2, 0.8);
        set(glow, { cx: C[0], cy: C[1], opacity: g * (0.35 + 0.1 * Math.sin(t * 2)) });
        K.tr(btc, C[0], C[1], ease.outBack(seg(t, 10.4, 0.7)) * (1 + 0.03 * Math.sin(t * 2)), 0); K.op(btc, seg(t, 10.4, 0.4));
        K.op(page, 1 - g * 0.75);
        if (g > 0 && !this._g) { this._g = 1; api.sfx('chime'); }
      };
    },
    details: `
      <p>On <b>31 October 2008</b>, a person or group using the name <b>Satoshi Nakamoto</b> posted a link to a nine-page paper on the Cryptography Mailing List at metzdowd.com. The domain bitcoin.org had been registered in August.</p>
      <blockquote>“I’ve been working on a new electronic cash system that’s fully peer-to-peer, with no trusted third party.”<cite>Satoshi Nakamoto, 31 October 2008</cite></blockquote>
      <p>The abstract begins: <i>“A purely peer-to-peer version of electronic cash would allow online payments to be sent directly from one party to another without going through a financial institution.”</i></p>
      <p>The paper combines earlier building blocks: <b>digital signatures</b> to own coins, a <b>timestamp server</b> made of hash-linked blocks (Haber &amp; Stornetta), <b>Merkle trees</b> to compress transactions, <b>Hashcash-style proof-of-work</b> to make the chain costly to rewrite, a <b>peer-to-peer</b> network to broadcast everything, and a fixed issuance schedule rewarding the nodes that do the work.</p>
      <p>Its key innovation solves the <b>double-spending problem</b> without a trusted party: the longest chain (the one with the most cumulative proof-of-work) is accepted as the true history. As long as honest nodes control most of the computing power, attackers cannot rewrite it.</p>
      <p>Reactions on the list were sceptical. One of the few enthusiastic replies came from Hal Finney: “Bitcoin seems to be a very promising idea.”</p>`,
    links: [['Read the whitepaper (bitcoin.org)', 'https://bitcoin.org/bitcoin.pdf'], ['The original mailing list post', 'https://www.metzdowd.com/pipermail/cryptography/2008-October/014810.html'], ['Satoshi Nakamoto', 'https://en.wikipedia.org/wiki/Satoshi_Nakamoto']],
  });

  // ----------------------------------------------------------------------
  const COINBASE = 'The Times 03/Jan/2009 Chancellor on brink of second bailout for banks';
  S.push({
    id: 'genesis', year: 2009, date: '3 January 2009 · 18:15:05 UTC',
    title: 'The Genesis Block', who: 'Block 0',
    accent: '#f7931a', accent2: '#ffe3b0', mood: 'hope',
    lines: [
      'Satoshi mines the first block of the Bitcoin blockchain: block 0, the genesis block.',
      'Hidden in its first transaction is a newspaper headline from that very day: “The Times 03/Jan/2009 Chancellor on brink of second bailout for banks”.',
      'A timestamp, and a statement. The 50 bitcoins it creates can never be spent.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const bytes = Array.from(new TextEncoder().encode(COINBASE)).map(b => b.toString(16).padStart(2, '0'));
      const all = ['04', 'ff', 'ff', '00', '1d', '01', '04', bytes.length.toString(16)].concat(bytes);
      const per = 26, hexN = [];
      for (let i = 0; i < all.length; i++) hexN.push(el('text', { x: 50 + (i % per) * 31.5, y: 50 + Math.floor(i / per) * 28, class: 'mono', 'font-size': 17, fill: i < 8 ? '#6f7894' : A2 }, svg));
      K.label(svg, 50, 22, 'coinbase scriptSig (hex)', 'lbl small dim', 'start');
      const words = COINBASE.split(' ');
      const l1 = el('text', { x: 450, y: 222, 'text-anchor': 'middle', class: 'quote', 'font-size': 31, fill: '#fff' }, svg);
      const l2 = el('text', { x: 450, y: 266, 'text-anchor': 'middle', class: 'quote', 'font-size': 31, fill: '#fff' }, svg);
      const half = 'The Times 03/Jan/2009 Chancellor'.length;
      // block
      const cube = K.cube(svg, 110, A);
      const cubeL = K.label(svg, 200, 640, 'BLOCK 0', 'lbl wide accent');
      const glow = el('circle', { r: 140, fill: A, opacity: 0, filter: 'url(#softglow)' }, svg);
      svg.insertBefore(glow, cube);
      const F = [
        ['hash', '000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f'],
        ['merkle root', '4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b'],
        ['time', '2009-01-03 18:15:05 UTC'],
        ['nonce', '2,083,236,893'],
        ['reward', '50 BTC (unspendable)'],
      ];
      const fields = F.map(([k, v], i) => {
        const g = el('g', null, svg);
        el('text', { x: 380, y: 380 + i * 50, class: 'lbl small dim', text: k }, g);
        const vv = v.length > 40 ? [v.slice(0, 32), v.slice(32)] : [v];
        const tx = el('text', { x: 380, y: 402 + i * 50, class: 'mono', 'font-size': vv.length > 1 ? 15 : 19, fill: i === 0 ? A : '#e8ecf6' }, g);
        if (vv.length > 1) { el('tspan', { text: vv[0] }, tx); el('tspan', { text: vv[1], fill: i === 0 ? A : '#e8ecf6', opacity: 0.6 }, tx); }
        else tx.textContent = vv[0];
        if (i === 0) tx.innerHTML = '';
        if (i === 0) { el('tspan', { text: '0000000000', fill: '#fff', 'font-weight': 700 }, tx); el('tspan', { text: v.slice(10, 40) + '…', fill: A }, tx); tx.setAttribute('font-size', 19); }
        if (i === 1) { tx.textContent = v.slice(0, 32) + '…'; tx.setAttribute('font-size', 19); }
        return g;
      });

      return t => {
        hexN.forEach((n, i) => { set(n, { text: all[i] }); K.op(n, seg(t, 0.2 + i * 0.022, 0.2)); });
        const d = Math.floor(seg(t, 2.6, 3.2, ease.linear) * COINBASE.length);
        const s = COINBASE.slice(0, d);
        set(l1, { text: s.slice(0, half) }); set(l2, { text: s.length > half ? s.slice(half + 1) : '' });
        hexN.forEach((n, i) => { const j = i - 8; n.setAttribute('fill', i < 8 ? '#6f7894' : j < d ? A : A2); });
        if (d !== this._d) { if (d % 2 === 0 && d < COINBASE.length) api.sfx('tick'); this._d = d; }
        const c = seg(t, 6.4, 1.0, ease.outBack);
        K.tr(cube, 200, 470 + (1 - c) * 40 + Math.sin(t * 1.4) * 5, c, 0); K.op(cube, seg(t, 6.4, 0.4));
        set(glow, { cx: 200, cy: 520, opacity: seg(t, 7, 1) * (0.3 + 0.1 * Math.sin(t * 2)) });
        K.op(cubeL, seg(t, 7.2, 0.5));
        fields.forEach((f, i) => K.op(f, seg(t, 7.6 + i * 0.45, 0.5)));
        if (t > 7 && !this._c) { this._c = 1; api.sfx('chime'); }
        void words;
      };
    },
    details: `
      <p>On <b>3 January 2009 at 18:15:05 UTC</b>, Satoshi Nakamoto created the <b>genesis block</b>, block 0 of the Bitcoin blockchain. Its header hash begins with ten zeros: <code>000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f</code>.</p>
      <p>In the input of its only transaction (the <b>coinbase</b>, where newly created coins come from), Satoshi embedded the headline of <i>The Times</i> of London from that day:</p>
      <blockquote>The Times 03/Jan/2009 Chancellor on brink of second bailout for banks</blockquote>
      <p>The headline proves that the block was not created before that date, and is widely read as a comment on the fragility of the banking system that Bitcoin offers an alternative to.</p>
      <p>Because of a quirk in the code, the 50 BTC reward of the genesis block is not in the database of spendable outputs and can never be spent. Over the years, people have sent many small amounts to its address as a tribute.</p>
      <p>Block 1 followed on 9 January 2009, six days later, when the Bitcoin software v0.1 was released to the public.</p>`,
    links: [['Genesis block (Bitcoin Wiki)', 'https://en.bitcoin.it/wiki/Genesis_block'], ['Block 0 on a block explorer', 'https://mempool.space/block/000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'running', year: 2009, date: '9 – 12 January 2009',
    title: 'Running bitcoin', who: 'Satoshi Nakamoto & Hal Finney',
    accent: '#f7931a', accent2: '#7fd4ff', mood: 'hope',
    lines: [
      '9 January: Satoshi releases Bitcoin v0.1, open-source software for Windows. Anyone can download it and start mining.',
      'Hal Finney is one of the first. On 10 January he posts two words: “Running bitcoin”.',
      '12 January, block 170: Satoshi sends Hal 10 bitcoins. The first transaction between two people. The network is alive.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      // retro app window
      const win_ = el('g', null, svg);
      el('rect', { x: 0, y: 0, width: 400, height: 280, rx: 4, fill: '#d4d0c8' }, win_);
      el('rect', { x: 3, y: 3, width: 394, height: 26, fill: '#0a246a' }, win_);
      el('text', { x: 12, y: 21, class: 'lbl small', fill: '#fff', text: 'Bitcoin', 'font-weight': 700 }, win_);
      ['File', 'Settings', 'Help'].forEach((m, i) => el('text', { x: 12 + i * 70, y: 50, class: 'lbl tiny', fill: '#111', text: m }, win_));
      el('rect', { x: 12, y: 64, width: 14, height: 14, fill: '#fff', stroke: '#555' }, win_);
      el('text', { x: 16, y: 76, class: 'lbl tiny', fill: '#111', text: '✓' }, win_);
      el('text', { x: 34, y: 77, class: 'lbl tiny', fill: '#111', text: 'Generate Coins' }, win_);
      el('text', { x: 12, y: 112, class: 'lbl tiny', fill: '#111', text: 'Balance:' }, win_);
      const bal = el('text', { x: 90, y: 113, class: 'mono', 'font-size': 18, fill: '#111', 'font-weight': 700 }, win_);
      el('rect', { x: 12, y: 128, width: 376, height: 110, fill: '#fff', stroke: '#888' }, win_);
      const rows = [0, 1, 2, 3].map(i => el('text', { x: 20, y: 150 + i * 22, class: 'mono', 'font-size': 13, fill: '#222' }, win_));
      el('rect', { x: 3, y: 252, width: 394, height: 24, fill: '#c0bcb4' }, win_);
      const status = el('text', { x: 12, y: 269, class: 'mono', 'font-size': 12, fill: '#111' }, win_);
      // message card
      const card = el('g', null, svg);
      el('rect', { x: 0, y: 0, width: 380, height: 150, rx: 16, fill: '#10172e', stroke: A2, 'stroke-opacity': 0.5 }, card);
      el('circle', { cx: 44, cy: 44, r: 24, fill: '#3a5a8a' }, card);
      el('text', { x: 44, y: 51, 'text-anchor': 'middle', class: 'lbl small', fill: '#fff', text: 'HF' }, card);
      el('text', { x: 80, y: 40, class: 'lbl small', fill: '#fff', 'font-weight': 700, text: 'Hal Finney' }, card);
      el('text', { x: 80, y: 60, class: 'lbl tiny dim', text: '10 January 2009' }, card);
      const msg = el('text', { x: 30, y: 118, class: 'quote', 'font-size': 34, fill: '#fff' }, card);
      // transaction
      const sat = el('g', null, svg); el('circle', { r: 40, fill: '#20283f', stroke: A, 'stroke-width': 3 }, sat); el('text', { y: 7, 'text-anchor': 'middle', class: 'lbl small', text: 'Satoshi' }, sat);
      const hal = el('g', null, svg); el('circle', { r: 40, fill: '#20283f', stroke: A2, 'stroke-width': 3 }, hal); el('text', { y: 7, 'text-anchor': 'middle', class: 'lbl small', text: 'Hal' }, hal);
      const path = el('path', { d: 'M180,540 Q450,410 720,540', stroke: A, 'stroke-width': 2, 'stroke-dasharray': '6 8', fill: 'none' }, svg);
      const coin = K.coin(svg, 34, A, '10', 'BTC');
      const txL = K.label(svg, 450, 640, 'block 170 · 12 January 2009 · the first bitcoin transaction', 'lbl small accent');
      const r = rng(3), peers = [];
      for (let i = 0; i < 26; i++) peers.push(el('circle', { cx: 30 + r() * 840, cy: 330 + r() * 340, r: 3, fill: A2, opacity: 0 }, svg));

      return t => {
        K.pop(win_, 30, 40, seg(t, 0.2, 0.6));
        const blocks = 1 + Math.floor(seg(t, 0.8, 8, ease.linear) * 169);
        const mined = Math.min(4, Math.floor(Math.max(0, t - 0.8) / 1.8));
        set(bal, { text: (mined * 50).toFixed(2) + ' BTC' });
        rows.forEach((rr, i) => set(rr, { text: i < mined ? `01/09/09  Generated   +50.00` : '' }));
        set(status, { text: `${blocks} blocks   ·   ${Math.min(12, 2 + Math.floor(t))} connections` });
        K.pop(card, 480, 40, seg(t, 3.5, 0.6));
        set(msg, { text: K.type('Running bitcoin', t - 4.2, 12) });
        K.pop(sat, 180, 540, seg(t, 7.0, 0.5)); K.pop(hal, 720, 540, seg(t, 7.2, 0.5));
        K.op(path, seg(t, 7.4, 0.5)); path.setAttribute('stroke-dashoffset', -t * 30);
        const c = seg(t, 8.2, 1.8);
        const [x, y] = K.qb(180, 540, 450, 410, 720, 540, c);
        K.tr(coin, x, y - Math.sin(c * Math.PI) * 30, c > 0 ? 1 : 0, c * 360); K.op(coin, c > 0 ? 1 : 0);
        if (c >= 1 && !this._c) { this._c = 1; api.sfx('chime'); }
        K.op(txL, seg(t, 10, 0.6));
        peers.forEach((p, i) => p.setAttribute('opacity', seg(t, 10.5 + i * 0.12, 0.4) * (0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i)))));
      };
    },
    details: `
      <p>On <b>8–9 January 2009</b> Satoshi announced the release of <b>Bitcoin v0.1</b>, a Windows program with a simple interface and a “Generate Coins” option that let any PC mine. The source code was published under the MIT licence. Block 1 was mined on 9 January.</p>
      <p><b>Hal Finney</b> downloaded it immediately. On 10 January he posted the now-famous message <i>“Running bitcoin”</i>. He found bugs, corresponded with Satoshi, and on <b>12 January 2009</b> received <b>10 BTC</b> from Satoshi in <b>block 170</b>, the first transaction between two people.</p>
      <p>Hal was later diagnosed with ALS. He kept programming, eventually using eye-tracking software, and wrote about Bitcoin’s future until his death in 2014.</p>
      <blockquote>“When Satoshi announced the first release of the software, I grabbed it right away. I think I was the first person besides Satoshi to run bitcoin.”<cite>Hal Finney, “Bitcoin and me”, 2013</cite></blockquote>`,
    links: [['Bitcoin and me (Hal Finney, 2013)', 'https://bitcointalk.org/index.php?topic=155054.0'], ['History of bitcoin', 'https://en.wikipedia.org/wiki/History_of_bitcoin']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'chain', year: 2009, date: 'and every ten minutes since', finale: true,
    title: 'The Chain Grows', who: 'Block after block, forever',
    accent: '#f7931a', accent2: '#ffd9a0', mood: 'hope',
    lines: [],
    details: `
      <p>What you see is a <b>live simulation</b>. Every block is mined in your browser with real double-SHA-256: the miner searches for a nonce that gives the block header a hash starting with 16 zero bits, then links the next block to it. The real network demands about 19 or more leading zero <i>hex digits</i> today, enormously more work, and finds a block every ten minutes on average. Here a block arrives about every ten seconds, and the clock on screen advances ten minutes per block, as on the real chain.</p>
      <p>Block rewards follow Bitcoin’s real schedule: 50 BTC per block, halving every <b>210,000 blocks</b> (about every four years), so that there will never be more than <b>21 million</b> bitcoins. The difficulty adjusts every 2,016 blocks to keep the pace steady, whether there are ten miners or ten million.</p>
      <p>Since 3 January 2009 the real chain has kept growing in the same way, block after block, every ten minutes on average. It has never been stopped or rolled back.</p>
      <blockquote>“It might make sense just to get some in case it catches on.”<cite>Satoshi Nakamoto, January 2009</cite></blockquote>
      <p class="credits">Thank you for travelling through time with us. Press <kbd>←</kbd> to revisit any chapter.</p>`,
    links: [['Explore the real chain (mempool.space)', 'https://mempool.space/'], ['Controlled supply (Bitcoin Wiki)', 'https://en.bitcoin.it/wiki/Controlled_supply']],
  });
})();
