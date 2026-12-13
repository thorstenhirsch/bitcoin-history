/* =========================================================================
   Episode 2 · scenes-a.js — Chapters: 2010 → 2014
   Same format as episode 1: metadata, narration lines, an animated SVG
   illustration (a pure function of time t, in seconds) and long-form notes.
   ========================================================================= */
(function () {
  'use strict';
  const { el, set, seg, win, ease, clamp, lerp, mix, rng } = U;
  const S = (window.SCENES = window.SCENES || []);

  function pizza(p, r) {
    const g = el('g', null, p);
    el('circle', { r, fill: '#c98a3a' }, g);
    el('circle', { r: r * 0.86, fill: '#d9482b' }, g);
    el('circle', { r: r * 0.8, fill: '#f4c542' }, g);
    const R = rng(7);
    for (let i = 0; i < 9; i++) {
      const a = R() * Math.PI * 2, d = r * (0.18 + R() * 0.5);
      el('circle', { cx: Math.cos(a) * d, cy: Math.sin(a) * d, r: r * 0.11, fill: '#b8321f' }, g);
    }
    for (let i = 0; i < 4; i++) el('line', { x1: 0, y1: 0, x2: Math.cos(i * Math.PI / 4) * r * 0.86, y2: Math.sin(i * Math.PI / 4) * r * 0.86, stroke: '#a96a26', 'stroke-width': 2, transform: '' }, g);
    for (let i = 0; i < 4; i++) el('line', { x1: 0, y1: 0, x2: -Math.cos(i * Math.PI / 4) * r * 0.86, y2: -Math.sin(i * Math.PI / 4) * r * 0.86, stroke: '#a96a26', 'stroke-width': 2 }, g);
    return g;
  }

  // ----------------------------------------------------------------------
  S.push({
    id: 'pizza', year: 2010, date: '22 May 2010',
    title: 'Bitcoin Pizza Day', who: 'Laszlo Hanyecz',
    accent: '#f7931a', accent2: '#ffd166', mood: 'calm',
    lines: [
      'Bitcoin is a year old and worth almost nothing. Programmer Laszlo Hanyecz offers 10,000 bitcoins to anyone who brings him two pizzas.',
      'Four days later a teenager in California orders two pizzas to Laszlo’s home in Florida and takes the coins: about forty dollars’ worth.',
      'The first well-known purchase of real goods with bitcoin. Every 22 May is now Bitcoin Pizza Day.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      // forum post
      const post = el('g', null, svg);
      el('rect', { x: -400, y: -62, width: 800, height: 124, rx: 12, fill: '#11152a', stroke: '#3a4272', 'stroke-width': 2 }, post);
      el('rect', { x: -400, y: -62, width: 800, height: 30, rx: 12, fill: '#1f2750' }, post);
      el('text', { x: -384, y: -41, class: 'lbl tiny', fill: '#aab6ff', text: 'bitcointalk.org  ·  Pizza for bitcoins?  ·  18 May 2010' }, post);
      const msg = el('text', { x: -380, y: 4, class: 'mono', 'font-size': 19, fill: '#e8ecf6' }, post);
      const msg2 = el('text', { x: -380, y: 36, class: 'mono', 'font-size': 19, fill: '#e8ecf6' }, post);
      const L1 = 'I’ll pay 10,000 bitcoins for a couple of pizzas..', L2 = 'like maybe 2 large ones so I have some left over';
      // wallet coin + counter
      const coin = K.coin(svg, 70, A, '₿');
      const cnt = el('text', { x: 190, y: 440, 'text-anchor': 'middle', class: 'mono', 'font-size': 34, 'font-weight': 700, fill: A }, svg);
      K.label(svg, 190, 476, 'sent by Laszlo', 'lbl small dim');
      // flying coins
      const fly = [];
      for (let i = 0; i < 14; i++) fly.push(K.coin(svg, 16, A, '₿'));
      // pizzas
      const p1 = pizza(svg, 92), p2 = pizza(svg, 92);
      const pl = K.label(svg, 690, 476, '2 large pizzas', 'lbl small dim');
      // prices
      const pr1 = el('g', null, svg);
      el('rect', { x: -170, y: -34, width: 340, height: 68, rx: 34, fill: '#1a1408', stroke: A, 'stroke-width': 2 }, pr1);
      el('text', { y: 9, 'text-anchor': 'middle', class: 'lbl', fill: '#fff', text: 'May 2010:  ≈ $41' }, pr1);
      const pr2 = el('g', null, svg);
      el('rect', { x: -260, y: -34, width: 520, height: 68, rx: 34, fill: '#2a1208', stroke: '#ff5f6d', 'stroke-width': 2 }, pr2);
      el('text', { y: 9, 'text-anchor': 'middle', class: 'lbl', fill: '#fff', text: 'at the November 2021 peak:  ≈ $690,000,000' }, pr2);

      return t => {
        K.pop(post, 450, 100, seg(t, 0.1, 0.6));
        set(msg, { text: K.type(L1, t - 0.8, 26) }); set(msg2, { text: K.type(L2, t - 2.8, 26) });
        K.pop(coin, 190, 330, seg(t, 4, 0.6), Math.sin(t * 1.5) * 6);
        const pay = seg(t, 9.5, 4, ease.out);
        set(cnt, { text: Math.round(10000 - pay * 10000).toLocaleString('en-US') + ' BTC' }); K.op(cnt, seg(t, 4.2, 0.5));
        fly.forEach((c, i) => {
          const f = ((t - 9.5) * 0.55 + i / fly.length) % 1;
          const on = t > 9.5 && t < 14;
          const [x, y] = K.qb(190, 330, 440, 150 - (i % 3) * 30, 690, 330, f);
          K.tr(c, x, y, on ? 1 : 0, f * 360); K.op(c, on ? Math.sin(f * Math.PI) * 1.4 : 0);
        });
        if (t > 9.5 && t < 14 && Math.floor(t * 6) !== this._k) { this._k = Math.floor(t * 6); api.sfx('blip'); }
        const pp = seg(t, 6, 0.8);
        K.pop(p1, 640, 300, pp, t * 6); K.pop(p2, 740, 360, seg(t, 6.3, 0.8), -t * 5);
        K.op(pl, seg(t, 6.8, 0.6));
        K.pop(pr1, 450, 570, seg(t, 13.5, 0.6));
        K.pop(pr2, 450, 645, seg(t, 18, 0.7));
        if (t > 18 && !this._c) { this._c = 1; api.sfx('chime'); }
      };
    },
    details: `
      <p>On <b>18 May 2010</b> Florida programmer <b>Laszlo Hanyecz</b> posted on the Bitcoin forum: <i>“I’ll pay 10,000 bitcoins for a couple of pizzas.. like maybe 2 large ones so I have some left over for the next day.”</i> On <b>22 May</b> he reported success: Jeremy Sturdivant (“jercos”), a 19-year-old in California, had ordered two Papa John’s pizzas to Laszlo’s home in Jacksonville and received the coins, then worth about $41.</p>
      <p>It is widely remembered as the first purchase of physical goods with bitcoin. It also gave bitcoin one of its first real price signals. At the price peak of November 2021 (about $69,000) those 10,000 coins would have been worth around $690 million.</p>
      <p>Laszlo was also a pioneer in another way: he was among the first to mine bitcoin with a graphics card (GPU), which made mining dozens of times faster than with a processor and began the arms race that later led to specialised mining chips (ASICs).</p>
      <div class="why"><b>Why it matters:</b> Money needs to be spent to be money. Pizza Day turned bitcoin from an experiment into something with a price, and it is still celebrated each year on 22 May.</div>`,
    links: [['The original forum thread', 'https://bitcointalk.org/index.php?topic=137.0'], ['Bitcoin Pizza Day (Bitcoin Wiki)', 'https://en.bitcoin.it/wiki/Laszlo_Hanyecz']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'overflow', year: 2010, date: '15 August 2010',
    title: 'The Overflow Bug', who: 'Satoshi Nakamoto · Jeff Garzik',
    accent: '#ff5f6d', accent2: '#5dff9d', mood: 'tension',
    lines: [
      'Block 74,638. A bug lets one transaction create more than 184 billion bitcoins out of thin air. Only 21 million should ever exist.',
      'Within hours Satoshi publishes a fix. Miners switch to it and build a new chain that rejects the bad block.',
      'The honest chain grows longer, overtakes the bad one, and the 184 billion coins vanish. Bitcoin’s first emergency fork.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const big = el('text', { x: 450, y: 92, 'text-anchor': 'middle', class: 'mono', 'font-size': 40, 'font-weight': 700, fill: A }, svg);
      const bigL = K.label(svg, 450, 128, 'new coins created in one transaction (outputs overflowed a 64-bit integer)', 'lbl small dim');
      const W = 74, GAP = 22, X0 = 70, Y_UP = 300, Y_DN = 470, Y_C = 385;
      const mk = (x, y, col, txt) => {
        const g = el('g', null, svg);
        el('rect', { x: -W / 2, y: -W / 2, width: W, height: W, rx: 10, fill: mix(col, '#000000', 0.6), stroke: col, 'stroke-width': 3 }, g);
        el('text', { y: 6, 'text-anchor': 'middle', class: 'mono', 'font-size': 13, fill: '#fff', text: txt }, g);
        K.tr(g, x, y); return g;
      };
      const common = [mk(X0, Y_C, '#8f98b3', '74,636'), mk(X0 + W + GAP, Y_C, '#8f98b3', '74,637')];
      const forkX = X0 + (W + GAP) * 2;
      const up = [], dn = [];
      for (let i = 0; i < 6; i++) up.push(mk(forkX + i * (W + GAP), Y_UP, A, i === 0 ? '74,638' : '…'));
      for (let i = 0; i < 7; i++) dn.push(mk(forkX + i * (W + GAP), Y_DN, A2, i === 0 ? '74,638′' : '…'));
      const lnU = el('path', { d: `M${X0 + W + GAP + W / 2},${Y_C} C${forkX - 20},${Y_C} ${forkX - 60},${Y_UP} ${forkX - W / 2},${Y_UP}`, stroke: A, 'stroke-width': 3, fill: 'none' }, svg);
      const lnD = el('path', { d: `M${X0 + W + GAP + W / 2},${Y_C} C${forkX - 20},${Y_C} ${forkX - 60},${Y_DN} ${forkX - W / 2},${Y_DN}`, stroke: A2, 'stroke-width': 3, fill: 'none' }, svg);
      [lnU, lnD].forEach(n => svg.insertBefore(n, svg.firstChild.nextSibling));
      const tagU = el('text', { x: 860, y: Y_UP - 52, 'text-anchor': 'end', class: 'lbl small', fill: A }, svg);
      const tagD = el('text', { x: 860, y: Y_DN + 66, 'text-anchor': 'end', class: 'lbl small', fill: A2 }, svg);
      const patch = el('g', null, svg);
      el('rect', { x: -88, y: -20, width: 176, height: 40, rx: 20, fill: A2 }, patch);
      el('text', { y: 7, 'text-anchor': 'middle', class: 'lbl small', fill: '#06210f', 'font-weight': 700, text: 'patch v0.3.10' }, patch);
      const end = K.label(svg, 450, 625, 'the longest valid chain wins: the bad block is orphaned', 'lbl');
      const fmt = n => n.toLocaleString('en-US');

      return t => {
        const v = seg(t, 0.5, 3, ease.out);
        const vanish = seg(t, 19, 1.2);
        const n = Math.floor(v * 184467440737);
        set(big, { text: vanish < 1 ? fmt(n) + (v >= 1 ? '.09551616' : '') + ' BTC' : '0 BTC  ✓', fill: vanish > 0.5 ? A2 : A });
        K.op(big, seg(t, 0.3, 0.4)); K.op(bigL, seg(t, 1, 0.5));
        if (t > 0.5 && t < 3.5 && Math.floor(t * 12) !== this._k) { this._k = Math.floor(t * 12); api.sfx('tick'); }
        common.forEach((g, i) => K.pop(g, X0 + i * (W + GAP), Y_C, seg(t, 0.2 + i * 0.2, 0.5)));
        // the bad chain gets a head start …
        const nu = Math.min(up.length, Math.floor(seg(t, 3.5, 9, ease.linear) * up.length + (t > 3.5 ? 1 : 0)));
        // … the patched chain starts later, grows faster and overtakes
        const nd = Math.min(dn.length, Math.floor(seg(t, 9, 8, ease.linear) * dn.length + (t > 9 ? 1 : 0)));
        up.forEach((g, i) => { K.pop(g, forkX + i * (W + GAP), Y_UP, i < nu ? 1 : 0); K.op(g, i < nu ? (1 - vanish * 0.75) : 0); });
        dn.forEach((g, i) => K.pop(g, forkX + i * (W + GAP), Y_DN, i < nd ? 1 : 0));
        K.op(lnU, (nu > 0 ? 1 : 0) * (1 - vanish * 0.75)); K.op(lnD, nd > 0 ? 1 : 0);
        const hu = 74638 + Math.floor(seg(t, 3.5, 13.5, ease.linear) * 52);
        const hd = 74638 + Math.floor(seg(t, 9, 9, ease.linear) * 53);
        set(tagU, { text: nu ? `bad chain · tip ${fmt(hu)}` + (vanish > 0.5 ? ' · orphaned' : '') : '' });
        set(tagD, { text: nd ? `patched chain · tip ${fmt(hd)}` + (hd > hu ? ' · longest ✓' : '') : '' });
        K.pop(patch, forkX + 40, Y_DN + 66, seg(t, 8.5, 0.6));
        if (nd !== this._nd) { this._nd = nd; if (nd) api.sfx('blip'); }
        if (hd > hu && !this._o) { this._o = 1; api.sfx('chime'); }
        K.op(end, seg(t, 19.5, 0.8));
      };
    },
    details: `
      <p>On <b>15 August 2010</b> a transaction in block <b>74,638</b> created two outputs of just over 92 billion bitcoins each, <b>184,467,440,737.09551616 BTC</b> in total. The code that checked whether outputs exceeded inputs added the values in a 64-bit integer, and the huge values overflowed into a small number, so the check passed.</p>
      <p>Jeff Garzik raised the alarm on the forum. Satoshi released a soft-forking fix, <b>version 0.3.10</b>, about five hours after the block. Miners upgraded and began building from block 74,637 again, on a chain that treated the bad transaction as invalid. Because most hash power followed the fix, that chain soon became the longest: it overtook the bad chain at block <b>74,691</b>, and nodes reorganised to it. The 184 billion coins disappeared from history.</p>
      <p>This was the largest reorganisation in Bitcoin’s history and showed how consensus actually works: the software defines what is valid, and the hash power and nodes that run it decide which chain survives.</p>
      <div class="why"><b>Why it matters:</b> A “fork” is when the chain splits. This one was an emergency fork that healed itself in a day. Later forks in this episode will not heal: they become new coins.</div>`,
    links: [['CVE-2010-5139 (Bitcoin Wiki)', 'https://en.bitcoin.it/wiki/CVE-2010-5139'], ['Value overflow incident', 'https://en.bitcoin.it/wiki/Value_overflow_incident']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'vanish', year: 2011, date: 'December 2010 – April 2011',
    title: 'Satoshi Steps Away', who: 'Satoshi Nakamoto · Gavin Andresen',
    accent: '#c9b8ff', accent2: '#f7931a', mood: 'calm',
    lines: [
      'December 2010: payment companies cut off WikiLeaks, and some urge it to take bitcoin. Satoshi warns that the attention could overwhelm the project.',
      'On 12 December Satoshi posts on the forum for the last time. A final email in April 2011: “I’ve moved on to other things.”',
      'Gavin Andresen takes the lead. An estimated million early-mined coins have never moved since.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const sat = K.person(svg, '#6c6fa8', 'Satoshi Nakamoto');
      const hood = el('path', { d: 'M-27,6 C-30,-30 30,-30 27,6 C20,-14 -20,-14 -27,6 Z', fill: '#2b2e55' }, sat);
      const gav = K.person(svg, '#3f8f6a', 'Gavin Andresen');
      const dust = [];
      const R = rng(11);
      for (let i = 0; i < 40; i++) dust.push({ n: el('circle', { r: 2 + R() * 3, fill: A }, svg), x: (R() - 0.5) * 70, y: (R() - 0.3) * 110, vx: (R() - 0.3) * 40, vy: -20 - R() * 50 });
      const key = el('g', null, svg); K.key(key, A2);
      const keyL = K.label(svg, 0, 0, 'the project', 'lbl tiny accent2');
      // mail
      const mail = el('g', null, svg);
      el('rect', { x: -330, y: -58, width: 660, height: 126, rx: 10, fill: '#f1eee6' }, mail);
      el('text', { x: -310, y: -30, class: 'lbl tiny', fill: '#555', text: 'From: Satoshi Nakamoto  ·  April 2011' }, mail);
      const mt = el('text', { x: -310, y: 8, class: 'type', 'font-size': 22, fill: '#222' }, mail);
      const mt2 = el('text', { x: -310, y: 42, class: 'type', 'font-size': 22, fill: '#222' }, mail);
      const MSG = 'I’ve moved on to other things.', MSG2 = 'It’s in good hands with Gavin and everyone.';
      // coins never moved
      const stack = el('g', null, svg);
      for (let i = 0; i < 7; i++) el('ellipse', { cx: 0, cy: -i * 9, rx: 42, ry: 12, fill: i % 2 ? '#7a5a2a' : '#5e461f', stroke: '#9c7a3e' }, stack);
      el('text', { x: 62, y: -22, class: 'lbl small', fill: '#cfd6ea', text: '≈ 1,000,000 BTC' }, stack);
      el('text', { x: 62, y: 2, class: 'lbl tiny', fill: '#8f98b3', text: 'mined 2009–2010 · never moved (estimate)' }, stack);
      const date1 = el('text', { x: 450, y: 70, 'text-anchor': 'middle', class: 'lbl wide accent', text: 'LAST FORUM POST · 12 DECEMBER 2010' }, svg);

      return t => {
        const fade = seg(t, 7, 6);
        K.pop(sat, 230, 280, seg(t, 0.2, 0.7));
        K.op(sat, Math.min(seg(t, 0.2, 0.5) * 3, 1 - fade * 0.88));
        K.op(hood, 1);
        dust.forEach((d, i) => {
          const f = seg(t, 7 + i * 0.1, 3.5, ease.out);
          set(d.n, { cx: 230 + d.x + d.vx * f * 3, cy: 280 + d.y + d.vy * f * 2 });
          K.op(d.n, f > 0 && f < 1 ? (1 - f) * 0.8 : 0);
        });
        K.pop(gav, 670, 280, seg(t, 9, 0.7));
        const kp = seg(t, 10, 3);
        const [kx, ky] = K.qb(270, 330, 450, 200, 610, 350, kp);
        K.tr(key, kx, ky, 1, kp * 20); K.op(key, seg(t, 2, 0.5) * (kp > 0.99 ? 1 : 1));
        set(keyL, { x: kx, y: ky - 26 }); K.op(keyL, seg(t, 2, 0.5));
        K.op(date1, win(t, 3, 9.5));
        K.pop(mail, 450, 110, seg(t, 9.5, 0.6));
        set(mt, { text: K.type(MSG, t - 10, 22) }); set(mt2, { text: K.type(MSG2, t - 11.6, 22) });
        K.pop(stack, 300, 610, seg(t, 16, 0.7));
        if (t > 9.5 && !this._m) { this._m = 1; api.sfx('chime'); }
        if (t > 10 && t < 13.5 && Math.floor(t * 10) !== this._k) { this._k = Math.floor(t * 10); api.sfx('tick'); }
      };
    },
    details: `
      <p>In early December 2010, after payment companies stopped processing donations to <b>WikiLeaks</b>, forum members urged it to accept bitcoin. Satoshi pushed back: <i>“No, don’t ‘bring it on’. The project needs to grow gradually so the software can be strengthened along the way. I make this appeal to WikiLeaks not to try to use Bitcoin.”</i> On 11 December, after PC World covered the idea, Satoshi wrote: <i>“It would have been nice to get this attention in any other context. WikiLeaks has kicked the hornet’s nest, and the swarm is headed towards us.”</i></p>
      <p>Satoshi’s last public forum post was on <b>12 December 2010</b>, announcing version 0.3.19 and its DoS fixes. Private emails continued for a few months. In <b>April 2011</b> Satoshi wrote to developer Mike Hearn: <i>“I’ve moved on to other things. It’s in good hands with Gavin and everyone.”</i> <b>Gavin Andresen</b> had already taken over as lead maintainer and, at Satoshi’s request, as the public face of the project.</p>
      <p>Analysis of the earliest blocks (the “Patoshi pattern” found by Sergio Demian Lerner) suggests that a single miner, widely believed to be Satoshi, mined roughly a million bitcoins in 2009–2010. Those coins have never been spent.</p>
      <div class="why"><b>Why it matters:</b> Bitcoin lost its founder and kept running. With no leader to appeal to, every later dispute in this episode had to be settled by rough consensus among users, developers and miners, or by a fork.</div>`,
    links: [['Satoshi’s posts (Satoshi Nakamoto Institute)', 'https://satoshi.nakamotoinstitute.org/posts/'], ['The Patoshi pattern', 'https://bitslog.com/2013/04/17/the-well-deserved-fortune-of-satoshi-nakamoto/']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'altcoins', year: 2011, date: 'April 2011 – August 2012',
    title: 'The First Altcoins', who: 'Namecoin · Litecoin · Peercoin',
    accent: '#a6e3ff', accent2: '#ffd166', mood: 'calm',
    lines: [
      'Bitcoin’s code is open source. Anyone can copy it, change a few settings and launch a new chain with its own genesis block.',
      'Namecoin stores domain names. Litecoin bets on faster blocks and a different hash. Peercoin introduces proof-of-stake.',
      'Hundreds more follow. The word “altcoin” is born, and a lasting question: when is a copy an improvement?',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const root = [450, 640];
      const trunk = K.drawable(svg, `M${root[0]},${root[1]} L450,380`, { stroke: '#f7931a', 'stroke-width': 10, 'stroke-linecap': 'round' });
      const btc = K.coin(svg, 54, '#f7931a', '₿');
      K.label(svg, 450, 600, 'bitcoin/src', 'lbl small mono dim');
      const B = [
        { x: 150, y: 210, c: '#4d8fd6', s: 'NMC', name: 'Namecoin · Apr 2011', diff: '+ name registry (.bit)', from: 520 },
        { x: 450, y: 150, c: '#c8ccd4', s: 'Ł', name: 'Litecoin · Oct 2011', diff: '2.5-min blocks · scrypt', from: 470 },
        { x: 750, y: 210, c: '#3cb054', s: 'PPC', name: 'Peercoin · Aug 2012', diff: '+ proof-of-stake', from: 430 },
      ];
      B.forEach(b => {
        b.path = K.drawable(svg, `M450,${b.from} C450,${b.from - 80} ${b.x},${b.y + 140} ${b.x},${b.y + 60}`, { stroke: b.c, 'stroke-width': 6, 'stroke-linecap': 'round' });
        b.coin = K.coin(svg, 46, b.c, b.s);
        b.l1 = K.label(svg, b.x, b.y - 78, b.name, 'lbl small');
        b.l2 = K.label(svg, b.x, b.y - 58, b.diff, 'lbl tiny dim');
      });
      // the swarm of later copies
      const R = rng(42), swarm = [];
      for (let i = 0; i < 90; i++) {
        const a = Math.PI * (1.05 + R() * 0.9), d = 250 + R() * 190;
        swarm.push({ n: el('circle', { r: 3 + R() * 6, fill: mix(A, ['#ff5f6d', '#ffd166', '#8c8cff', '#5dff9d'][i % 4], R()) }, svg), x: 450 + Math.cos(a) * d, y: 520 + Math.sin(a) * d * 0.95, at: 11 + R() * 6 });
      }
      const cnt = el('text', { x: 720, y: 610, 'text-anchor': 'middle', class: 'lbl wide accent' }, svg);
      [btc].forEach(n => svg.appendChild(n));

      return t => {
        K.draw(trunk, seg(t, 0.2, 1));
        K.pop(btc, 450, 400, seg(t, 0.8, 0.6));
        B.forEach((b, i) => {
          const a = 3 + i * 2.2;
          K.draw(b.path, seg(t, a, 1.2));
          K.pop(b.coin, b.x, b.y, seg(t, a + 1, 0.6), Math.sin(t + i) * 8);
          K.op(b.l1, seg(t, a + 1.3, 0.5)); K.op(b.l2, seg(t, a + 1.5, 0.5));
          if (t > a + 1 && !this['_b' + i]) { this['_b' + i] = 1; api.sfx('chime'); }
        });
        let shown = 0;
        swarm.forEach(s => { const p = seg(t, s.at, 0.5); if (p > 0) shown++; K.pop(s.n, s.x + Math.sin(t + s.at) * 4, s.y, p); K.op(s.n, p * 0.55); });
        set(cnt, { text: shown ? `+ ${Math.round(shown * 7)} MORE COPIES…` : '' });
        if (shown && shown !== this._s && shown % 6 === 0) { this._s = shown; api.sfx('blip'); }
      };
    },
    details: `
      <p><b>Namecoin</b> (April 2011) was the first fork of Bitcoin’s code. It used the blockchain as a decentralised registry for <code>.bit</code> domain names and, together with Bitcoin, pioneered <b>merged mining</b>, letting miners secure both chains with the same work.</p>
      <p><b>Litecoin</b> (October 2011), by Google engineer <b>Charlie Lee</b>, changed the block time from 10 minutes to 2.5 and replaced SHA-256 with the <b>scrypt</b> hash, intended to keep mining accessible to ordinary computers. It became the “silver to Bitcoin’s gold” and a testbed for upgrades such as SegWit.</p>
      <p><b>Peercoin</b> (August 2012), by the pseudonymous Sunny King and Scott Nadal, was the first to use <b>proof-of-stake</b>: blocks are produced in proportion to coins held rather than computing power spent. The idea would return ten years later, at the heart of Ethereum.</p>
      <p>These are forks of the <i>code</i>, starting new chains from a new genesis block. Later chapters show forks of the <i>chain</i> itself, where a coin splits and everyone holding it ends up with both.</p>
      <div class="why"><b>Why it matters:</b> Open source made experimentation free. Most altcoins faded, many were scams, but the best ideas, from merged mining to proof-of-stake, shaped everything that followed.</div>`,
    links: [['Namecoin', 'https://www.namecoin.org/'], ['Litecoin (Wikipedia)', 'https://en.wikipedia.org/wiki/Litecoin'], ['Peercoin paper (PDF)', 'https://www.peercoin.net/read/papers/peercoin-paper.pdf']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'vitalik', year: 2013, date: 'November 2013',
    title: 'A World Computer', who: 'Vitalik Buterin',
    accent: '#8c8cff', accent2: '#5dffe0', mood: 'hope',
    lines: [
      'Vitalik Buterin, 19, co-founder of Bitcoin Magazine, studies projects built on Bitcoin. Each needs a feature Bitcoin’s scripting cannot express.',
      'He argues for a general programming language on a blockchain, but cannot win support for building it into Bitcoin.',
      'So he writes his own whitepaper: Ethereum, a blockchain that can run any program. A world computer.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      // calculator: Bitcoin Script
      const calc = el('g', null, svg);
      el('rect', { x: -120, y: -170, width: 240, height: 340, rx: 22, fill: '#2a1d08', stroke: '#f7931a', 'stroke-width': 3 }, calc);
      el('rect', { x: -96, y: -146, width: 192, height: 56, rx: 8, fill: '#0e1a0e' }, calc);
      const calcT = el('text', { x: 84, y: -108, 'text-anchor': 'end', class: 'mono', 'font-size': 16, fill: '#8fff9d', text: 'OP_CHECKSIG ✓' }, calc);
      const keys = ['DUP', 'HASH160', 'EQUAL', 'VERIFY', 'IF', 'ELSE', 'CHECKSIG', 'MULTISIG', 'RETURN'];
      keys.forEach((k, i) => {
        const x = -80 + (i % 3) * 80, y = -50 + Math.floor(i / 3) * 62;
        el('rect', { x: x - 34, y: y - 22, width: 68, height: 44, rx: 8, fill: '#4a3512' }, calc);
        el('text', { x, y: 5, 'text-anchor': 'middle', class: 'mono', 'font-size': 11, fill: '#ffd9a0', text: k, transform: `translate(0,${y})` }, calc);
      });
      el('text', { x: 0, y: 150, 'text-anchor': 'middle', class: 'lbl tiny', fill: '#ffb347', text: 'no loops · on purpose' }, calc);
      const calcL = K.label(svg, 200, 560, 'Bitcoin Script', 'lbl accent2');
      const calcL2 = K.label(svg, 200, 586, 'small, safe, limited', 'lbl small dim');
      // computer: EVM
      const pc = el('g', null, svg);
      el('rect', { x: -190, y: -150, width: 380, height: 260, rx: 16, fill: '#12122e', stroke: A, 'stroke-width': 3 }, pc);
      el('rect', { x: -40, y: 110, width: 80, height: 40, fill: '#262660' }, pc);
      el('rect', { x: -110, y: 150, width: 220, height: 14, rx: 7, fill: '#262660' }, pc);
      const code = ['contract Anything {', '  function run() {', '    while (true) {', '      // any logic', '    }', '  }', '}'];
      const codeT = code.map((c, i) => el('text', { x: -166, y: -112 + i * 30, class: 'mono', 'font-size': 18, fill: i === 2 ? A2 : '#cfd6ea' }, pc));
      const pcL = K.label(svg, 650, 560, 'Ethereum: Turing-complete', 'lbl accent');
      const pcL2 = K.label(svg, 650, 586, 'any program, paid for with “gas”', 'lbl small dim');
      // the whitepaper
      const wp = el('g', null, svg);
      K.doc(wp, '#e9e6ff', 120, 150, 6);
      el('text', { x: -42, y: -48, class: 'lbl small', fill: '#2a2a6a', 'font-weight': 700, text: 'Ethereum' }, wp);
      // apps orbiting
      const apps = ['tokens', 'names', 'DAOs', 'games', 'insurance', 'exchanges'].map(n => {
        const g = el('g', null, svg);
        el('rect', { x: -54, y: -16, width: 108, height: 32, rx: 16, fill: '#1c1c48', stroke: A2, 'stroke-width': 1.5 }, g);
        el('text', { y: 6, 'text-anchor': 'middle', class: 'lbl tiny', fill: A2, text: n }, g);
        return g;
      });
      const vs = K.label(svg, 420, 330, '→', 'lbl big dim');

      return t => {
        K.pop(calc, 200, 320, seg(t, 0.3, 0.7));
        set(calcT, { text: ['OP_CHECKSIG ✓', 'OP_EQUAL ✓', 'loop? ✗'][Math.floor(t / 1.6) % 3] });
        K.op(calcL, seg(t, 0.8, 0.5)); K.op(calcL2, seg(t, 1, 0.5));
        K.op(vs, seg(t, 6, 0.5));
        K.pop(pc, 650, 300, seg(t, 6.5, 0.7));
        codeT.forEach((c, i) => set(c, { text: K.type(code[i], t - 7.2 - i * 0.45, 30) }));
        K.op(pcL, seg(t, 7, 0.5)); K.op(pcL2, seg(t, 7.3, 0.5));
        K.pop(wp, 450, 120, seg(t, 15, 0.7), Math.sin(t) * 3);
        apps.forEach((g, i) => {
          const a = t * 0.35 + i / apps.length * Math.PI * 2;
          const p = seg(t, 16 + i * 0.3, 0.6);
          K.pop(g, 650 + Math.cos(a) * 250, 300 + Math.sin(a) * 175, p);
        });
        if (t > 15 && !this._c) { this._c = 1; api.sfx('chime'); }
        if (t > 7.2 && t < 10.5 && Math.floor(t * 9) !== this._k) { this._k = Math.floor(t * 9); api.sfx('tick'); }
      };
    },
    details: `
      <p><b>Vitalik Buterin</b>, born in 1994 in Russia and raised in Canada, discovered Bitcoin at 17. In 2011–2012 he co-founded <b>Bitcoin Magazine</b> and wrote much of it. In 2013 he travelled to meet projects that were building new applications <i>on top of</i> Bitcoin: coloured coins, Mastercoin, name registries.</p>
      <p>Each project needed its own special transaction types. Bitcoin’s scripting language is deliberately small: it has no loops, and it can check signatures and hashes but cannot hold general state. Buterin argued for a general programming language instead. In his own words, he wanted a more capable scripting layer for Bitcoin and “failed to gain agreement”; the Mastercoin team did not adopt his proposals either.</p>
      <p>So in <b>late 2013</b> he wrote the <b>Ethereum whitepaper</b>: <i>“What Ethereum intends to provide is a blockchain with a built-in fully fledged Turing-complete programming language that can be used to create ‘contracts’ that can be used to encode arbitrary state transition functions.”</i> Every computation costs <b>gas</b>, paid in ether, so infinite loops simply run out of money.</p>
      <p>The idea brings Nick Szabo’s 1994 <b>smart contracts</b> (episode 1) to life on a public blockchain.</p>
      <div class="why"><b>Why it matters:</b> This is the great fork in ideas: Bitcoin chose to be a small, conservative money layer; Ethereum chose to be a general-purpose computer. Most of the rest of this episode follows from that split.</div>`,
    links: [['Ethereum whitepaper', 'https://ethereum.org/en/whitepaper/'], ['Ethereum history and founding', 'https://ethereum.org/en/ethereum-history-founder-and-ownership/']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'doge', year: 2013, date: '6 December 2013',
    title: 'Much Wow: Dogecoin', who: 'Billy Markus · Jackson Palmer',
    accent: '#e1b303', accent2: '#ff8bd1', mood: 'hope',
    lines: [
      'Two software engineers, Billy Markus and Jackson Palmer, turn a popular dog meme into a cryptocurrency, as a joke: Dogecoin.',
      'Its friendly community tips strangers and raises money to send Jamaica’s bobsled team to the 2014 Winter Olympics.',
      'The first memecoin. Nobody would have guessed that a joke would one day be worth tens of billions.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      // an original, friendly shiba
      const dog = el('g', null, svg);
      const fur = '#d99a3a', cream = '#f6e3c3';
      el('path', { d: 'M-118,-40 L-96,-150 L-36,-92 Z', fill: fur }, dog);
      el('path', { d: 'M118,-40 L96,-150 L36,-92 Z', fill: fur }, dog);
      el('path', { d: 'M-100,-58 L-92,-126 L-52,-90 Z', fill: '#f2b8a0' }, dog);
      el('path', { d: 'M100,-58 L92,-126 L52,-90 Z', fill: '#f2b8a0' }, dog);
      el('ellipse', { cx: 0, cy: 0, rx: 140, ry: 118, fill: fur }, dog);
      el('path', { d: 'M-120,30 C-90,120 90,120 120,30 C80,60 40,10 0,22 C-40,10 -80,60 -120,30 Z', fill: cream }, dog);
      el('ellipse', { cx: 0, cy: 44, rx: 62, ry: 46, fill: cream }, dog);
      const eyeL = el('ellipse', { cx: -50, cy: -14, rx: 12, ry: 13, fill: '#2a1a10' }, dog);
      const eyeR = el('ellipse', { cx: 50, cy: -14, rx: 12, ry: 13, fill: '#2a1a10' }, dog);
      el('circle', { cx: -46, cy: -18, r: 4, fill: '#fff' }, dog); el('circle', { cx: 54, cy: -18, r: 4, fill: '#fff' }, dog);
      el('path', { d: 'M-50,-42 q8,-8 18,-2 M50,-42 q-8,-8 -18,-2', stroke: cream, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, dog);
      el('ellipse', { cx: 0, cy: 22, rx: 16, ry: 11, fill: '#2a1a10' }, dog);
      el('path', { d: 'M-24,46 Q-12,58 0,40 Q12,58 24,46', stroke: '#2a1a10', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, dog);
      const coin = K.coin(svg, 62, A, 'Ð');
      const words = [['such coin', -260, -170, '#ff8bd1'], ['much wow', 250, -190, '#5dffe0'], ['very currency', -300, 150, '#8c8cff'], ['so tip', 290, 120, '#ff5f6d'], ['wow', 40, -250, '#5dff9d'], ['plz olympics', 260, 250, '#ffd166']];
      const W = words.map(([w, x, y, c]) => ({ n: el('text', { x: 0, y: 0, 'text-anchor': 'middle', fill: c, 'font-size': 30, style: 'font-family:"Comic Sans MS","Chalkboard SE","Comic Neue",cursive', text: w }, svg), x, y }));
      const sled = el('g', null, svg);
      el('path', { d: 'M-90,0 Q-110,-30 -70,-34 H70 Q100,-34 96,0 Z', fill: '#2a9d4b' }, sled);
      el('path', { d: 'M-70,-34 H70', stroke: '#ffd400', 'stroke-width': 6 }, sled);
      el('path', { d: 'M-100,10 H100 Q118,10 112,-4', stroke: '#cfd6ea', 'stroke-width': 4, fill: 'none' }, sled);
      const sledL = K.label(svg, 0, 0, 'Sochi 2014 · funded in DOGE', 'lbl tiny dim');

      return t => {
        K.pop(dog, 450, 330, seg(t, 0.2, 0.8), Math.sin(t * 0.8) * 6 - 6);
        const blink = (t % 4) > 3.85 ? 0.15 : 1;
        eyeL.setAttribute('ry', 13 * blink); eyeR.setAttribute('ry', 13 * blink);
        K.pop(coin, 450 + Math.cos(t * 0.9) * 280, 330 + Math.sin(t * 0.9) * 210, seg(t, 3, 0.6), t * 40);
        W.forEach((w, i) => {
          const p = seg(t, 1.5 + i * 1.1, 0.5);
          K.pop(w.n, 450 + w.x + Math.sin(t * 1.3 + i) * 6, 330 + w.y + Math.cos(t * 1.1 + i) * 6, p, Math.sin(i * 2.3) * 10);
          if (p > 0 && !this['_w' + i]) { this['_w' + i] = 1; api.sfx('blip'); }
        });
        const sp = seg(t, 9.5, 6, ease.linear);
        K.tr(sled, -150 + sp * 1200, 620, 0.8); K.op(sled, sp > 0 && sp < 1 ? 1 : 0);
        set(sledL, { x: -150 + sp * 1200, y: 660 }); K.op(sledL, sp > 0 && sp < 1 ? 1 : 0);
      };
    },
    details: `
      <p><b>Dogecoin</b> launched on <b>6 December 2013</b>. IBM engineer <b>Billy Markus</b> forked the code of Luckycoin, itself a Litecoin derivative, and Adobe marketer <b>Jackson Palmer</b> supplied the joke: the “doge” meme of a shiba inu surrounded by broken English in Comic Sans. It had one-minute blocks, scrypt mining and a very large, inflationary supply.</p>
      <p>The community became famous for generosity and for not taking itself seriously. In January 2014 it raised about $30,000 in Dogecoin to send the <b>Jamaican bobsled team</b> to the Sochi Winter Olympics, and later sponsored a NASCAR car. Since 2014 Dogecoin has been merge-mined with Litecoin.</p>
      <p>Both founders stepped away early. In 2021, boosted by social media and Elon Musk, Dogecoin’s market value briefly approached $90 billion (see “Memecoin Mania” later in this episode).</p>
      <div class="why"><b>Why it matters:</b> Dogecoin proved that culture and community can give a coin value regardless of technology, the template for every memecoin that followed.</div>`,
    links: [['Dogecoin (Wikipedia)', 'https://en.wikipedia.org/wiki/Dogecoin'], ['dogecoin.com', 'https://dogecoin.com/']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'gox', year: 2014, date: 'February 2014',
    title: 'The Fall of Mt. Gox', who: 'Tokyo · Mark Karpelès',
    accent: '#ff5f6d', accent2: '#ffcf4a', mood: 'tension',
    lines: [
      'Mt. Gox in Tokyo has become the largest bitcoin exchange in the world. In February 2014 it halts all withdrawals.',
      'Then it files for bankruptcy: about 850,000 bitcoins are gone, most stolen over years without anyone noticing.',
      'The lesson echoes through crypto for years: not your keys, not your coins.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const bank = el('g', null, svg);
      K.bank(bank, '#5a6080', 300);
      el('text', { y: -120, 'text-anchor': 'middle', class: 'lbl', fill: '#fff', 'font-weight': 700, text: 'MT. GOX' }, bank);
      const crack = K.drawable(svg, 'M450,180 L430,250 L470,300 L440,380 L475,450', { stroke: '#05060d', 'stroke-width': 6 });
      // queue of customers
      const q = [];
      for (let i = 0; i < 5; i++) q.push(K.person(svg, ['#4f7cff', '#3fb37f', '#c46cff', '#ff8a5c', '#5dc8ff'][i]));
      // leak: coins draining out of the back
      const leak = [];
      for (let i = 0; i < 10; i++) leak.push(K.coin(svg, 14, '#f7931a', '₿'));
      const sign = el('g', null, svg);
      el('rect', { x: -170, y: -30, width: 340, height: 60, rx: 6, fill: A, stroke: '#fff', 'stroke-width': 3 }, sign);
      el('text', { y: 9, 'text-anchor': 'middle', class: 'lbl', fill: '#fff', 'font-weight': 700, text: 'WITHDRAWALS HALTED' }, sign);
      const miss = el('text', { x: 450, y: 80, 'text-anchor': 'middle', class: 'mono', 'font-size': 36, 'font-weight': 700, fill: A }, svg);
      const found = el('text', { x: 450, y: 118, 'text-anchor': 'middle', class: 'lbl small', fill: A2 }, svg);
      const motto = K.label(svg, 450, 640, 'not your keys, not your coins', 'lbl big serif accent2');

      return t => {
        K.pop(bank, 450, 330, seg(t, 0.2, 0.7), t > 9 ? Math.sin(t * 9) * seg(t, 9, 0.3) * (1 - seg(t, 9.3, 1)) * 2 : 0);
        q.forEach((p, i) => K.pop(p, 150 + i * 60 - (i > 2 ? 0 : 0), 520, seg(t, 1 + i * 0.25, 0.5)));
        q.forEach((p, i) => { if (i > 2) K.pop(p, 640 + (i - 3) * 70, 520, seg(t, 1 + i * 0.25, 0.5)); });
        leak.forEach((c, i) => {
          const f = ((t * 0.35) + i / leak.length) % 1;
          const on = t > 2 && t < 15;
          K.tr(c, 610 + f * 230, 420 + f * f * 160, on ? 1 : 0, f * 400); K.op(c, on ? (1 - f) * 0.9 : 0);
        });
        K.draw(crack, seg(t, 8.5, 1.5));
        K.pop(sign, 450, 205, seg(t, 4.5, 0.6), Math.sin(t * 2) * 3);
        if (t > 4.5 && !this._s) { this._s = 1; api.sfx('thump'); }
        const m = Math.round(seg(t, 8, 4, ease.out) * 850000);
        set(miss, { text: m ? `missing: ${m.toLocaleString('en-US')} BTC` : '' });
        set(found, { text: t > 13 ? 'March 2014: 200,000 BTC found in an old wallet · ≈ 650,000 lost' : '' });
        K.op(found, seg(t, 13, 0.6));
        K.op(motto, seg(t, 16, 0.8));
        if (t > 16 && !this._m) { this._m = 1; api.sfx('chime'); }
      };
    },
    details: `
      <p><b>Mt. Gox</b> began in 2007 as a site meant for trading <i>Magic: The Gathering</i> cards (“Magic: The Gathering Online eXchange”). In 2010 its creator Jed McCaleb turned it into a bitcoin exchange and in 2011 sold it to <b>Mark Karpelès</b>. By 2013 it handled the majority of all bitcoin trading.</p>
      <p>On <b>7 February 2014</b> Mt. Gox halted bitcoin withdrawals, blaming “transaction malleability”. On 24 February trading stopped and the website went blank, and on <b>28 February</b> it filed for bankruptcy in Tokyo, reporting that about <b>850,000 BTC</b> (roughly 750,000 belonging to customers) were missing, then worth around $450 million. In March it found about <b>200,000 BTC</b> in an old-format wallet. Investigations later showed that most of the coins had been stolen from its hot wallet gradually, starting in 2011, while its books were not reconciled.</p>
      <p>Creditors waited a decade: repayments from the remaining coins only began in 2024.</p>
      <div class="why"><b>Why it matters:</b> Bitcoin itself was never hacked; a company holding other people’s keys failed. “Not your keys, not your coins” became a creed, pushing hardware wallets and self-custody, and the same lesson would be taught again by FTX at the end of this episode.</div>`,
    links: [['Mt. Gox (Wikipedia)', 'https://en.wikipedia.org/wiki/Mt._Gox'], ['CBC: Mt. Gox finds 200,000 bitcoins', 'https://www.cbc.ca/news/science/bitcoin-exchange-mt-gox-finds-200k-of-its-missing-bitcoins-1.2581232']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'monero', year: 2014, date: '18 April 2014',
    title: 'Privacy Coins: Monero', who: 'CryptoNote · Monero · Zcash',
    accent: '#ff6600', accent2: '#aab6ff', mood: 'calm',
    lines: [
      'Every bitcoin transaction is public forever. Once an address is linked to a name, anyone can follow the money.',
      'Monero, built on the CryptoNote code, hides the sender among decoys with ring signatures and the receiver with one-time addresses.',
      'In 2016 Zcash follows with zero-knowledge proofs. Privacy, the cypherpunks’ first demand, gets its own branch.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      el('line', { x1: 450, y1: 60, x2: 450, y2: 640, stroke: '#fff', 'stroke-opacity': 0.12, 'stroke-width': 2 }, svg);
      K.label(svg, 225, 50, 'transparent ledger', 'lbl wide');
      K.label(svg, 675, 50, 'ring signature', 'lbl wide accent');
      // left: traceable graph
      const R = rng(5), nodes = [];
      for (let i = 0; i < 9; i++) nodes.push({ x: 70 + (i % 3) * 150 + R() * 40, y: 150 + Math.floor(i / 3) * 150 + R() * 40 });
      const edges = [[0, 4], [1, 4], [4, 5], [4, 7], [2, 5], [5, 8], [3, 7], [7, 8], [6, 7]];
      const path = [0, 4, 7, 8];
      const E = edges.map(([a, b]) => el('line', { x1: nodes[a].x, y1: nodes[a].y, x2: nodes[b].x, y2: nodes[b].y, stroke: '#8f98b3', 'stroke-width': 2, opacity: 0.4 }, svg));
      const N = nodes.map((n, i) => {
        const g = el('g', null, svg);
        el('rect', { x: -40, y: -15, width: 80, height: 30, rx: 6, fill: '#1a1f38', stroke: '#8f98b3' }, g);
        el('text', { y: 5, 'text-anchor': 'middle', class: 'mono', 'font-size': 12, fill: '#cfd6ea', text: '1' + U.sha256('a' + i).slice(0, 5) }, g);
        return g;
      });
      const tag = el('g', null, svg);
      el('rect', { x: -40, y: -14, width: 80, height: 28, rx: 14, fill: '#ff5f6d' }, tag);
      el('text', { y: 5, 'text-anchor': 'middle', class: 'lbl tiny', fill: '#fff', 'font-weight': 700, text: 'Alice' }, tag);
      const lens = el('g', null, svg);
      el('circle', { r: 34, fill: '#fff', 'fill-opacity': 0.08, stroke: '#fff', 'stroke-width': 5 }, lens);
      el('line', { x1: 24, y1: 24, x2: 52, y2: 52, stroke: '#fff', 'stroke-width': 8, 'stroke-linecap': 'round' }, lens);
      // right: ring
      const C = [675, 330], RR = 150, ring = [];
      const ringL = el('circle', { cx: C[0], cy: C[1], r: RR, fill: 'none', stroke: A, 'stroke-width': 2, 'stroke-dasharray': '6 8' }, svg);
      for (let i = 0; i < 11; i++) {
        const a = -Math.PI / 2 + i / 11 * Math.PI * 2;
        const g = K.person(svg, i === 6 ? mix(A, '#ffffff', 0.15) : A);
        ring.push({ g, x: C[0] + Math.cos(a) * RR, y: C[1] + Math.sin(a) * RR - 30 });
      }
      const qm = K.label(svg, 0, 30, '?', 'lbl huge accent');
      const sig = K.label(svg, 675, 545, 'one of these 11 signed · nobody can tell which', 'lbl small');
      const stealth = K.label(svg, 675, 580, 'receiver: a fresh one-time address', 'lbl small dim');
      const amt = K.label(svg, 675, 615, 'amount: hidden (RingCT, 2017)', 'lbl small dim');

      return t => {
        N.forEach((g, i) => K.pop(g, nodes[i].x, nodes[i].y, seg(t, 0.2 + i * 0.08, 0.4)));
        E.forEach(e => K.op(e, seg(t, 1, 0.5) * 0.4));
        const tp = seg(t, 2.5, 0.5);
        K.pop(tag, nodes[0].x, nodes[0].y - 34, tp);
        // follow the money along the path
        const f = clamp((t - 3.5) / 5) * (path.length - 1);
        const k = Math.min(path.length - 2, Math.floor(f)), r = f - k;
        const a = nodes[path[k]], b = nodes[path[k + 1]];
        K.tr(lens, lerp(a.x, b.x, r), lerp(a.y, b.y, r), 1); K.op(lens, seg(t, 3.2, 0.4));
        path.slice(1).forEach((pi, j) => { const ei = edges.findIndex(([x, y]) => (x === path[j] && y === pi)); if (ei >= 0 && f > j + 0.6) set(E[ei], { stroke: '#ff5f6d', opacity: 1, 'stroke-width': 4 }); });
        if (Math.floor(f) !== this._f && t > 3.5 && t < 8.5) { this._f = Math.floor(f); api.sfx('blip'); }
        K.op(ringL, seg(t, 8.5, 0.6));
        ring.forEach((p, i) => { K.pop(p.g, p.x, p.y, seg(t, 9 + i * 0.12, 0.5)); });
        const glow = 0.75 + 0.25 * Math.sin(t * 3);
        ring.forEach((p, i) => { if (t > 11) K.op(p.g, glow); });
        K.pop(qm, C[0], C[1], seg(t, 11, 0.5));
        K.op(sig, seg(t, 11.5, 0.5)); K.op(stealth, seg(t, 13, 0.5)); K.op(amt, seg(t, 14, 0.5));
        if (t > 11 && !this._c) { this._c = 1; api.sfx('chime'); }
      };
    },
    details: `
      <p>Bitcoin is pseudonymous, not anonymous: every transaction stays public forever, and chain-analysis companies became very good at linking addresses to people.</p>
      <p><b>Monero</b> (XMR) launched on <b>18 April 2014</b> as “BitMonero”, a fork of <b>Bytecoin</b>, the first coin built on the <b>CryptoNote</b> protocol (whose whitepaper is signed by the pseudonymous Nicolas van Saberhagen). A community of developers soon took it over from its anonymous launcher, “thankful_for_today”. It is <i>not</i> a fork of Bitcoin: its code and its genesis block are its own.</p>
      <p>Monero hides the <b>sender</b> with <b>ring signatures</b> (a signature that proves that one of a group of possible senders signed, without revealing which; rings have a fixed size of 11 since 2019 and 16 since 2022), the <b>receiver</b> with one-time <b>stealth addresses</b>, and, since 2017, the <b>amount</b> with Ring Confidential Transactions. Privacy is the default for everyone, not an option.</p>
      <p><b>Zcash</b> (launched 28 October 2016) took another route: <b>zk-SNARKs</b>, zero-knowledge proofs that a transaction is valid without revealing who, to whom or how much. Its launch needed a “trusted setup” ceremony in which participants generated and then destroyed secret key material.</p>
      <div class="why"><b>Why it matters:</b> Eric Hughes wrote in 1993 that “privacy is necessary for an open society in the electronic age”. Privacy coins carry that idea on, and have been delisted from many exchanges because of it.</div>`,
    links: [['Monero: moneropedia', 'https://www.getmonero.org/resources/moneropedia/'], ['CryptoNote whitepaper (PDF)', 'https://bytecoin.org/old/whitepaper.pdf'], ['Zcash protocol', 'https://z.cash/learn/']],
  });
})();
