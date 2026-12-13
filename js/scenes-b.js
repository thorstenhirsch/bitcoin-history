/* =========================================================================
   scenes-b.js — Chapters: 1988 → 1994
   ========================================================================= */
(function () {
  'use strict';
  const { el, set, seg, win, ease, clamp, lerp, mix, rng } = U;
  const S = window.SCENES;

  // ----------------------------------------------------------------------
  S.push({
    id: 'may', year: 1988, date: 'September 1988',
    title: 'The Crypto Anarchist Manifesto', who: 'Timothy C. May',
    accent: '#c86bff', accent2: '#ff5f7a', mood: 'calm',
    lines: [
      'A retired Intel physicist hands out a one-page text at a cryptography conference in Santa Barbara.',
      'Tim May predicts that cryptography will let people trade and talk anonymously \u2014 and that nations will not be able to stop it.',
      'The manifesto becomes the founding vision of a movement that does not even have a name yet.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const ghost = el('g', { opacity: 0 }, svg);
      const grad = el('linearGradient', { id: 'gh', x1: 0, y1: 0, x2: 0, y2: 1 }, svg.querySelector('defs'));
      el('stop', { offset: 0, 'stop-color': A, 'stop-opacity': 0.5 }, grad); el('stop', { offset: 1, 'stop-color': A, 'stop-opacity': 0 }, grad);
      el('path', { d: 'M0,-210 C120,-210 160,-90 160,20 L160,220 L118,185 L80,222 L40,185 L0,222 L-40,185 L-80,222 L-118,185 L-160,220 L-160,20 C-160,-90 -120,-210 0,-210Z', fill: 'url(#gh)', filter: 'url(#softglow)' }, ghost);
      el('ellipse', { cx: -48, cy: -70, rx: 17, ry: 24, fill: '#fff', opacity: 0.85, filter: 'url(#glow)' }, ghost);
      el('ellipse', { cx: 48, cy: -70, rx: 17, ry: 24, fill: '#fff', opacity: 0.85, filter: 'url(#glow)' }, ghost);
      const r = rng(88);
      for (let i = 0; i < 70; i++) el('text', { x: (r() - 0.5) * 280, y: (r() - 0.4) * 380, class: 'mono', 'font-size': 14, fill: A, opacity: 0.35, text: r() > 0.5 ? '1' : '0' }, ghost);
      const page = el('g', null, svg);
      el('rect', { x: -255, y: -270, width: 510, height: 540, fill: '#f1e9d6', rx: 3 }, page);
      el('rect', { x: -255, y: -270, width: 510, height: 540, fill: 'none', stroke: '#000', 'stroke-opacity': 0.15 }, page);
      const head = el('text', { x: 0, y: -222, 'text-anchor': 'middle', class: 'type', 'font-size': 23, 'font-weight': 700, fill: '#222' }, page);
      const by = el('text', { x: 0, y: -192, 'text-anchor': 'middle', class: 'type', 'font-size': 16, fill: '#444' }, page);
      const body = [
        'A specter is haunting the modern world,',
        'the specter of crypto anarchy.',
        '',
        'Computer technology is on the verge of',
        'providing the ability for individuals and',
        'groups to communicate and interact with',
        'each other in a totally anonymous manner.',
        '',
        '...',
        '',
        'Arise, you have nothing to lose but',
        'your barbed wire fences!',
      ];
      const bodyN = body.map((_, i) => el('text', { x: -225, y: -140 + i * 30, class: 'type', 'font-size': 18.5, fill: '#1d1d1d' }, page));
      const H = 'The Crypto Anarchist Manifesto', B = 'Timothy C. May';
      const full = body.join('\n');
      const wire = el('g', null, svg), wl = el('g', null, wire), wr = el('g', null, wire);
      [wl, wr].forEach((g, s) => {
        el('path', { d: s ? 'M450,630 Q680,640 900,622' : 'M0,622 Q220,640 450,630', stroke: '#9aa0b5', 'stroke-width': 3, fill: 'none' }, g);
        for (let i = 0; i < 6; i++) { const x = (s ? 470 : 20) + i * 75; el('path', { d: `M${x - 8},${620} l16,16 M${x + 8},${620} l-16,16`, stroke: '#c7ccdc', 'stroke-width': 2.5 }, g); }
      });

      return t => {
        K.tr(page, 380, 330, 1, -1.5); K.op(page, seg(t, 0.2, 0.6));
        const tt = t - 0.8;
        const hc = K.type(H, tt, 28), bc = K.type(B, tt - H.length / 28, 28);
        set(head, { text: hc }); set(by, { text: bc });
        const st = tt - (H.length + B.length) / 28 - 0.3;
        const n = Math.max(0, Math.floor(st * 34));
        const shown = full.slice(0, n).split('\n');
        bodyN.forEach((b, i) => set(b, { text: shown[i] || '' }));
        const total = hc.length + bc.length + n;
        if (total !== this._n) { if (total > (this._n || 0) && total % 2 === 0 && n < full.length) api.sfx('tick'); this._n = total; }
        const gp = seg(t, 2.5, 3);
        K.tr(ghost, 700, 260 + 12 * Math.sin(t * 1.2), 1 + 0.03 * Math.sin(t * 0.9)); K.op(ghost, gp * 0.9);
        const cut = seg(t, 10.8, 1.4, ease.out);
        wl.setAttribute('transform', `rotate(${cut * 14} 0 622) translate(${-cut * 60},${cut * 30})`);
        wr.setAttribute('transform', `rotate(${-cut * 14} 900 622) translate(${cut * 60},${cut * 30})`);
        K.op(wire, 1 - cut * 0.8);
        if (cut > 0 && !this._w) { this._w = 1; api.sfx('thump'); }
      };
    },
    details: `
      <p><b>Timothy C. May</b> had retired from Intel at 34 after discovering that alpha particles caused memory errors in chips. In 1988 he wrote <i>The Crypto Anarchist Manifesto</i> and distributed it at the Crypto \u201988 conference in Santa Barbara.</p>
      <p>Echoing the opening of the Communist Manifesto, it predicted that public-key cryptography, anonymous remailers and digital cash would make it possible to communicate, trade and hold assets beyond the reach of governments, and that \u201cthe State will of course try to slow or halt the spread of this technology.\u201d</p>
      <blockquote>\u201cJust as the technology of printing altered and reduced the power of medieval guilds and the social power structure, so too will cryptologic methods fundamentally alter the nature of corporations and of government interference in economic transactions.\u201d<cite>Timothy C. May, 1988</cite></blockquote>
      <p>May went on to co-found the cypherpunks mailing list in 1992 and wrote the sprawling <i>Cyphernomicon</i> FAQ (1994).</p>
      <div class="why"><b>Why it matters for Bitcoin:</b> Wei Dai\u2019s 1998 b-money proposal begins with the words \u201cI am fascinated by Tim May\u2019s crypto-anarchy.\u201d The manifesto set the agenda that digital cash would later fulfil.</div>`,
    links: [['The Crypto Anarchist Manifesto (text)', 'https://groups.csail.mit.edu/mac/classes/6.805/articles/crypto/cypherpunks/may-crypto-manifesto.html'], ['Timothy C. May', 'https://en.wikipedia.org/wiki/Timothy_C._May']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'digicash', year: 1989, date: '1989 \u2013 1998',
    title: 'DigiCash & eCash', who: 'David Chaum \u00b7 Amsterdam',
    accent: '#ffd166', accent2: '#ff6b9a', mood: 'calm',
    lines: [
      'Chaum moves to Amsterdam and founds DigiCash to put blind-signature money into the real world.',
      'In 1995 a bank in St. Louis issues eCash for real dollars. The future of money seems to have arrived.',
      'But eCash needs banks to adopt it, and DigiCash, the company, goes bankrupt in 1998. A central issuer is a single point of failure.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      // canal houses
      const city = el('g', null, svg), r = rng(7);
      el('rect', { x: 0, y: 505, width: 900, height: 30, fill: '#0e1838' }, city);
      let x = 10;
      for (let i = 0; i < 11; i++) {
        const w = 62 + r() * 26, h = 120 + r() * 90, top = 505 - h;
        const kind = i % 3;
        const roof = kind === 0 ? `L${x + w / 2},${top - 34}` : kind === 1 ? `L${x + 10},${top - 14} L${x + 18},${top - 14} L${x + 18},${top - 30} L${x + w - 18},${top - 30} L${x + w - 18},${top - 14} L${x + w - 10},${top - 14}` : `Q${x + w / 2},${top - 50} ${x + w},${top}`;
        el('path', { d: `M${x},505 L${x},${top} ${roof} L${x + w},${top} L${x + w},505 Z`, fill: i % 2 ? '#1a2350' : '#222c5e' }, city);
        for (let wy = top + 18; wy < 480; wy += 34) for (let wx = x + 12; wx < x + w - 18; wx += 22)
          el('rect', { x: wx, y: wy, width: 12, height: 18, rx: 2, fill: r() > 0.45 ? A : '#0d1430', opacity: 0.8 }, city);
        x += w + 4;
      }
      // water reflection
      for (let i = 0; i < 8; i++) el('rect', { x: 40 + i * 110, y: 545 + (i % 3) * 8, width: 50 + (i % 2) * 30, height: 3, rx: 2, fill: A, opacity: 0.25 }, city);
      // coin
      const coinG = el('g', null, svg), coin = el('g', null, coinG);
      const face = K.coin(coin, 110, A, 'eCash', 'DIGICASH \u00b7 1 CYBERBUCK');
      const crack = el('path', { d: 'M-20,-105 L5,-50 L-15,-10 L20,40 L0,105', stroke: '#111', 'stroke-width': 5, fill: 'none', opacity: 0 }, coin);
      // timeline
      const tl = el('g', null, svg);
      el('line', { x1: 90, y1: 610, x2: 810, y2: 610, stroke: '#fff', 'stroke-opacity': 0.25, 'stroke-width': 2 }, tl);
      const ms = [['1989', 'DigiCash founded'], ['1994', 'first eCash trial'], ['1995', 'Mark Twain Bank issues eCash'], ['1998', 'bankruptcy']];
      const mN = ms.map(([y, l], i) => {
        const g = el('g', null, tl), mx = 90 + i * 240;
        el('circle', { cx: mx, cy: 610, r: 9, fill: i === 3 ? A2 : A }, g);
        el('text', { x: mx, y: 595, 'text-anchor': 'middle', class: 'mono', 'font-size': 17, fill: i === 3 ? A2 : A, text: y }, g);
        el('text', { x: mx, y: 640, 'text-anchor': 'middle', class: 'lbl small', text: l }, g);
        return g;
      });
      const spof = K.label(svg, 450, 40, 'one company \u00b7 one server \u00b7 one point of failure', 'lbl accent2');

      return t => {
        const dead = seg(t, 9.0, 1.2);
        const spin = t * 2.2 * (1 - dead * 0.999) + dead * Math.PI * 2 * 3;
        const sx = Math.cos(t < 9 ? spin : lerp(Math.cos(t * 2.2), 1, dead) * 1) ;
        const sc = t < 9 ? Math.abs(Math.cos(spin)) : lerp(Math.abs(Math.cos(9 * 2.2)), 1, dead);
        coin.setAttribute('transform', `scale(${Math.max(0.04, sc).toFixed(3)},1)`);
        void sx;
        K.pop(coinG, 450, 185 + 8 * Math.sin(t * 1.5) * (1 - dead), seg(t, 0.3, 0.8));
        coin.setAttribute('filter', dead > 0 ? '' : 'url(#glow)');
        coin.style.filter = dead > 0 ? `grayscale(${dead.toFixed(2)})` : '';
        face.setAttribute('opacity', 1 - dead * 0.6);
        crack.setAttribute('opacity', dead);
        mN.forEach((g, i) => K.op(g, 0.15 + 0.85 * seg(t, [1.2, 3.5, 5.6, 8.8][i], 0.6)));
        K.op(spof, seg(t, 10.2, 0.8));
        if (dead > 0 && !this._d) { this._d = 1; api.sfx('thump'); }
      };
    },
    details: `
      <p>Chaum founded <b>DigiCash</b> in Amsterdam in 1989 to commercialise blind-signature e-cash, branded <b>eCash</b>. In 1994 it launched a public trial with \u201cCyberBucks\u201d, and from 1995 the <b>Mark Twain Bank</b> of St. Louis issued eCash backed by real US dollars. Banks in Finland, Germany, Switzerland, Norway, Austria and Australia ran trials.</p>
      <p>Technically eCash was brilliant: payments were private for the payer, yet double-spending was prevented. Commercially it struggled. Merchants and users were few, the banks moved slowly, and Chaum was famously protective of his patents. He reportedly turned down a large offer to integrate eCash into Microsoft Windows. DigiCash filed for bankruptcy in 1998.</p>
      <p>Other centralised digital currencies followed the same path. <b>e-gold</b> (1996) reached millions of accounts before US prosecutors shut it down in 2009.</p>
      <div class="why"><b>Why it matters for Bitcoin:</b> DigiCash proved that the cryptography worked, but the business model of a single trusted issuer was fragile. It could fail, be pressured or be shut down. Satoshi later wrote: \u201cA lot of people automatically dismiss e-currency as a lost cause because of all the companies that failed since the 1990\u2019s. I hope it\u2019s obvious it was only the centrally controlled nature of those systems that doomed them.\u201d</div>`,
    links: [['DigiCash', 'https://en.wikipedia.org/wiki/DigiCash'], ['Ecash', 'https://en.wikipedia.org/wiki/Ecash'], ['e-gold', 'https://en.wikipedia.org/wiki/E-gold']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'timestamp', year: 1991, date: '1991',
    title: 'Time-Stamping Digital Documents', who: 'Stuart Haber & W. Scott Stornetta \u00b7 Bellcore',
    accent: '#5dff9d', accent2: '#ff5f6d', mood: 'calm',
    lines: [
      'How can you prove when a digital document existed, without trusting the clock of whoever stores it?',
      'Haber and Stornetta link records into a chain: each new entry includes the hash of the one before it.',
      'Changing an old record breaks every link after it. The first blockchain \u2014 and three of the eight references in the Bitcoin whitepaper.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const N = 5, X = i => 90 + i * 180, Yd = 230;
      const hashes = []; let prev = '0000';
      for (let i = 0; i < N; i++) { const h = U.sha256('doc' + i + prev); hashes.push(h); prev = h; }
      const fakeHashes = []; prev = hashes[0];
      for (let i = 1; i < N; i++) { const h = U.sha256('doc' + i + 'EDITED' + prev); fakeHashes.push(h); prev = h; }
      const docs = [], links = [], hl = [], prevL = [];
      for (let i = 0; i < N; i++) {
        const g = el('g', null, svg); K.doc(g, '#e9f3ea', 100, 130); docs.push(g);
        if (i) { const pl = el('text', { x: 0, y: 52, 'text-anchor': 'middle', class: 'mono', 'font-size': 11, fill: '#2a6b45', text: 'prev ' + hashes[i - 1].slice(0, 6) }, g); prevL.push(pl); }
        el('text', { x: -36, y: -40, class: 'mono', 'font-size': 13, fill: '#2a6b45', text: '#' + (i + 1) }, g);
        hl.push(el('text', { x: X(i), y: Yd + 100, 'text-anchor': 'middle', class: 'mono', 'font-size': 15, fill: A }, svg));
        if (i < N - 1) {
          const lg = el('g', null, svg);
          el('ellipse', { cx: X(i) + 80, cy: Yd, rx: 18, ry: 9, fill: 'none', stroke: A, 'stroke-width': 4 }, lg);
          el('ellipse', { cx: X(i) + 100, cy: Yd, rx: 18, ry: 9, fill: 'none', stroke: A, 'stroke-width': 4 }, lg);
          links.push(lg);
        }
      }
      const tamper = K.label(svg, X(1), 140, 'edited!', 'lbl accent2');
      // newspaper
      const np = el('g', null, svg);
      el('rect', { x: 0, y: 0, width: 300, height: 220, fill: '#e8e2d2', rx: 2 }, np);
      el('text', { x: 150, y: 34, 'text-anchor': 'middle', class: 'type', 'font-size': 24, 'font-weight': 700, fill: '#222', text: 'The Daily Ledger' }, np);
      el('line', { x1: 14, y1: 46, x2: 286, y2: 46, stroke: '#222', 'stroke-width': 2 }, np);
      el('text', { x: 18, y: 66, class: 'type', 'font-size': 12, fill: '#333', text: 'CLASSIFIEDS' }, np);
      for (let c = 0; c < 3; c++) for (let i = 0; i < 9; i++) el('rect', { x: 18 + c * 92, y: 76 + i * 14, width: 80 - (i * 7 % 30), height: 5, fill: '#999' }, np);
      el('rect', { x: 18, y: 150, width: 264, height: 52, fill: '#fff', stroke: '#222' }, np);
      el('text', { x: 150, y: 170, 'text-anchor': 'middle', class: 'mono', 'font-size': 11, fill: '#222', text: 'HASH OF THE WEEK' }, np);
      el('text', { x: 150, y: 190, 'text-anchor': 'middle', class: 'mono', 'font-size': 12, fill: '#0a6b3a', text: hashes[N - 1].slice(0, 32) }, np);
      const npL = el('g', null, svg);
      K.label(npL, 220, 520, 'Since 1995, a hash of the chain', 'lbl small');
      K.label(npL, 220, 546, 'is printed in a newspaper every week', 'lbl small');
      const lead = K.label(svg, 450, 385, 'each record carries the fingerprint of the one before', 'lbl dim');

      return t => {
        docs.forEach((g, i) => {
          const p = seg(t, 0.4 + i * 1.0, 0.6);
          const shake = t > 9.4 && t < 10.2 && i === 1 ? Math.sin(t * 60) * 5 : 0;
          K.pop(g, X(i) + shake, Yd, p);
        });
        links.forEach((g, i) => { K.op(g, seg(t, 1.0 + i * 1.0, 0.5)); });
        const broken = i => t > 9.4 && i >= 1 && t > 9.8 + (i - 1) * 0.45;
        hl.forEach((n, i) => {
          set(n, { text: (broken(i) ? fakeHashes[i - 1] : hashes[i]).slice(0, 10) + (broken(i) ? ' \u2717' : '') , fill: broken(i) ? A2 : A });
          K.op(n, seg(t, 0.8 + i * 1.0, 0.5));
        });
        links.forEach((g, i) => g.querySelectorAll('ellipse').forEach(e => e.setAttribute('stroke', broken(i + 1) ? A2 : A)));
        K.op(lead, win(t, 4.5, 9.2));
        K.op(tamper, seg(t, 9.4, 0.3));
        K.pop(np, 480, 420, seg(t, 6.0, 0.7), -2);
        K.op(npL, seg(t, 6.6, 0.6));
        if (t > 9.4 && !this._b) { this._b = 1; api.sfx('thump'); }
      };
    },
    details: `
      <p>In 1990\u201391, <b>Stuart Haber</b> and <b>W. Scott Stornetta</b> of Bellcore published <i>\u201cHow to Time-Stamp a Digital Document\u201d</i>. Their idea: link every new time-stamp certificate to the previous one by including its hash. To back-date or alter a document you would have to rewrite the entire chain after it, which everyone holding a later certificate would notice.</p>
      <p>In 1992, together with Dave Bayer, they improved efficiency by first collecting documents into a <b>Merkle tree</b> and chaining only the roots. That is exactly the structure of a Bitcoin block.</p>
      <p>Their company <b>Surety</b> has published a hash of its chain in the classified ads of <i>The New York Times</i> every week since 1995, arguably the longest-running blockchain in the world.</p>
      <div class="why"><b>Why it matters for Bitcoin:</b> Satoshi called Bitcoin\u2019s blockchain a <b>\u201ctimestamp server\u201d</b> (whitepaper section 3) and cited Haber and Stornetta three times among only eight references. Bitcoin\u2019s twist: instead of a trusted company publishing the hash, proof-of-work lets anyone extend the chain.</div>`,
    links: [['Linked timestamping', 'https://en.wikipedia.org/wiki/Linked_timestamping'], ['How to Time-Stamp a Digital Document (PDF)', 'https://www.anf.es/pdf/Haber_Stornetta.pdf']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'pgp', year: 1991, date: 'June 1991',
    title: 'Pretty Good Privacy', who: 'Phil Zimmermann',
    accent: '#39ff88', accent2: '#ff4d4d', mood: 'calm',
    lines: [
      'A peace activist releases free software that puts military-grade encryption on every home computer: PGP.',
      'It spreads across bulletin boards and Usenet worldwide. The US government opens a criminal investigation: exporting strong crypto counts as exporting munitions.',
      'Zimmermann\u2019s answer: print the source code as a book. Code is speech. The crypto wars have begun.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      // monitor
      const mon = el('g', null, svg);
      el('rect', { x: 30, y: 60, width: 500, height: 390, rx: 28, fill: '#cfc7b0' }, mon);
      el('rect', { x: 58, y: 88, width: 444, height: 322, rx: 18, fill: '#041a0c' }, mon);
      el('rect', { x: 200, y: 450, width: 160, height: 30, fill: '#b5ad96' }, mon);
      el('rect', { x: 120, y: 480, width: 320, height: 18, rx: 6, fill: '#a59d86' }, mon);
      el('rect', { x: 70, y: 515, width: 420, height: 60, rx: 8, fill: '#bdb59d' }, mon);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 14; c++) el('rect', { x: 82 + c * 29, y: 522 + r * 17, width: 24, height: 13, rx: 2, fill: '#d8d1bb' }, mon);
      const scr = el('g', null, mon);
      const L = [
        ['C:\\> pgp -ea letter.txt bob', '#9effc3'],
        ['Pretty Good Privacy 1.0 -', A], ['Public-key encryption for the masses.', A], ['', A],
        ['-----BEGIN PGP MESSAGE-----', '#e8fff0'],
      ];
      const r = rng(91), b64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
      for (let i = 0; i < 5; i++) { let s = ''; for (let j = 0; j < 34; j++) s += b64[(r() * 64) | 0]; L.push([s, A]); }
      L.push(['-----END PGP MESSAGE-----', '#e8fff0']);
      const lines = L.map(([s, c], i) => el('text', { x: 78, y: 120 + i * 24, class: 'mono', 'font-size': 16, fill: c }, scr));
      el('rect', { x: 58, y: 88, width: 444, height: 322, rx: 18, fill: 'url(#scan)', opacity: 0.25, 'pointer-events': 'none' }, mon);
      const pat = el('pattern', { id: 'scan', width: 4, height: 4, patternUnits: 'userSpaceOnUse' }, svg.querySelector('defs'));
      el('rect', { width: 4, height: 2, fill: '#000' }, pat);
      // floppy
      const floppy = () => {
        const g = el('g', null, svg);
        el('rect', { x: -45, y: -45, width: 90, height: 90, rx: 5, fill: '#2b3e9a' }, g);
        el('rect', { x: -24, y: -45, width: 48, height: 30, fill: '#c9ced8' }, g);
        el('rect', { x: 6, y: -41, width: 10, height: 22, fill: '#2b3e9a' }, g);
        el('rect', { x: -32, y: 2, width: 64, height: 40, rx: 3, fill: '#f2f2f2' }, g);
        el('text', { y: 28, 'text-anchor': 'middle', class: 'mono', 'font-size': 15, fill: '#222', text: 'PGP 1.0' }, g);
        return g;
      };
      const globe = el('g', null, svg);
      el('circle', { r: 120, fill: '#06201a', stroke: A, 'stroke-width': 2, opacity: 0.9 }, globe);
      for (let i = -2; i <= 2; i++) el('ellipse', { rx: Math.abs(i) === 2 ? 30 : Math.abs(i) === 1 ? 80 : 120, ry: 120, fill: 'none', stroke: A, 'stroke-opacity': 0.35 }, globe);
      for (let i = -2; i <= 2; i++) el('line', { x1: -Math.sqrt(120 * 120 - (i * 45) ** 2), x2: Math.sqrt(120 * 120 - (i * 45) ** 2), y1: i * 45, y2: i * 45, stroke: A, 'stroke-opacity': 0.35 }, globe);
      const dots = []; const gr = rng(5);
      for (let i = 0; i < 26; i++) { const a = gr() * Math.PI * 2, d = Math.sqrt(gr()) * 105; dots.push(el('circle', { cx: Math.cos(a) * d, cy: Math.sin(a) * d, r: 4, fill: A, filter: 'url(#glow)' }, globe)); }
      K.tr(globe, 730, 240);
      const fl = [floppy(), floppy(), floppy()];
      const stamp = el('g', null, svg);
      el('rect', { x: -150, y: -38, width: 300, height: 76, rx: 6, fill: 'none', stroke: A2, 'stroke-width': 6 }, stamp);
      el('text', { y: 18, 'text-anchor': 'middle', class: 'mono', 'font-size': 46, 'font-weight': 700, fill: A2, text: 'MUNITION' }, stamp);
      const book = el('g', null, svg);
      el('rect', { x: -70, y: -90, width: 140, height: 180, rx: 4, fill: '#7a2b2b' }, book);
      el('rect', { x: -70, y: -90, width: 16, height: 180, fill: '#5a1d1d' }, book);
      el('text', { x: 8, y: -40, 'text-anchor': 'middle', class: 'lbl small', fill: '#ffe9c8', text: 'PGP' }, book);
      el('text', { x: 8, y: -16, 'text-anchor': 'middle', class: 'lbl tiny', fill: '#ffe9c8', text: 'Source Code' }, book);
      el('text', { x: 8, y: 2, 'text-anchor': 'middle', class: 'lbl tiny', fill: '#ffe9c8', text: '& Internals' }, book);
      el('text', { x: 8, y: 70, 'text-anchor': 'middle', class: 'lbl tiny', fill: '#ffe9c8', text: '1995' }, book);
      const bookL = K.label(svg, 730, 650, 'printed as a book \u2192 protected as free speech', 'lbl small accent');

      return t => {
        // terminal typing
        let budget = Math.max(0, (t - 0.5) * 42), cnt = 0;
        lines.forEach((n, i) => {
          const s = L[i][0]; const k = Math.min(s.length, Math.floor(budget)); budget -= s.length + 4;
          set(n, { text: s.slice(0, Math.max(0, k)) }); cnt += Math.max(0, k);
        });
        if (cnt !== this._n) { if (cnt % 3 === 0) api.sfx('tick'); this._n = cnt; }
        K.pop(globe, 730, 240, seg(t, 4.5, 0.8));
        fl.forEach((f, i) => {
          const p = seg(t, 5.0 + i * 0.5, 1.2);
          const [x, y] = K.qb(280, 250, 520, 40, 690 + i * 30, 210 + i * 30, p);
          K.tr(f, x, y, lerp(1, 0.5, p), p * 180); K.op(f, p > 0 && p < 1 ? 1 : 0);
        });
        dots.forEach((d, i) => d.setAttribute('opacity', seg(t, 5.8 + i * 0.12, 0.3)));
        K.tr(stamp, 730, 240, lerp(2.2, 1, seg(t, 8.6, 0.35, ease.in)), -14); K.op(stamp, seg(t, 8.6, 0.2) * (1 - seg(t, 11.6, 0.5) * 0.6));
        if (t > 8.95 && !this._s) { this._s = 1; api.sfx('thump'); }
        K.pop(book, 730, 500, seg(t, 11.2, 0.7), -6); K.op(bookL, seg(t, 11.6, 0.5));
      };
    },
    details: `
      <p>On 5 June 1991 <b>Phil Zimmermann</b> released <b>PGP 1.0</b> (\u201cPretty Good Privacy\u201d) as free software, with source code. For the first time anyone with a PC could use strong public-key encryption and digital signatures for email and files. Friends uploaded it to Usenet and bulletin boards, and within days it was around the world.</p>
      <p>US law classified strong cryptography as a <b>munition</b> under the arms export regulations. In 1993 Zimmermann became the target of a criminal investigation for \u201cexporting\u201d PGP. His supporters responded by publishing the full source code as a hardback book through MIT Press (1995). Books are protected speech and could legally be exported, scanned and recompiled abroad. The case was dropped in 1996.</p>
      <p>PGP also introduced the <b>web of trust</b>: users vouch for each other\u2019s keys without a central certificate authority.</p>
      <div class="why"><b>Why it matters for Bitcoin:</b> PGP proved that strong crypto could be put in ordinary people\u2019s hands and that free, published code could not be stopped. <b>Hal Finney</b>, later the first person to receive a bitcoin transaction, was one of PGP\u2019s early developers.</div>`,
    links: [['Pretty Good Privacy', 'https://en.wikipedia.org/wiki/Pretty_Good_Privacy'], ['Crypto Wars', 'https://en.wikipedia.org/wiki/Crypto_Wars'], ['Why I Wrote PGP', 'https://www.philzimmermann.com/EN/essays/WhyIWrotePGP.html']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'dworknaor', year: 1992, date: 'August 1992',
    title: 'Pricing via Processing', who: 'Cynthia Dwork & Moni Naor',
    accent: '#ffb020', accent2: '#4ee6a0', mood: 'calm',
    lines: [
      'Junk email is cheap to send by the million. Two researchers propose a toll paid not in money, but in computation.',
      'Before a message is accepted, the sender must solve a moderately hard puzzle. Easy to check, costly to produce.',
      'One email costs a moment. A million cost a fortune. The idea later gets a name: proof-of-work.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const inbox = el('g', null, svg);
      el('path', { d: 'M-80,-50 H80 L100,40 H-100 Z', fill: '#28305e' }, inbox);
      el('path', { d: 'M-100,40 H100 V80 H-100 Z', fill: '#323b72' }, inbox);
      el('path', { d: 'M-40,40 Q0,70 40,40', fill: 'none', stroke: '#fff', 'stroke-opacity': 0.3, 'stroke-width': 3 }, inbox);
      K.tr(inbox, 790, 330);
      const cnt = el('text', { x: 790, y: 240, 'text-anchor': 'middle', class: 'mono', 'font-size': 26, fill: '#fff' }, svg);
      K.label(svg, 790, 450, 'inbox', 'lbl dim');
      const wall = el('g', null, svg);
      el('rect', { x: -7, y: -260, width: 14, height: 520, rx: 7, fill: A, filter: 'url(#glow)' }, wall);
      const wallL = K.label(wall, 0, -275, 'solve f(x) first', 'lbl accent');
      K.tr(wall, 520, 330);
      const envs = [], r = rng(1992);
      for (let i = 0; i < 90; i++) {
        const e = K.envelope(svg, '#d94a5a', 54, 36); e.setFlap(0);
        const ring = el('circle', { r: 26, fill: 'none', stroke: A, 'stroke-width': 4, 'stroke-dasharray': '40 200', opacity: 0 }, e.g);
        const ok = el('text', { x: 0, y: -24, 'text-anchor': 'middle', class: 'lbl', fill: A2, text: '\u2713', opacity: 0 }, e.g);
        envs.push({ e, ring, ok, y: 70 + r() * 520, s: i < 60 ? 0.2 + i * 0.06 : 5.2 + (i - 60) * 0.55, legit: i >= 60 });
      }
      const lab1 = K.label(svg, 260, 40, 'spam flood: sending is free', 'lbl accent2');
      const lab2 = K.label(svg, 260, 40, 'every message now costs CPU time', 'lbl accent');
      const flood = 60;

      return t => {
        const w = seg(t, 4.4, 0.6);
        K.op(wall, w); K.tr(wall, 520, 330, 1);
        let arrived = 0;
        envs.forEach((o, i) => {
          const dt = t - o.s;
          if (!o.legit) {
            if (dt < 0 || t > 4.6 + i * 0.002) { K.op(o.e.g, dt > 0 && t > 4.6 ? Math.max(0, 1 - (t - 4.6) * 2) : 0); if (dt > 1.4) arrived++; return; }
            const p = clamp(dt / 1.4);
            K.tr(o.e.g, lerp(-40, 790, p), lerp(o.y, 330, p * p), 1, Math.sin(dt * 8 + i) * 10); K.op(o.e.g, p < 1 ? 1 : 0);
            if (p >= 1) arrived++;
            return;
          }
          if (dt < 0) { K.op(o.e.g, 0); return; }
          // legit/costly path: travel to wall, compute, pass
          const a = seg(dt, 0, 1.0, ease.out), c = clamp((dt - 1.0) / 1.6), b = seg(dt, 2.6, 0.8, ease.in);
          const x = dt < 2.6 ? lerp(-40, 480, a) : lerp(480, 790, b), y = dt < 2.6 ? lerp(o.y, 330 + (o.y - 330) * 0.4, a) : lerp(330 + (o.y - 330) * 0.4, 330, b);
          K.tr(o.e.g, x, y, 1); K.op(o.e.g, b < 1 ? 1 : 0);
          o.ring.setAttribute('opacity', dt > 1 && dt < 2.6 ? 1 : 0);
          o.ring.setAttribute('transform', `rotate(${dt * 400})`);
          o.ok.setAttribute('opacity', dt > 2.6 ? 1 : 0);
          o.e.g.firstChild.setAttribute('fill', dt > 2.6 ? '#4a6bd9' : '#7d6b9a');
          if (b >= 1) arrived++;
        });
        const prev = this._a || 0;
        if (arrived > prev && t > 4.6) api.sfx('blip');
        this._a = arrived;
        set(cnt, { text: 'messages: ' + (t < 4.6 ? Math.floor(arrived * 1371) : flood * 1371 + (arrived - flood)).toLocaleString('en-US') });
        K.op(lab1, win(t, 0.4, 4.6)); K.op(lab2, seg(t, 4.8, 0.6));
      };
    },
    details: `
      <p>At Crypto \u201992, <b>Cynthia Dwork</b> and <b>Moni Naor</b> presented <i>\u201cPricing via Processing, or Combatting Junk Mail\u201d</i>. Their proposal: to send an email, you must attach the solution to a computational puzzle derived from the message. Solving takes noticeable effort; checking it is instant.</p>
      <p>For an ordinary person sending a few emails a day the cost is negligible. For a spammer sending millions, it becomes prohibitive. They even proposed a <b>trapdoor</b> so a trusted authority could bypass the cost for legitimate bulk mail.</p>
      <p>The term <b>\u201cproof of work\u201d</b> itself was coined later, in 1999, by Markus Jakobsson and Ari Juels.</p>
      <div class="why"><b>Why it matters for Bitcoin:</b> Bitcoin\u2019s mining is exactly this idea turned around: instead of rate-limiting email, the cost of computation is used to make rewriting the ledger prohibitively expensive, and to decide fairly who gets to add the next block.</div>`,
    links: [['Pricing via Processing (PDF)', 'https://www.wisdom.weizmann.ac.il/~naor/PAPERS/pvp.pdf'], ['Proof of work', 'https://en.wikipedia.org/wiki/Proof_of_work']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'cypherpunks', year: 1992, date: 'September 1992',
    title: 'The Cypherpunks', who: 'Eric Hughes, Timothy C. May & John Gilmore',
    accent: '#00e5ff', accent2: '#ff3fa4', mood: 'calm',
    lines: [
      'In a house in Oakland, California, a group of cryptographers, programmers and privacy activists starts meeting monthly.',
      'Hacker Jude Milhon jokingly calls them \u201ccypherpunks\u201d. Their mailing list grows to about two thousand subscribers.',
      'Remailers, digital cash, the Clipper chip, anonymity: for a decade the list is the place where the future of money is argued about.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const C = [450, 330];
      const names = ['Eric Hughes', 'Timothy C. May', 'John Gilmore', 'Jude Milhon', 'Hal Finney', 'Adam Back', 'Wei Dai', 'Nick Szabo', 'Julian Assange', 'Bram Cohen', 'Zooko', 'Ian Goldberg'];
      const nodes = names.map((n, i) => {
        const a = -Math.PI / 2 + (i / names.length) * Math.PI * 2;
        const x = C[0] + Math.cos(a) * 340, y = C[1] + Math.sin(a) * 255;
        const line = el('line', { x1: C[0], y1: C[1], x2: x, y2: y, stroke: A, 'stroke-opacity': 0.35, 'stroke-width': 2 }, svg);
        return { x, y, line, n };
      });
      const hub = el('g', null, svg);
      el('circle', { r: 64, fill: '#06222b', stroke: A, 'stroke-width': 3, filter: 'url(#glow)' }, hub);
      el('text', { y: -6, 'text-anchor': 'middle', class: 'mono', 'font-size': 14, fill: A, text: 'cypherpunks' }, hub);
      el('text', { y: 14, 'text-anchor': 'middle', class: 'mono', 'font-size': 14, fill: A, text: '@toad.com' }, hub);
      K.tr(hub, C[0], C[1]);
      const wave = el('circle', { cx: C[0], cy: C[1], r: 60, fill: 'none', stroke: A2, 'stroke-width': 3 }, svg);
      nodes.forEach((o, i) => {
        o.g = el('g', null, svg);
        el('circle', { r: 16, fill: i < 3 ? A2 : A, filter: 'url(#glow)' }, o.g);
        el('text', { y: o.y > C[1] ? 40 : -26, 'text-anchor': 'middle', class: 'lbl small', text: o.n }, o.g);
      });
      const pkt = el('circle', { r: 8, fill: '#fff', filter: 'url(#glow)' }, svg);
      const subj = ['Re: anonymous remailers', 'digital cash protocols', 'Clipper chip must die', 'PGP 2.0 released', 'Re: proof of work', 'cypherpunks write code', 'Re: b-money', 'export controls are absurd'];
      const subjL = el('text', { x: C[0], y: C[1] + 104, 'text-anchor': 'middle', class: 'mono', 'font-size': 17, fill: A2 }, svg);
      const subs = el('text', { x: 450, y: 668, 'text-anchor': 'middle', class: 'lbl dim small' }, svg);

      return t => {
        K.pop(hub, C[0], C[1], seg(t, 0.3, 0.7));
        nodes.forEach((o, i) => {
          const st = i < 3 ? 0.8 + i * 0.3 : 2.2 + (i - 3) * 0.28;
          K.pop(o.g, o.x, o.y, seg(t, st, 0.5)); K.op(o.line, seg(t, st, 0.5) * 0.6);
        });
        const n = Math.round(lerp(3, 2000, seg(t, 2, 6, ease.in)));
        set(subs, { text: n.toLocaleString('en-US') + (n >= 2000 ? '+' : '') + ' subscribers' });
        if (t > 5) {
          const P = 3.0, k = Math.floor((t - 5) / P), f = ((t - 5) % P) / P;
          const from = nodes[(k * 5 + 2) % nodes.length];
          if (f < 0.35) { const p = ease.inOut(f / 0.35); set(pkt, { cx: lerp(from.x, C[0], p), cy: lerp(from.y, C[1], p), opacity: 1 }); }
          else set(pkt, { opacity: 0 });
          const wv = clamp((f - 0.35) / 0.5);
          set(wave, { r: 60 + wv * 380, opacity: f > 0.35 ? (1 - wv) * 0.8 : 0 });
          set(subjL, { text: 'Subject: ' + subj[k % subj.length], opacity: Math.min(1, f * 6, (1 - f) * 6) });
          if (k !== this._k) { this._k = k; api.sfx('blip'); }
        } else { set(pkt, { opacity: 0 }); set(wave, { opacity: 0 }); set(subjL, { opacity: 0 }); }
      };
    },
    details: `
      <p>In September 1992 <b>Eric Hughes</b>, <b>Timothy C. May</b> and <b>John Gilmore</b> (co-founder of the EFF) began holding meetings at Hughes\u2019s house in Oakland. Writer and hacker <b>Jude Milhon</b> (\u201cSt. Jude\u201d) dubbed them the <b>cypherpunks</b>, a pun on cipher and cyberpunk. The <b>mailing list</b>, hosted on Gilmore\u2019s machine <code>toad.com</code>, grew to roughly two thousand subscribers at its peak in the late 1990s.</p>
      <p>The list was where anonymous remailers, digital cash, untraceable payments and the political fight against key escrow were argued and prototyped. When the US government proposed the <b>Clipper chip</b> (1993), an encryption chip with a built-in government backdoor, the cypherpunks led the opposition, and the proposal collapsed after researcher Matt Blaze found flaws in it in 1994.</p>
      <p>Among the list\u2019s participants were many people who later shaped Bitcoin and the Internet: <b>Hal Finney</b>, <b>Adam Back</b> (Hashcash), <b>Wei Dai</b> (b-money), <b>Nick Szabo</b> (bit gold, smart contracts), <b>Bram Cohen</b> (BitTorrent), <b>Zooko Wilcox-O\u2019Hearn</b> and <b>Julian Assange</b>.</p>
      <div class="why"><b>Why it matters for Bitcoin:</b> Bitcoin grew out of this community. Satoshi announced it on a cryptography mailing list that was a spiritual successor of the cypherpunks list, and its earliest supporters and critics were cypherpunks.</div>`,
    links: [['Cypherpunk', 'https://en.wikipedia.org/wiki/Cypherpunk'], ['Clipper chip', 'https://en.wikipedia.org/wiki/Clipper_chip']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'manifesto', year: 1993, date: '9 March 1993',
    title: 'A Cypherpunk\u2019s Manifesto', who: 'Eric Hughes',
    accent: '#ff4fd8', accent2: '#3ef0ff', mood: 'calm',
    lines: [
      'Eric Hughes condenses the movement into a few hundred words.',
      'Privacy cannot be expected from governments or corporations. People must defend it themselves, with cryptography, anonymous mail and digital cash.',
      'And they will not wait for permission. Four words become the movement\u2019s creed.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const clip = el('clipPath', { id: 'mclip' }, svg.querySelector('defs'));
      el('rect', { x: 0, y: 0, width: 900, height: 680 }, clip);
      const bg = el('g', { opacity: 0.16, 'clip-path': 'url(#mclip)' }, svg), r = rng(93);
      const code = ['int main(void) {', '  key_t k = gen_key();', '  remail(msg, k);', '  cash_t c = blind(coin);', '  return sign(c, k);', '}', 'while (1) anonymize();', 'xor(buf, pad, n);', 'rsa_encrypt(&m, e, n);'];
      const cols = [];
      for (let i = 0; i < 9; i++) {
        const g = el('g', null, bg);
        for (let j = 0; j < 16; j++) el('text', { x: 0, y: j * 44, class: 'mono', 'font-size': 15, fill: A2, text: code[(i + j) % code.length] }, g);
        cols.push({ g, x: i * 110 - 30, sp: 15 + r() * 25, off: r() * 700 });
      }
      const words1 = 'Privacy is necessary for an open society in the electronic age.'.split(' ');
      const w1 = el('text', { x: 450, y: 150, 'text-anchor': 'middle', class: 'quote', 'font-size': 38, fill: '#fff' }, svg);
      const tsp1 = words1.map(w => el('tspan', { text: w + ' ', opacity: 0 }, w1));
      // wrap line 1 manually in two lines
      w1.textContent = '';
      const l1 = el('text', { x: 450, y: 130, 'text-anchor': 'middle', class: 'quote', 'font-size': 38, fill: '#fff' }, svg);
      const l2 = el('text', { x: 450, y: 180, 'text-anchor': 'middle', class: 'quote', 'font-size': 38, fill: '#fff' }, svg);
      const ts = words1.map((w, i) => el('tspan', { text: w + ' ', opacity: 0 }, i < 5 ? l1 : l2));
      void tsp1;
      const q2 = el('text', { x: 450, y: 270, 'text-anchor': 'middle', class: 'quote', 'font-size': 30, fill: '#d8d0ff', text: 'Privacy is not secrecy.' }, svg);
      const q3a = el('text', { x: 450, y: 330, 'text-anchor': 'middle', class: 'quote', 'font-size': 30, fill: '#d8d0ff', text: 'Privacy is the power to selectively' }, svg);
      const q3b = el('text', { x: 450, y: 370, 'text-anchor': 'middle', class: 'quote', 'font-size': 30, fill: '#d8d0ff', text: 'reveal oneself to the world.' }, svg);
      const big = el('text', { x: 450, y: 520, 'text-anchor': 'middle', class: 'mono', 'font-size': 64, 'font-weight': 700, fill: A, filter: 'url(#glow)' }, svg);
      const cur = el('rect', { y: 470, width: 30, height: 62, fill: A }, svg);
      const sig = K.label(svg, 450, 610, '\u2014 Eric Hughes, A Cypherpunk\u2019s Manifesto, 9 March 1993', 'lbl dim');
      const BIG = 'Cypherpunks write code.';

      return t => {
        cols.forEach(c => c.g.setAttribute('transform', `translate(${c.x},${((c.off + t * c.sp) % 700) - 700})`));
        ts.forEach((n, i) => n.setAttribute('opacity', seg(t, 0.5 + i * 0.28, 0.5)));
        K.op(q2, seg(t, 4.2, 0.8)); K.op(q3a, seg(t, 5.4, 0.8)); K.op(q3b, seg(t, 5.9, 0.8));
        const n = Math.max(0, Math.floor((t - 8.5) * 12));
        const s = BIG.slice(0, Math.min(n, BIG.length));
        if (n !== this._n && n <= BIG.length && n > 0) api.sfx('tick');
        this._n = n;
        set(big, { text: s });
        const glitch = t > 10.5 && Math.sin(t * 13) > 0.97;
        big.setAttribute('transform', glitch ? `translate(${(Math.random() - 0.5) * 12},0)` : '');
        big.setAttribute('fill', glitch ? A2 : A);
        const bb = s.length ? big.getBBox() : { x: 450, width: 0 };
        set(cur, { x: bb.x + bb.width + 6, opacity: t > 8.3 && Math.floor(t * 2.2) % 2 ? 1 : 0 });
        K.op(sig, seg(t, 11, 0.8));
      };
    },
    details: `
      <p>Published on 9 March 1993, Eric Hughes\u2019s <i>A Cypherpunk\u2019s Manifesto</i> is short, under 1,000 words, and became the movement\u2019s defining text. It distinguishes <b>privacy</b> (selectively revealing yourself) from <b>secrecy</b>, and argues that in the electronic age privacy requires anonymous transaction systems.</p>
      <blockquote>\u201cWe cannot expect governments, corporations, or other large, faceless organizations to grant us privacy out of their beneficence.\u201d</blockquote>
      <blockquote>\u201cWe the Cypherpunks are dedicated to building anonymous systems. We are defending our privacy with cryptography, with anonymous mail forwarding systems, with digital signatures, and with electronic money.\u201d</blockquote>
      <blockquote>\u201cCypherpunks write code. We know that someone has to write software to defend privacy, and since we can\u2019t get privacy unless we all do, we\u2019re going to write it.\u201d<cite>Eric Hughes, 1993</cite></blockquote>
      <div class="why"><b>Why it matters for Bitcoin:</b> \u201cCypherpunks write code\u201d captures Satoshi\u2019s approach exactly. Instead of lobbying for better money, Satoshi published a paper, then working software, and let it run. The manifesto explicitly names electronic money as a cypherpunk goal.</div>`,
    links: [['A Cypherpunk\u2019s Manifesto (full text)', 'https://www.activism.net/cypherpunk/manifesto.html']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'smart', year: 1994, date: '1994 \u2013 1996',
    title: 'Smart Contracts', who: 'Nick Szabo',
    accent: '#ffcc33', accent2: '#4fd1ff', mood: 'calm',
    lines: [
      'Computer scientist and legal scholar Nick Szabo asks: what if the terms of a contract were enforced by code instead of courts?',
      'His favourite example is humble: a vending machine. Insert a coin, the machine checks it, releases the goods. No clerk, no trust needed.',
      'He calls them smart contracts. Bitcoin will build a simple version into every transaction.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const vm = el('g', null, svg);
      el('rect', { x: 40, y: 60, width: 330, height: 560, rx: 22, fill: '#c0392b' }, vm);
      el('rect', { x: 40, y: 60, width: 330, height: 40, rx: 20, fill: '#e74c3c' }, vm);
      el('rect', { x: 66, y: 120, width: 200, height: 330, rx: 10, fill: '#0b1530', stroke: '#ffffff', 'stroke-opacity': 0.4, 'stroke-width': 3 }, vm);
      el('rect', { x: 80, y: 490, width: 250, height: 80, rx: 10, fill: '#2a0d0a' }, vm);
      const cols = ['#4fd1ff', '#7ee081', '#ffd166', '#ff8fab'];
      const items = [];
      for (let r = 0; r < 4; r++) {
        el('rect', { x: 72, y: 190 + r * 78, width: 188, height: 5, fill: '#888' }, vm);
        for (let c = 0; c < 4; c++) {
          const g = el('g', null, vm);
          el('rect', { x: -15, y: -30, width: 30, height: 56, rx: 7, fill: cols[(r + c) % 4] }, g);
          el('rect', { x: -15, y: -16, width: 30, height: 16, fill: '#fff', opacity: 0.5 }, g);
          K.tr(g, 96 + c * 46, 160 + r * 78);
          items.push(g);
        }
      }
      el('rect', { x: 66, y: 120, width: 200, height: 330, rx: 10, fill: '#fff', opacity: 0.06 }, vm);
      el('rect', { x: 282, y: 130, width: 72, height: 44, rx: 6, fill: '#071022' }, vm);
      const disp = el('text', { x: 318, y: 158, 'text-anchor': 'middle', class: 'mono', 'font-size': 12, fill: '#4fff9a' }, vm);
      el('rect', { x: 300, y: 200, width: 36, height: 60, rx: 6, fill: '#888' }, vm);
      el('rect', { x: 314, y: 208, width: 8, height: 44, rx: 3, fill: '#111' }, vm);
      for (let i = 0; i < 6; i++) el('circle', { cx: 300 + (i % 2) * 36, cy: 290 + Math.floor(i / 2) * 30, r: 10, fill: '#ddd' }, vm);
      const coin = K.coin(svg, 18, '#ffd166', '$');
      const can = items[9];
      // code panel
      const code = [
        'contract VendingMachine {',
        '  on payment(amount):',
        '    if amount >= price:',
        '      release(item)',
        '      refund(amount - price)',
        '    else:',
        '      refund(amount)',
        '}',
      ];
      const panel = el('g', null, svg);
      el('rect', { x: 420, y: 80, width: 460, height: 290, rx: 14, fill: '#0b1124', stroke: A2, 'stroke-opacity': 0.4 }, panel);
      const hl = el('rect', { x: 424, width: 452, height: 30, rx: 4, fill: A, opacity: 0.18 }, panel);
      code.forEach((s, i) => el('text', { x: 444, y: 120 + i * 32, class: 'mono', 'font-size': 18, fill: i === 0 || i === 7 ? A2 : '#d9e2ff', text: s }, panel));
      const quote = el('g', null, svg);
      el('text', { x: 430, y: 450, class: 'quote', 'font-size': 23, fill: '#fff', text: '\u201cA smart contract is a computerized' }, quote);
      el('text', { x: 430, y: 482, class: 'quote', 'font-size': 23, fill: '#fff', text: 'transaction protocol that executes' }, quote);
      el('text', { x: 430, y: 514, class: 'quote', 'font-size': 23, fill: '#fff', text: 'the terms of a contract.\u201d' }, quote);
      el('text', { x: 430, y: 552, class: 'lbl small dim', text: '\u2014 Nick Szabo, 1994' }, quote);

      return t => {
        K.op(vm, seg(t, 0.2, 0.6)); K.op(panel, seg(t, 0.6, 0.6)); K.op(quote, seg(t, 8, 1));
        const T = (t - 1.2) % 10.5, run = t > 1.2;
        const c = seg(T, 0.3, 1.0);
        const [cx, cy] = K.qb(560, 640, 420, 150, 318, 230, c);
        K.tr(coin, run ? cx : 560, run ? cy : 640, 1, c * 540); K.op(coin, run && T > 0.2 && c < 1 ? 1 : 0);
        let line = 1, txt = 'INSERT';
        if (T > 1.3) { line = 2; txt = 'CHECK'; }
        if (T > 2.2) { line = 3; txt = 'PAID \u2713'; }
        if (T > 4.4) { line = 4; txt = 'CHANGE'; }
        if (T > 5.4) { line = 7; txt = 'THANKS'; }
        if (T > 7.5 || !run) { line = 1; txt = 'INSERT'; }
        set(disp, { text: txt }); set(hl, { y: 98 + line * 32 });
        if (T > 2.2 && !this['_p' + Math.floor((t - 1.2) / 10.5)]) { this['_p' + Math.floor((t - 1.2) / 10.5)] = 1; api.sfx('chime'); }
        const drop = seg(T, 2.4, 0.7, ease.in), slide = seg(T, 3.3, 0.6);
        const fade = seg(T, 6.5, 0.6);
        K.tr(can, 96 + 46 + slide * 60, lerp(160 + 2 * 78, 525, drop), 1, drop * 90);
        K.op(can, run && T > 2.3 ? 1 - fade : 1);
        if (T > 7.2) K.op(can, seg(T, 7.4, 0.5)), K.tr(can, 142, 316, 1);
      };
    },
    details: `
      <p><b>Nick Szabo</b>, a computer scientist with a law degree and an active cypherpunk, introduced the term <b>smart contract</b> in 1994 and developed it in essays such as <i>\u201cSmart Contracts: Building Blocks for Digital Markets\u201d</i> (1996) and <i>\u201cFormalizing and Securing Relationships on Public Networks\u201d</i> (1997).</p>
      <p>His idea: embed contractual clauses (collateral, bonding, delineation of property rights) in hardware and software so that breaching the contract becomes expensive or impossible. The canonical example is the <b>vending machine</b>: a machine that takes coins and dispenses goods according to fixed rules, so that anyone with coins can transact without a trusted clerk.</p>
      <blockquote>\u201cThe canonical real-life example, which we might consider to be the primitive ancestor of smart contracts, is the humble vending machine.\u201d<cite>Nick Szabo, 1996</cite></blockquote>
      <div class="why"><b>Why it matters for Bitcoin:</b> Every bitcoin output is locked by a small program in <b>Bitcoin Script</b>. Multi-signature wallets, time-locks, payment channels and the Lightning Network are smart contracts in Szabo\u2019s sense. Later platforms such as Ethereum made general-purpose smart contracts their central feature.</div>`,
    links: [['Smart contract', 'https://en.wikipedia.org/wiki/Smart_contract'], ['Szabo: Smart Contracts (1994)', 'https://www.fon.hum.uva.nl/rob/Courses/InformationInSpeech/CDROM/Literature/LOTwinterschool2006/szabo.best.vwh.net/smart.contracts.html']],
  });
})();
