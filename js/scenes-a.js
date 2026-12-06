/* =========================================================================
   scenes-a.js — Chapters: prologue → 1985
   Each chapter: metadata, narration lines, an animated SVG illustration
   (a pure function of time t, in seconds) and long-form "read more" notes.
   ========================================================================= */
(function () {
  'use strict';
  const { el, set, seg, win, ease, clamp, lerp, mix } = U;
  const S = (window.SCENES = window.SCENES || []);

  // ----------------------------------------------------------------------
  S.push({
    id: 'prologue', year: 50, era: 'BC', date: 'Antiquity – 1975',
    title: 'The Key Problem', who: 'From Caesar to Enigma',
    accent: '#e7c27d', accent2: '#8a6cff', mood: 'calm',
    lines: [
      'For thousands of years, secret writing worked the same way: sender and receiver had to share one secret key.',
      'From Caesar’s shifted alphabet to the Enigma machine — whoever stole the key could read everything.',
      'The unsolved riddle: how can two strangers agree on a secret without ever meeting?',
    ],
    art(svg, api) {
      const A = this.accent;
      const wheel = el('g', null, svg);
      const ring = el('g', null, wheel), inner = el('g', null, wheel);
      el('circle', { r: 205, fill: '#151a2e', stroke: A, 'stroke-width': 3 }, ring);
      el('circle', { r: 160, fill: '#1d2440', stroke: mix(A, '#000000', 0.3), 'stroke-width': 2 }, inner);
      el('circle', { r: 112, fill: '#10142a', stroke: A, 'stroke-opacity': 0.4 }, inner);
      const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * Math.PI * 2 - Math.PI / 2;
        el('text', { x: Math.cos(a) * 182, y: Math.sin(a) * 182 + 8, 'text-anchor': 'middle', class: 'mono', 'font-size': 22, fill: A, text: abc[i] }, ring);
        el('text', { x: Math.cos(a) * 136, y: Math.sin(a) * 136 + 7, 'text-anchor': 'middle', class: 'mono', 'font-size': 19, fill: '#cfd6ea', text: abc[i] }, inner);
        el('line', { x1: Math.cos(a + 0.12) * 160, y1: Math.sin(a + 0.12) * 160, x2: Math.cos(a + 0.12) * 205, y2: Math.sin(a + 0.12) * 205, stroke: A, 'stroke-opacity': 0.25 }, ring);
      }
      const shiftLbl = el('text', { y: 10, 'text-anchor': 'middle', class: 'mono', 'font-size': 30, fill: A, text: 'ROT 3' }, wheel);
      const plain = 'ATTACK AT DAWN', cipher = plain.replace(/[A-Z]/g, c => abc[(abc.indexOf(c) + 3) % 26]);
      const msg = el('text', { x: 450, y: 600, 'text-anchor': 'middle', class: 'mono', 'font-size': 40, 'letter-spacing': 6, fill: '#fff' }, svg);
      const msgLbl = K.label(svg, 450, 644, 'plaintext', 'lbl dim');

      // phase 2: key exchange problem
      const p2 = el('g', { opacity: 0 }, svg);
      const alice = K.person(p2, '#ff7a90', 'Alice'); K.tr(alice, 130, 330);
      const bob = K.person(p2, '#4fb4ff', 'Bob'); K.tr(bob, 770, 330);
      const eve = K.person(p2, '#9b8cff', 'Eve', { eye: true }); K.tr(eve, 450, 470);
      el('path', { d: 'M180,320 Q450,170 720,320', fill: 'none', stroke: A, 'stroke-dasharray': '6 10', 'stroke-width': 2, opacity: 0.6 }, p2);
      const key = K.key(p2, A), ghost = K.key(p2, '#9b8cff');
      const q = K.label(p2, 450, 140, '?', 'huge', 'middle', { fill: A });

      return t => {
        const r = seg(t, 1.2, 1.6) * 3 * (360 / 26);
        inner.setAttribute('transform', `rotate(${-r})`);
        set(shiftLbl, { text: 'ROT ' + Math.round(seg(t, 1.2, 1.6) * 3), opacity: seg(t, 0.5, 0.6) });
        const n = Math.floor(seg(t, 3, 2.4, ease.linear) * plain.length);
        set(msg, { text: cipher.slice(0, n) + plain.slice(n) });
        set(msgLbl, { text: n >= plain.length ? 'ciphertext — only readable with the key' : 'plaintext' });
        if (n !== this._n) { if (n > 0 && n <= plain.length) api.sfx('tick'); this._n = n; }
        const ph = seg(t, 7, 1.4);
        K.tr(wheel, lerp(450, 450, ph), lerp(300, 170, ph), lerp(1, 0.36, ph));
        K.op(wheel, 1 - ph * 0.55); K.op(msg, 1 - ph); K.op(msgLbl, 1 - ph);
        K.op(p2, ph);
        // key travelling, periodically
        const k = ((t - 8.2) % 4.2) / 3.2;
        if (t > 8.2 && k <= 1) {
          const [x, y] = K.qb(180, 320, 450, 170, 720, 320, ease.inOut(k));
          K.tr(key, x, y, 1.1, k * 30); K.op(key, 1);
          const gk = clamp((k - 0.5) * 2.2);
          K.tr(ghost, lerp(450, 450, gk), lerp(245, 420, gk), 0.9, 0); K.op(ghost, k > 0.5 ? 1 - gk * 0.3 : 0);
        } else { K.op(key, 0); K.op(ghost, 0); }
        K.op(q, ph * (0.6 + 0.4 * Math.sin(t * 3)));
      };
    },
    details: `
      <p>Every classical cipher — the Caesar shift, Renaissance polyalphabetic ciphers, the one-time pad, the German <b>Enigma</b> and the US standard <b>DES</b> (1977) — is <i>symmetric</i>: the same secret key locks and unlocks the message.</p>
      <p>That creates the <b>key distribution problem</b>. Before you can talk securely, you must already have exchanged a key securely: by courier, diplomatic bag or a codebook. Governments and armies could afford that; ordinary people talking to strangers over a computer network could not.</p>
      <p>Claude Shannon put cryptography on a mathematical footing in 1949, but the key problem remained. By the mid-1970s, with computers being networked, it was the central unsolved riddle of the field.</p>
      <div class="why"><b>Why it matters for Bitcoin:</b> Bitcoin has no couriers and no shared secrets. Anyone can receive money from anyone, without first meeting them. That only works because of what happened next: public-key cryptography.</div>`,
    links: [['Key distribution problem (Wikipedia)', 'https://en.wikipedia.org/wiki/Key_distribution'], ['Caesar cipher', 'https://en.wikipedia.org/wiki/Caesar_cipher'], ['Enigma machine', 'https://en.wikipedia.org/wiki/Enigma_machine']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'dh', year: 1976, date: 'November 1976',
    title: 'New Directions in Cryptography', who: 'Whitfield Diffie & Martin Hellman',
    accent: '#ffb347', accent2: '#3fd0c9', mood: 'calm',
    lines: [
      '“We stand today on the brink of a revolution in cryptography.” So begins the paper that ends the key problem.',
      'Two people mix public values with private secrets — and arrive at the same shared key, even while everyone listens.',
      'Mixing is easy. Un-mixing is practically impossible. Public-key cryptography is born.',
    ],
    art(svg, api) {
      const Y = '#f7d64a', R = '#ef4b67', B = '#3d8bff', O = '#f28c38', G = '#5fc46a', F = '#b07a4e';
      el('rect', { x: 0, y: 330, width: 900, height: 70, fill: '#ffffff', opacity: 0.035 }, svg);
      const chan = K.label(svg, 450, 322, 'public channel — everyone can see', 'lbl dim');
      const alice = K.person(svg, '#ff7a90', 'Alice'); K.tr(alice, 90, 190);
      const bob = K.person(svg, '#4fb4ff', 'Bob'); K.tr(bob, 810, 190);
      const eve = K.person(svg, '#9b8cff', 'Eve', { eye: true }); K.tr(eve, 450, 520);
      const blob = (c, r = 30) => { const g = el('g', null, svg); el('circle', { r, fill: c, filter: 'url(#glow)' }, g); el('circle', { cx: -r * 0.3, cy: -r * 0.3, r: r * 0.28, fill: '#fff', opacity: 0.35 }, g); return g; };
      const recolor = (g, c) => g.firstChild.setAttribute('fill', c);
      const pub = blob(Y, 34), pubL = K.label(svg, 450, 50, 'public colour (everyone knows it)', 'lbl');
      const aS = blob(R, 24), bS = blob(B, 24);
      const aSL = K.label(svg, 90, 400, 'secret', 'lbl small'), bSL = K.label(svg, 810, 400, 'secret', 'lbl small');
      const aPot = blob(Y), bPot = blob(Y);
      const aDrop = blob(R, 18), bDrop = blob(B, 18), aDrop2 = blob(R, 18), bDrop2 = blob(B, 18);
      const aFinal = blob(G), bFinal = blob(O);
      const eveL = K.label(svg, 450, 650, 'sees both mixes — but cannot un-mix them', 'lbl dim');
      const shared = K.label(svg, 450, 470, '= same shared secret ✓', 'lbl accent');
      const math = K.label(svg, 450, 290, '', 'mono small dim');
      const P = { aS: [90, 360], bS: [810, 360], aPot: [290, 190], bPot: [610, 190], aF: [290, 470], bF: [610, 470] };

      return t => {
        K.pop(pub, 450, 100, seg(t, 0.4, 0.6)); K.op(pubL, seg(t, 0.6, 0.5));
        // copies of the public colour to both pots
        const c = seg(t, 1.2, 1.1);
        K.tr(aPot, lerp(450, P.aPot[0], c), lerp(100, P.aPot[1], c), 1); K.op(aPot, t > 1.2 ? 1 : 0);
        K.tr(bPot, lerp(450, P.bPot[0], c), lerp(100, P.bPot[1], c), 1); K.op(bPot, t > 1.2 ? 1 : 0);
        // secrets appear
        K.pop(aS, P.aS[0], P.aS[1], seg(t, 2.2, 0.5)); K.pop(bS, P.bS[0], P.bS[1], seg(t, 2.3, 0.5));
        K.op(aSL, seg(t, 2.5, 0.4)); K.op(bSL, seg(t, 2.6, 0.4));
        // drop of secret goes into own pot
        const d = seg(t, 3.0, 0.9);
        K.tr(aDrop, lerp(P.aS[0], P.aPot[0], d), lerp(P.aS[1], P.aPot[1], d), 1); K.op(aDrop, d > 0 && d < 1 ? 1 : 0);
        K.tr(bDrop, lerp(P.bS[0], P.bPot[0], d), lerp(P.bS[1], P.bPot[1], d), 1); K.op(bDrop, d > 0 && d < 1 ? 1 : 0);
        recolor(aPot, d >= 1 ? O : Y); recolor(bPot, d >= 1 ? G : Y);
        // swap across the public channel
        const s = seg(t, 4.6, 2.0);
        const [ax, ay] = K.qb(P.aPot[0], P.aPot[1], 450, 420, P.bF[0], P.bF[1], s);
        const [bx, by] = K.qb(P.bPot[0], P.bPot[1], 450, 420, P.aF[0], P.aF[1], s);
        K.tr(aPot, t > 4.6 ? ax : (t > 1.2 ? lerp(450, P.aPot[0], c) : 450), t > 4.6 ? ay : (t > 1.2 ? lerp(100, P.aPot[1], c) : 100), 1);
        K.tr(bPot, t > 4.6 ? bx : (t > 1.2 ? lerp(450, P.bPot[0], c) : 450), t > 4.6 ? by : (t > 1.2 ? lerp(100, P.bPot[1], c) : 100), 1);
        K.op(eveL, win(t, 5.2, 11.5)); K.op(chan, 0.4 + 0.6 * win(t, 4.4, 7.2));
        set(math, { text: s > 0 && s < 1 ? 'Alice sends  gᵃ mod p      Bob sends  gᵇ mod p' : '' });
        K.op(math, win(t, 4.7, 6.9));
        // final mixing
        const f = seg(t, 7.2, 0.9);
        K.tr(aDrop2, lerp(P.aS[0], P.aF[0], f), lerp(P.aS[1], P.aF[1], f), 1); K.op(aDrop2, f > 0 && f < 1 ? 1 : 0);
        K.tr(bDrop2, lerp(P.bS[0], P.bF[0], f), lerp(P.bS[1], P.bF[1], f), 1); K.op(bDrop2, f > 0 && f < 1 ? 1 : 0);
        const done = f >= 1;
        K.op(aPot, t > 1.2 && !done ? 1 : 0); K.op(bPot, t > 1.2 && !done ? 1 : 0);
        recolor(aFinal, F); recolor(bFinal, F);
        const pulse = 1 + 0.06 * Math.sin(t * 4);
        K.tr(aFinal, P.aF[0], P.aF[1], done ? pulse * 1.2 : 0); K.op(aFinal, done ? 1 : 0);
        K.tr(bFinal, P.bF[0], P.bF[1], done ? pulse * 1.2 : 0); K.op(bFinal, done ? 1 : 0);
        K.op(shared, seg(t, 8.4, 0.6));
        if (done && !this._c) { this._c = 1; api.sfx('chime'); }
      };
    },
    details: `
      <p>In November 1976 Whitfield Diffie and Martin Hellman of Stanford published <i>“New Directions in Cryptography”</i>. Building on ideas from Ralph Merkle, they showed how two parties can agree on a shared secret over a completely public channel: the <b>Diffie–Hellman key exchange</b>.</p>
      <p>Each side picks a private number <code>a</code> or <code>b</code> and publishes <code>g<sup>a</sup> mod p</code> or <code>g<sup>b</sup> mod p</code>. Both can then compute <code>g<sup>ab</sup> mod p</code>, but an eavesdropper who only sees the public values would have to solve the <b>discrete logarithm problem</b>, which is infeasible for large numbers. The paint analogy on screen is the classic illustration: mixing colours is easy, separating them is not.</p>
      <p>The paper also described the concept of <b>digital signatures</b>: proof of authorship that anyone can verify but only the key holder can create.</p>
      <blockquote>“We stand today on the brink of a revolution in cryptography.”<cite>Diffie &amp; Hellman, 1976</cite></blockquote>
      <p><small>Secret history: at Britain’s GCHQ, James Ellis, Clifford Cocks and Malcolm Williamson had found equivalent ideas in 1970–74, but the work stayed classified until 1997. Diffie and Hellman received the Turing Award in 2015.</small></p>
      <div class="why"><b>Why it matters for Bitcoin:</b> Every bitcoin address is controlled by a private key and verified with a public key. The idea that you can prove ownership publicly without revealing your secret starts here.</div>`,
    links: [['Diffie–Hellman key exchange', 'https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange'], ['The paper (PDF, Stanford)', 'https://ee.stanford.edu/~hellman/publications/24.pdf']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'rsa', year: 1977, date: 'April – August 1977',
    title: 'RSA', who: 'Ron Rivest, Adi Shamir & Leonard Adleman · MIT',
    accent: '#ff8a3d', accent2: '#ffd166', mood: 'calm',
    lines: [
      'Three MIT researchers turn the idea into a working system, built on a simple fact: multiplying primes is easy, factoring the result is brutally hard.',
      'Bob hands out open padlocks to the world. Anyone can snap one shut — only Bob’s private key opens it.',
      'The same keys can also sign: the first practical digital signatures.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const bob = K.person(svg, '#4fb4ff', 'Bob'); K.tr(bob, 790, 330);
      const alice = K.person(svg, '#ff7a90', 'Alice'); K.tr(alice, 100, 330);
      const pkey = K.key(svg, A2); const pkL = K.label(svg, 790, 260, 'private key', 'lbl small accent2');
      const locks = [[230, 90], [360, 70], [490, 95], [300, 175], [430, 170], [560, 160]].map(([x, y], i) => ({ x, y, l: K.padlock(svg, A) }));
      const pubL = K.label(svg, 400, 230, 'public key = open padlocks, free for anyone', 'lbl dim');
      // treasure box
      const box = el('g', null, svg);
      el('rect', { x: -60, y: -34, width: 120, height: 68, rx: 8, fill: '#6b4a2e' }, box);
      el('rect', { x: -60, y: -34, width: 120, height: 18, rx: 6, fill: '#8a613d' }, box);
      el('rect', { x: -6, y: -34, width: 12, height: 68, fill: '#c9a227' }, box);
      const note = el('g', null, svg);
      el('rect', { x: -70, y: -18, width: 140, height: 36, rx: 4, fill: '#f4ecd8' }, note);
      el('text', { y: 7, 'text-anchor': 'middle', class: 'mono', 'font-size': 16, fill: '#222', text: 'MEET AT NOON' }, note);
      const math = el('g', null, svg);
      el('rect', { x: 150, y: 548, width: 600, height: 118, rx: 12, fill: '#0c1022', stroke: A, 'stroke-opacity': 0.4 }, math);
      const ml = [
        ['p = 61,  q = 53   →   n = p·q = 3233', '#cfd6ea'],
        ['public  e = 17          private  d = 2753', A2],
        ['encrypt  65¹⁷ mod 3233 = 2790', '#cfd6ea'],
        ['decrypt  2790²⁷⁵³ mod 3233 = 65  ✓', A],
      ].map(([s, c], i) => el('text', { x: 175, y: 578 + i * 25, class: 'mono', 'font-size': 18, fill: c, text: s }, math));
      const big = el('text', { x: 450, y: 34, 'text-anchor': 'middle', class: 'mono', 'font-size': 22, fill: A, text: 'c = mᵉ mod n          m = cᵈ mod n' }, svg);

      return t => {
        K.op(big, seg(t, 0.3, 0.8));
        // padlocks fly out of Bob
        locks.forEach((o, i) => {
          const p = seg(t, 0.8 + i * 0.18, 0.9);
          K.tr(o.l.g, lerp(790, o.x, p), lerp(330, o.y, p), lerp(0.3, 0.9, p)); K.op(o.l.g, p > 0 ? 1 : 0); o.l.setOpen(1);
        });
        K.op(pubL, seg(t, 2.2, 0.6));
        K.tr(pkey, 790, 290 - 6 * Math.sin(t * 2), 1, -20); K.op(pkL, seg(t, 1.2, 0.5));
        // Alice takes the first padlock
        const L = locks[0].l, take = seg(t, 3.0, 1.0);
        const bx = 300 + seg(t, 5.6, 2.2) * 330, by = 450;
        K.pop(box, bx, by, seg(t, 2.8, 0.5));
        const nIn = seg(t, 3.2, 0.8);
        K.tr(note, lerp(110, bx, nIn), lerp(420, by, nIn) + (t > 8.7 ? -seg(t, 8.7, 0.7) * 70 : 0), lerp(1, 0.4, nIn) + seg(t, 8.7, 0.7) * 0.8);
        K.op(note, t < 4 ? 1 : (t > 8.7 ? 1 : 0));
        if (t > 3) {
          const lx = lerp(locks[0].x, bx, take), ly = lerp(locks[0].y, by + 30, take);
          K.tr(L.g, lx, ly, 0.9);
          const shut = seg(t, 4.3, 0.35, ease.in);
          const open = seg(t, 8.2, 0.4);
          L.setOpen(1 - shut + open);
          if (shut >= 1 && !this._s) { this._s = 1; api.sfx('thump'); }
        }
        // Bob's key travels to the lock
        const k = seg(t, 7.6, 0.6);
        if (t > 7.6) K.tr(pkey, lerp(790, bx + 40, k), lerp(290, by + 34, k), 0.8, -20);
        if (t > 8.7 && !this._o) { this._o = 1; api.sfx('chime'); }
        ml.forEach((n, i) => K.op(n, seg(t, 9.4 + i * 0.6, 0.5)));
        K.op(math, seg(t, 9.2, 0.4));
      };
    },
    details: `
      <p>Diffie and Hellman had described public-key cryptography but not a full system for encryption and signatures. In April 1977, after a night of thinking, Ron Rivest found a construction; with Adi Shamir and Leonard Adleman it became <b>RSA</b>.</p>
      <p>Pick two large primes <code>p</code> and <code>q</code>, publish their product <code>n</code> and an exponent <code>e</code>. Encrypting is <code>c = m<sup>e</sup> mod n</code>. Decrypting needs <code>d</code>, which can only be computed if you know the factors of <code>n</code>. Multiplying two 1000-bit primes takes microseconds; factoring the product is beyond every computer on Earth.</p>
      <p>Martin Gardner announced it in <i>Scientific American</i> in August 1977 with a challenge: a message encrypted with a 129-digit key. It was only cracked in 1994, by 600 volunteers coordinating over the Internet. The plaintext was “The Magic Words are Squeamish Ossifrage.”</p>
      <p>RSA was patented in the US until September 2000, and strong cryptography was legally classed as a munition. Cypherpunks later printed RSA as three lines of Perl on T-shirts to protest export controls.</p>
      <div class="why"><b>Why it matters for Bitcoin:</b> RSA made public-key encryption and digital signatures practical. Bitcoin uses elliptic-curve signatures instead (smaller keys, same idea), but the model is RSA’s: a public key anyone can verify against, a private key only the owner holds.</div>`,
    links: [['RSA (cryptosystem)', 'https://en.wikipedia.org/wiki/RSA_(cryptosystem)'], ['The RSA paper (1978)', 'https://people.csail.mit.edu/rivest/Rsapaper.pdf']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'merkle', year: 1979, date: '1979',
    title: 'Merkle Trees', who: 'Ralph Merkle · Stanford',
    accent: '#7ee081', accent2: '#ffd166', mood: 'calm',
    lines: [
      'Ralph Merkle, the student whose ideas inspired Diffie and Hellman, patents a way to fingerprint huge sets of data.',
      'Hash pairs of items together, then pairs of those hashes, until a single root remains. Change any leaf and the root changes.',
      'To prove one item is in the set, you only need a handful of hashes — not the whole set.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const names = 'ABCDEFGH'.split('');
      let level = names.map(n => ({ h: U.sha256('Tx ' + n), label: 'Tx ' + n }));
      const levels = [level];
      while (level.length > 1) {
        const nx = []; for (let i = 0; i < level.length; i += 2) nx.push({ h: U.sha256(level[i].h + level[i + 1].h), label: '' });
        levels.push(nx); level = nx;
      }
      const Ys = [600, 450, 300, 140];
      const pos = levels.map((lv, d) => lv.map((_, i) => { const span = 900 / lv.length; return [span * (i + 0.5), Ys[d]]; }));
      const lines = [], nodes = [];
      for (let d = 1; d < levels.length; d++) levels[d].forEach((_, i) => {
        [0, 1].forEach(k => {
          const [x1, y1] = pos[d - 1][i * 2 + k], [x2, y2] = pos[d][i];
          lines.push({ d, n: K.drawable(svg, `M${x1},${y1 - 24} C${x1},${(y1 + y2) / 2} ${x2},${(y1 + y2) / 2} ${x2},${y2 + 24}`, { stroke: A, 'stroke-width': 2.5, opacity: 0.6 }), from: [d - 1, i * 2 + k], to: [d, i] });
        });
      });
      levels.forEach((lv, d) => lv.forEach((nd, i) => {
        const g = el('g', null, svg), w = d === 3 ? 230 : d === 0 ? 100 : 150;
        const r = el('rect', { x: -w / 2, y: -24, width: w, height: 48, rx: 10, fill: '#0f1a18', stroke: A, 'stroke-width': 2 }, g);
        if (d === 0) el('text', { y: -3, 'text-anchor': 'middle', class: 'lbl small', text: nd.label }, g);
        el('text', { y: d === 0 ? 15 : 7, 'text-anchor': 'middle', class: 'mono', 'font-size': d === 0 ? 12 : 15, fill: d === 3 ? A : '#cfd6ea', text: nd.h.slice(0, d === 3 ? 16 : d === 0 ? 8 : 12) + '…' }, g);
        nodes.push({ d, i, g, r, x: pos[d][i][0], y: pos[d][i][1] });
      }));
      const rootL = K.label(svg, 450, 92, 'MERKLE ROOT', 'lbl accent wide');
      const proofL = K.label(svg, 450, 660, 'Proof that Tx C is included: Tx D + hash(A,B) + hash(E…H) → 3 hashes instead of 8', 'lbl small');
      const root = nodes.find(n => n.d === 3);
      const path = [[0, 2], [1, 1], [2, 0], [3, 0]], sib = [[0, 3], [1, 0], [2, 1]];

      return t => {
        nodes.forEach(n => {
          const st = n.d === 0 ? 0.3 + n.i * 0.15 : 1.6 + (n.d - 1) * 1.5 + n.i * 0.12 + 0.6;
          K.pop(n.g, n.x, n.y, seg(t, st, 0.5));
        });
        lines.forEach(l => K.draw(l.n, seg(t, 1.6 + (l.d - 1) * 1.5, 0.8)));
        K.op(rootL, seg(t, 5.2, 0.6));
        root.r.setAttribute('filter', t > 5.2 ? 'url(#glow)' : '');
        // proof highlighting (loops)
        const pt = t - 7;
        const on = pt > 0;
        nodes.forEach(n => {
          const isP = path.findIndex(([d, i]) => d === n.d && i === n.i), isS = sib.findIndex(([d, i]) => d === n.d && i === n.i);
          let stroke = A, fill = '#0f1a18';
          if (on && isP >= 0 && pt > isP * 0.8) { stroke = A2; fill = '#2a2410'; }
          if (on && isS >= 0 && pt > isS * 0.8 + 0.4) { stroke = '#59b7ff'; fill = '#0d1c2e'; }
          set(n.r, { stroke, fill });
        });
        lines.forEach(l => {
          const hot = on && path.some(([d, i]) => d === l.to[0] && i === l.to[1]) && pt > l.to[0] * 0.8;
          set(l.n, { stroke: hot ? A2 : A, 'stroke-width': hot ? 4 : 2.5 });
        });
        K.op(proofL, seg(t, 9.6, 0.6));
      };
    },
    details: `
      <p><b>Ralph Merkle</b> was the Berkeley student whose 1974 class project on “puzzles” anticipated public-key key exchange. In his 1979 Stanford PhD thesis and patent (US 4,309,569) he introduced <b>hash trees</b>, now universally called <b>Merkle trees</b>.</p>
      <p>Each leaf is a hash of one piece of data. Every parent is the hash of its two children. The single <b>Merkle root</b> at the top commits to everything below it: alter one byte in one leaf, and the root changes completely.</p>
      <p>The magic is in the <b>proof</b>: to show that one item is part of a set of <i>n</i> items, you only need about log₂(n) sibling hashes. For a block with 4,000 transactions that is about 12 hashes instead of 4,000.</p>
      <div class="why"><b>Why it matters for Bitcoin:</b> Every Bitcoin block header contains the Merkle root of its transactions. Light wallets use Merkle proofs (“Simplified Payment Verification”, section 8 of the whitepaper) to check a payment without downloading every block. The whitepaper cites Merkle directly.</div>`,
    links: [['Merkle tree', 'https://en.wikipedia.org/wiki/Merkle_tree'], ['Ralph Merkle', 'https://en.wikipedia.org/wiki/Ralph_Merkle']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'chaum', year: 1982, date: '1982 – 1985',
    title: 'Blind Signatures', who: 'David Chaum · the godfather of digital cash',
    accent: '#ff5fa2', accent2: '#55e0ff', mood: 'calm',
    lines: [
      'David Chaum asks a radical question: can money be digital and still be as private as cash?',
      'His answer is the blind signature. The bank signs a coin hidden inside an envelope, so it vouches for it without ever seeing its serial number.',
      'When the coin is spent, the bank can verify it is genuine — but cannot tell who spent it.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const user = K.person(svg, '#ff7a90', 'You'); K.tr(user, 90, 290);
      const bank = K.bank(svg, '#5a6ea8', 190); K.tr(bank, 700, 200);
      K.label(svg, 700, 330, 'BANK', 'lbl wide');
      const shop = el('g', null, svg);
      el('path', { d: 'M-70,-20 H70 V60 H-70 Z', fill: '#3a3f63' }, shop);
      el('path', { d: 'M-80,-20 L-60,-55 H60 L80,-20 Z', fill: A }, shop);
      for (let i = 0; i < 4; i++) el('path', { d: `M${-60 + i * 40},-55 h20 l-6,35 h-20 z`, fill: '#fff', opacity: 0.25 }, shop);
      el('rect', { x: -22, y: 10, width: 44, height: 50, fill: '#1c2040' }, shop);
      K.label(shop, 0, 92, 'Shop', 'lbl');
      K.tr(shop, 780, 540);
      const note = el('g', null, svg);
      el('rect', { x: -70, y: -40, width: 140, height: 80, rx: 6, fill: '#d8f5e2' }, note);
      el('rect', { x: -62, y: -32, width: 124, height: 64, rx: 4, fill: 'none', stroke: '#2f8a57', 'stroke-width': 2 }, note);
      el('text', { x: -52, y: -6, class: 'mono', 'font-size': 20, fill: '#2f8a57', text: '$1' }, note);
      el('text', { x: 0, y: 22, 'text-anchor': 'middle', class: 'mono', 'font-size': 14, fill: '#1d4d33', text: '№ 8F3A-21C9' }, note);
      const sig = el('g', { opacity: 0 }, note);
      el('circle', { cx: 38, cy: -10, r: 20, fill: 'none', stroke: '#d63a52', 'stroke-width': 3 }, sig);
      el('text', { x: 38, y: -4, 'text-anchor': 'middle', class: 'mono', 'font-size': 16, fill: '#d63a52', text: '✓' }, sig);
      const env = K.envelope(svg, '#6a5a8c', 160, 104);
      const carbon = K.label(env.g, 0, 44, 'carbon-lined envelope', 'lbl tiny');
      const envSig = el('g', { opacity: 0 }, env.g);
      el('circle', { cx: 38, cy: -10, r: 22, fill: 'none', stroke: '#ff5f7a', 'stroke-width': 4 }, envSig);
      el('text', { x: 38, y: -3, 'text-anchor': 'middle', class: 'mono', 'font-size': 18, fill: '#ff5f7a', text: '✓' }, envSig);
      const stamp = el('g', null, svg);
      el('rect', { x: -14, y: -80, width: 28, height: 60, rx: 6, fill: '#8a6a4a' }, stamp);
      el('rect', { x: -32, y: -24, width: 64, height: 22, rx: 4, fill: '#ff5f7a' }, stamp);
      const steps = ['1 · Hide the coin in a carbon-lined envelope', '2 · The bank signs — blindly', '3 · Unwrap: the signature is on the coin', '4 · Spend it: valid, yet untraceable'];
      const stepT = [0.8, 4.4, 8.0, 10.6];
      const stepL = K.label(svg, 450, 650, '', 'lbl accent');
      const verify = el('path', { d: 'M780,470 Q760,380 720,330', stroke: A2, 'stroke-width': 3, 'stroke-dasharray': '6 8', fill: 'none' }, svg);
      const vL = K.label(svg, 830, 420, 'valid ✓  ·  who? unknown', 'lbl small accent2', 'middle');

      return t => {
        let si = 0; stepT.forEach((s, i) => { if (t >= s) si = i; }); set(stepL, { text: steps[si] }); K.op(stepL, seg(t, 0.8, 0.5));
        // note appears and slides into envelope
        const home = [250, 300];
        const go = seg(t, 2.8, 1.4), back = seg(t, 6.3, 1.4);
        const ex = home[0] + (go - back) * (560 - home[0]);
        const ey = home[1] + (go - back) * (330 - home[1]);
        K.pop(env.g, ex, ey, seg(t, 1.4, 0.5));
        const inEnv = seg(t, 1.8, 0.7), out = seg(t, 8.2, 0.8), spend = seg(t, 9.6, 1.4);
        env.setFlap(t < 7.9 ? 1 - seg(t, 2.3, 0.3) : seg(t, 7.9, 0.4));
        K.op(carbon, win(t, 1.5, 3.2));
        let nx = home[0], ny = lerp(170, home[1], inEnv), ns = lerp(1, 0.85, inEnv);
        if (t > 8.2) { nx = home[0]; ny = home[1] - out * 140; ns = 0.85 + out * 0.15; }
        if (t > 9.6) { nx = lerp(home[0], 780, spend); ny = lerp(160, 470, spend); ns = 1 - spend * 0.4; }
        K.tr(note, nx, ny, ns);
        K.op(note, t < 0.6 ? seg(t, 0.4, 0.4) : (t > 2.5 && t < 8.2) ? 0 : 1);
        // stamping
        const sd = seg(t, 4.6, 0.4, ease.in) - seg(t, 5.2, 0.5);
        K.tr(stamp, 560, lerp(120, 300, sd)); K.op(stamp, win(t, 4.3, 6.0));
        if (t > 5.0 && !this._st) { this._st = 1; api.sfx('thump'); }
        K.op(envSig, t > 5.0 && t < 8.2 ? 1 : 0);
        K.op(sig, t > 8.2 ? 1 : 0);
        K.op(env.g, t > 9.4 ? 1 - seg(t, 9.4, 0.5) : (t > 1.4 ? 1 : seg(t, 1.4, 0.5)));
        K.op(verify, seg(t, 11.2, 0.5)); K.op(vL, seg(t, 11.5, 0.5));
        verify.setAttribute('stroke-dashoffset', -t * 20);
      };
    },
    details: `
      <p><b>David Chaum</b> is the father of digital privacy. His 1981 paper on <b>mix networks</b> laid the foundation for anonymous communication (and, decades later, Tor). His 1982 Berkeley dissertation even described a system for a ledger maintained by mutually distrusting parties, strikingly close to a blockchain. He also founded the IACR, cryptography’s main academic body.</p>
      <p>In <i>“Blind Signatures for Untraceable Payments”</i> (Crypto ’82) he showed how a bank can sign a digital coin without seeing it. The user “blinds” the coin with a random factor, the bank signs it, and the user removes the blinding factor. What remains is a valid bank signature on a serial number the bank never saw. When the coin comes back, the bank can check it is genuine and not already spent, but cannot link it to the withdrawal.</p>
      <blockquote>“The foundation is being laid for a dossier society, in which computers could be used to infer individuals’ life-styles, habits, whereabouts, and associations.”<cite>David Chaum, “Security without Identification”, 1985</cite></blockquote>
      <div class="why"><b>Why it matters for Bitcoin:</b> Chaum proved that cryptographic e-cash was possible and inspired the cypherpunks. But his system still needed a bank, a trusted central issuer that could be shut down. Removing that trusted party became the holy grail.</div>`,
    links: [['Blind signature', 'https://en.wikipedia.org/wiki/Blind_signature'], ['David Chaum', 'https://en.wikipedia.org/wiki/David_Chaum'], ['Security without Identification (1985)', 'https://dl.acm.org/doi/10.1145/4372.4373']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'ecc', year: 1985, date: '1985',
    title: 'Elliptic Curve Cryptography', who: 'Neal Koblitz & Victor Miller · independently',
    accent: '#3ef0ff', accent2: '#ff4fd8', mood: 'calm',
    lines: [
      'Two mathematicians independently propose a new trapdoor: points on an elliptic curve.',
      'Drawing a line through two points gives a third. Repeat it a secret number of times and you land somewhere that looks random.',
      'Easy to compute forward, practically impossible to reverse, with keys far smaller than RSA’s. Bitcoin will choose the curve y² = x³ + 7.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const p1 = el('g', null, svg), p2 = el('g', { opacity: 0 }, svg);
      // ---- phase 1: curve over the reals
      const X = x => 330 + x * 120, Y = y => 340 - y * 42;
      el('line', { x1: 40, y1: Y(0), x2: 880, y2: Y(0), stroke: '#fff', 'stroke-opacity': 0.15 }, p1);
      el('line', { x1: X(0), y1: 20, x2: X(0), y2: 660, stroke: '#fff', 'stroke-opacity': 0.15 }, p1);
      const xr = Math.cbrt(-7), xm = 3.75, pts = [];
      for (let i = 0; i <= 160; i++) { const x = xm - (xm - xr) * Math.pow(i / 160, 1); pts.push([x, -Math.sqrt(Math.max(0, x * x * x + 7))]); }
      for (let i = 160; i >= 0; i--) { const x = xm - (xm - xr) * Math.pow(i / 160, 1); pts.push([x, Math.sqrt(Math.max(0, x * x * x + 7))]); }
      const curve = K.drawable(p1, 'M' + pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' L'), { stroke: A, 'stroke-width': 4, filter: 'url(#glow)' });
      const eq = el('text', { x: 40, y: 60, class: 'mono', 'font-size': 34, fill: A, text: 'y² = x³ + 7' }, p1);
      const f = x => Math.sqrt(x * x * x + 7);
      const x1 = -1.6, y1 = f(x1), x2 = 0.4, y2 = f(x2), m = (y2 - y1) / (x2 - x1);
      const x3 = m * m - x1 - x2, y3 = y1 + m * (x3 - x1);
      const line = K.drawable(p1, `M${X(-2.4)},${Y(y1 + m * (-2.4 - x1))} L${X(2.6)},${Y(y1 + m * (2.6 - x1))}`, { stroke: '#fff', 'stroke-width': 2, opacity: 0.7 });
      const refl = K.drawable(p1, `M${X(x3)},${Y(y3)} L${X(x3)},${Y(-y3)}`, { stroke: A2, 'stroke-width': 2, 'stroke-dasharray': '1 1', opacity: 0.9 });
      const dot = (x, y, c, lab, dx = 14, dy = -12, hollow) => {
        const g = el('g', null, p1);
        el('circle', { r: 9, fill: hollow ? 'none' : c, stroke: c, 'stroke-width': 3, filter: 'url(#glow)' }, g);
        el('text', { x: dx, y: dy, class: 'lbl', fill: c, text: lab }, g);
        K.tr(g, X(x), Y(y)); return g;
      };
      const P = dot(x1, y1, '#fff', 'P', -26, -14), Q = dot(x2, y2, '#fff', 'Q', -8, -18), R3 = dot(x3, y3, '#fff', '', 0, 0, true), R = dot(x3, -y3, A2, 'P + Q', 16, 6);
      // ---- phase 2: finite field cloud
      const p = 97, cloud = [];
      for (let x = 0; x < p; x++) for (let y = 0; y < p; y++) if ((y * y - (x * x * x + 7)) % p === 0) cloud.push([x, y]);
      const FX = x => 170 + x * 6.2, FY = y => 640 - y * 6.2;
      el('rect', { x: 160, y: 30, width: 620, height: 620, rx: 8, fill: 'none', stroke: '#fff', 'stroke-opacity': 0.1 }, p2);
      cloud.forEach(([x, y]) => el('circle', { cx: FX(x), cy: FY(y), r: 3.2, fill: A, opacity: 0.55 }, p2));
      const inv = a => { a = ((a % p) + p) % p; let r = 1, e = p - 2, b = a; while (e) { if (e & 1) r = r * b % p; b = b * b % p; e >>= 1; } return r; };
      const add = (P1, P2) => {
        if (!P1) return P2; if (!P2) return P1;
        if (P1[0] === P2[0] && (P1[1] + P2[1]) % p === 0) return null;
        const l = P1[0] === P2[0] ? (3 * P1[0] * P1[0] * inv(2 * P1[1])) % p : ((P2[1] - P1[1] + p) * inv(P2[0] - P1[0])) % p;
        const x = ((l * l - P1[0] - P2[0]) % p + 2 * p) % p; return [x, ((l * (P1[0] - x) - P1[1]) % p + p) % p];
      };
      let best = null, bestN = 0;
      cloud.slice(0, 30).forEach(g => { let n = 1, c = g; while (c && n < 300) { c = add(c, g); n++; } if (n > bestN) { bestN = n; best = g; } });
      const G = best, mult = [G]; for (let i = 1; i < 40; i++) mult.push(add(mult[i - 1], G));
      const hops = el('g', null, p2), hop = [];
      for (let i = 1; i < mult.length; i++) if (mult[i] && mult[i - 1]) hop.push(el('line', { x1: FX(mult[i - 1][0]), y1: FY(mult[i - 1][1]), x2: FX(mult[i][0]), y2: FY(mult[i][1]), stroke: A2, 'stroke-width': 2, opacity: 0 }, hops));
      const cur = el('circle', { r: 10, fill: A2, filter: 'url(#glow)' }, p2);
      const gl = el('g', null, p2); el('circle', { r: 9, fill: '#fff' }, gl); el('text', { x: 12, y: -10, class: 'lbl', text: 'G' }, gl); K.tr(gl, FX(G[0]), FY(G[1]));
      const kl = el('text', { x: 800, y: 80, class: 'mono', 'font-size': 26, fill: A2, 'text-anchor': 'middle' }, p2);
      K.label(p2, 800, 116, 'k × G', 'lbl small');
      K.label(p2, 470, 676, 'same curve over a finite field (mod 97): forward is easy, backward is a guessing game', 'lbl small dim');

      return t => {
        K.draw(curve, seg(t, 0.4, 2.2)); K.op(eq, seg(t, 0.6, 0.8));
        K.pop(P, X(x1), Y(y1), seg(t, 2.8, 0.4)); K.pop(Q, X(x2), Y(y2), seg(t, 3.2, 0.4));
        K.draw(line, seg(t, 3.8, 1.0)); K.pop(R3, X(x3), Y(y3), seg(t, 4.8, 0.4));
        K.draw(refl, seg(t, 5.3, 0.7)); K.pop(R, X(x3), Y(-y3), seg(t, 6.0, 0.5));
        const ph = seg(t, 8.2, 1.0);
        K.op(p1, 1 - ph); K.op(p2, ph);
        if (t > 8.5) {
          const k = Math.min(hop.length, Math.floor((t - 9) / 0.32) % (hop.length + 8));
          hop.forEach((h, i) => h.setAttribute('opacity', i < k ? (0.15 + 0.6 * (i / Math.max(1, k))) : 0));
          const c = mult[Math.min(k, mult.length - 1)] || G;
          set(cur, { cx: FX(c[0]), cy: FY(c[1]) });
          set(kl, { text: 'k = ' + (k + 1) });
          if (k !== this._k) { this._k = k; if (k > 0 && k <= hop.length) api.sfx('blip'); }
        }
      };
    },
    details: `
      <p>In 1985 <b>Neal Koblitz</b> (University of Washington) and <b>Victor Miller</b> (IBM) independently proposed using the group of points on an <b>elliptic curve</b> over a finite field for cryptography.</p>
      <p>“Adding” two points means drawing a line through them, finding where it hits the curve a third time and reflecting that point. Adding a point <code>G</code> to itself <code>k</code> times gives <code>K = k·G</code>. Computing <code>K</code> from <code>k</code> is fast, but recovering <code>k</code> from <code>K</code> (the elliptic-curve discrete logarithm problem) has no known shortcut.</p>
      <p>Because there is no shortcut like the ones that attack RSA, much smaller keys suffice: a 256-bit elliptic-curve key is roughly as strong as a 3072-bit RSA key. The ECDSA signature scheme was standardised in the late 1990s.</p>
      <div class="why"><b>Why it matters for Bitcoin:</b> Bitcoin uses ECDSA (and since 2021 also Schnorr signatures) over the curve <b>secp256k1</b>: <code>y² = x³ + 7</code> over a 256-bit prime field. Your private key is a random number <code>k</code>, your public key is <code>k·G</code>. The cloud of dots on screen is that same equation over a tiny field.</div>`,
    links: [['Elliptic-curve cryptography', 'https://en.wikipedia.org/wiki/Elliptic-curve_cryptography'], ['secp256k1 (Bitcoin Wiki)', 'https://en.bitcoin.it/wiki/Secp256k1']],
  });
})();
