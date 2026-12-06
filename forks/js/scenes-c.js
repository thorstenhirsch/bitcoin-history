/* =========================================================================
   Episode 2 · scenes-c.js — Chapters: 2020 → November 2022, plus the
   live finale.
   ========================================================================= */
(function () {
  'use strict';
  const { el, set, seg, win, ease, clamp, lerp, mix, rng } = U;
  const S = window.SCENES;
  const fmt = n => Math.round(n).toLocaleString('en-US');

  /** Polyline path from normalised points inside a box. */
  function chartPath(pts, X0, X1, Y0, Y1) {
    return pts.map(([x, y], i) => (i ? 'L' : 'M') + (X0 + x * (X1 - X0)).toFixed(1) + ',' + (Y0 - y * (Y0 - Y1)).toFixed(1)).join(' ');
  }

  // ----------------------------------------------------------------------
  S.push({
    id: 'defi', year: 2020, date: 'Summer 2020',
    title: 'DeFi Summer', who: 'MakerDAO · Uniswap · Compound',
    accent: '#ff4fa3', accent2: '#5dffe0', mood: 'hope',
    lines: [
      'Finance without bankers: Ethereum contracts lend, borrow and trade around the clock. MakerDAO issues the DAI stablecoin.',
      'Uniswap needs no order book. A pool keeps the product of two token balances constant: x times y equals k.',
      'In June 2020 Compound starts paying users in its own token. “Yield farming” explodes; DeFi grows more than tenfold in a year.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      // x*y = k
      const X0 = 70, Y0 = 560, W = 380, H = 400, k = 0.12;
      el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, stroke: '#fff', 'stroke-opacity': 0.3, 'stroke-width': 2 }, svg);
      el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - H, stroke: '#fff', 'stroke-opacity': 0.3, 'stroke-width': 2 }, svg);
      K.label(svg, X0 + W, Y0 + 28, 'ETH in pool  (x)', 'lbl tiny dim', 'end');
      K.label(svg, X0 - 10, Y0 - H - 12, 'DAI in pool  (y)', 'lbl tiny dim', 'start');
      let d = '';
      for (let i = 0; i <= 60; i++) { const x = 0.12 + i / 60 * 0.88, y = k / x; d += (i ? 'L' : 'M') + (X0 + x * W).toFixed(1) + ',' + (Y0 - Math.min(1.05, y) * H).toFixed(1); }
      const curve = K.drawable(svg, d, { stroke: A, 'stroke-width': 4 });
      const eq = K.label(svg, 300, 150, 'x · y = k', 'lbl big serif accent');
      const dot = el('circle', { r: 11, fill: '#fff', filter: 'url(#glow)' }, svg);
      const gx = el('line', { stroke: '#fff', 'stroke-opacity': 0.35, 'stroke-dasharray': '4 5' }, svg);
      const gy = el('line', { stroke: '#fff', 'stroke-opacity': 0.35, 'stroke-dasharray': '4 5' }, svg);
      const price = el('text', { x: 300, y: 190, 'text-anchor': 'middle', class: 'mono', 'font-size': 17, fill: '#dfe4f2' }, svg);
      // money legos
      const legos = [['DAI · MakerDAO 2017', '#f4b731'], ['Uniswap · 2018', A], ['Compound · COMP', '#00d395'], ['Aave', '#b6509e'], ['yearn', '#0657f9'], ['farms…', '#8c8cff']];
      const L = legos.map(([n, c]) => {
        const g = el('g', null, svg);
        el('rect', { x: -120, y: -26, width: 240, height: 52, rx: 8, fill: c }, g);
        for (let i = 0; i < 4; i++) el('rect', { x: -96 + i * 56, y: -38, width: 32, height: 14, rx: 4, fill: c }, g);
        el('rect', { x: -120, y: -26, width: 240, height: 52, rx: 8, fill: '#000', opacity: 0.12 }, g);
        el('text', { y: 7, 'text-anchor': 'middle', class: 'lbl small', fill: '#fff', 'font-weight': 700, text: n }, g);
        return g;
      });
      const legoL = K.label(svg, 700, 620, 'money legos: every protocol can plug into every other', 'lbl tiny dim');
      const tvl = el('text', { x: 700, y: 70, 'text-anchor': 'middle', class: 'mono', 'font-size': 30, 'font-weight': 700, fill: A2 }, svg);
      const tvlL = K.label(svg, 700, 100, 'total value locked in DeFi', 'lbl tiny dim');

      return t => {
        K.draw(curve, seg(t, 0.4, 2));
        K.op(eq, seg(t, 1.5, 0.6));
        const x = 0.3 + 0.25 * (1 + Math.sin(t * 0.6 - 1.2)) / 2 * 1.6, y = k / x;
        const px = X0 + x * W, py = Y0 - y * H;
        set(dot, { cx: px, cy: py }); K.op(dot, seg(t, 2.3, 0.4));
        set(gx, { x1: px, y1: py, x2: px, y2: Y0 }); set(gy, { x1: px, y1: py, x2: X0, y2: py });
        K.op(gx, seg(t, 2.3, 0.4)); K.op(gy, seg(t, 2.3, 0.4));
        set(price, { text: `1 ETH = ${fmt(y / x * 2400)} DAI` }); K.op(price, seg(t, 2.5, 0.4));
        L.forEach((g, i) => {
          const p = seg(t, 4 + i * 1.6, 0.7, ease.outBack);
          K.tr(g, 700, 560 - i * 70 - (1 - p) * 120, 1); K.op(g, clamp(p * 2));
          if (p > 0 && !this['_l' + i]) { this['_l' + i] = 1; api.sfx('thump'); }
        });
        K.op(legoL, seg(t, 5, 0.6));
        const v = seg(t, 12, 7, ease.in);
        set(tvl, { text: t > 4 ? '$' + (1 + v * 14).toFixed(1) + ' billion' : '' }); K.op(tvl, seg(t, 4, 0.5)); K.op(tvlL, seg(t, 4.2, 0.5));
        if (t > 19 && !this._c) { this._c = 1; api.sfx('chime'); }
      };
    },
    details: `
      <p><b>Decentralised finance</b> (DeFi) rebuilds financial services as open smart contracts. <b>MakerDAO</b> launched the <b>DAI</b> stablecoin in December 2017: users lock ether as collateral and mint dollars against it, with automatic liquidation if the collateral falls too far. <b>Compound</b> and <b>Aave</b> run lending pools with algorithmic interest rates.</p>
      <p><b>Uniswap</b>, launched by Hayden Adams in November 2018 after a suggestion by Vitalik Buterin, is an <b>automated market maker</b>: anyone can deposit two tokens into a pool, and trades must keep the product of the two balances constant (<code>x · y = k</code>). The more you buy, the steeper the price, with no order book and no company in the middle.</p>
      <p>On <b>15 June 2020</b> Compound began distributing its <b>COMP</b> governance token to users. Chasing these rewards, called <b>yield farming</b>, pulled billions into DeFi. Total value locked rose from about $1 billion in February 2020 to over $10 billion by the autumn and around $15 billion by the end of the year. Because every protocol can use every other one, people called them <b>money legos</b>; the same composability also let one failure spread fast.</p>
      <div class="why"><b>Why it matters:</b> DeFi was the first time Ethereum’s “world computer” did something banks do, at scale, for anyone with a wallet. It also brought hacks, flash-loan exploits and risky leverage, themes that return in 2022.</div>`,
    links: [['Uniswap v2 whitepaper', 'https://uniswap.org/whitepaper.pdf'], ['MakerDAO: the DAI stablecoin', 'https://makerdao.com/en/whitepaper/'], ['The Block: DeFi hits $2 billion (July 2020)', 'https://www.theblock.co/news/defi/2020-07-07-defi-hits-2-billion-in-total-value-locked-compound-snatches-makerdaos-top-spot-70567']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'beacon', year: 2020, date: '1 December 2020',
    title: 'The Beacon Chain', who: 'Ethereum’s proof-of-stake chain',
    accent: '#5dc8ff', accent2: '#c3ff8c', mood: 'hope',
    lines: [
      'Ethereum plans to retire its miners. Validators will lock up 32 ether each as a deposit and take turns proposing blocks.',
      'On 1 December 2020 the proof-of-stake Beacon Chain starts beside the old chain, with over 524,288 ether deposited.',
      'A slot every 12 seconds, an epoch every 32 slots. Validators who cheat lose part of their stake.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const C = [450, 280], R = 170;
      const segs = [];
      for (let i = 0; i < 32; i++) {
        const a0 = -Math.PI / 2 + i / 32 * Math.PI * 2 + 0.02, a1 = -Math.PI / 2 + (i + 1) / 32 * Math.PI * 2 - 0.02;
        const p = (a, r) => [C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r];
        const [x0, y0] = p(a0, R), [x1, y1] = p(a1, R), [x2, y2] = p(a1, R - 30), [x3, y3] = p(a0, R - 30);
        segs.push(el('path', { d: `M${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1} L${x2},${y2} A${R - 30},${R - 30} 0 0 0 ${x3},${y3} Z`, fill: '#fff', opacity: 0.08 }, svg));
      }
      const slotT = el('text', { x: C[0], y: C[1] - 6, 'text-anchor': 'middle', class: 'mono', 'font-size': 40, 'font-weight': 700, fill: '#fff' }, svg);
      const slotL = el('text', { x: C[0], y: C[1] + 26, 'text-anchor': 'middle', class: 'lbl small', fill: A }, svg);
      const ep = el('text', { x: C[0], y: C[1] + 52, 'text-anchor': 'middle', class: 'lbl tiny', fill: '#8f98b3' }, svg);
      const V = [];
      for (let i = 0; i < 8; i++) {
        const g = el('g', null, svg);
        el('path', { d: 'M0,-30 L24,-20 V4 C24,20 12,28 0,34 C-12,28 -24,20 -24,4 V-20 Z', fill: '#16304a', stroke: A, 'stroke-width': 3 }, g);
        el('text', { y: 6, 'text-anchor': 'middle', class: 'mono', 'font-size': 13, fill: A2, 'font-weight': 700, text: '32Ξ' }, g);
        V.push(g);
      }
      const vL = K.label(svg, 450, 640, 'validators · 32 ETH at stake each', 'lbl tiny dim');
      const dep = el('text', { x: 450, y: 50, 'text-anchor': 'middle', class: 'mono', 'font-size': 26, 'font-weight': 700, fill: A2 }, svg);
      const blockG = el('g', null, svg);
      el('rect', { x: -18, y: -18, width: 36, height: 36, rx: 6, fill: A }, blockG);
      const slash = K.label(svg, 0, 0, 'slashed', 'lbl tiny', 'middle'); slash.style.fill = '#ff5f6d';

      return t => {
        const dp = seg(t, 0.3, 5, ease.out);
        set(dep, { text: 'deposited: ' + fmt(dp * 524288) + ' / 524,288 Ξ' }); K.op(dep, seg(t, 0.2, 0.4) * (1 - seg(t, 18, 1) * 0.6));
        V.forEach((g, i) => K.pop(g, 135 + i * 90, 570, seg(t, 0.8 + i * 0.3, 0.5)));
        K.op(vL, seg(t, 2, 0.5));
        const run = t > 6, s = run ? Math.floor((t - 6) / 0.75) : -1, f = run ? ((t - 6) / 0.75) % 1 : 0;
        segs.forEach((p, i) => set(p, { fill: i < (s % 32) ? A : i === s % 32 ? '#fff' : '#fff', opacity: run ? (i < s % 32 ? 0.8 : i === s % 32 ? 0.9 : 0.08) : 0.08 }));
        set(slotT, { text: run ? String(s % 32 + 1) : '' }); set(slotL, { text: run ? 'slot · 12 s' : '' });
        set(ep, { text: run ? 'epoch ' + Math.floor(s / 32) + ' · 32 slots' : '' });
        const who = run ? (s * 5) % 8 : 0;
        V.forEach((g, i) => { if (run) K.tr(g, 135 + i * 90, 570 - (i === who ? 18 * Math.sin(f * Math.PI) : 0), i === who ? 1.12 : 1); });
        const [bx, by] = K.qb(135 + who * 90, 530, 450, 470, C[0], C[1] + 100, f);
        K.tr(blockG, bx, by, run ? 1 - f * 0.4 : 0); K.op(blockG, run ? 1 - f : 0);
        if (run && s !== this._s) { this._s = s; api.sfx('tick'); }
        const sl = win(t, 16, 21);
        set(slash, { x: 135 + 7 * 90, y: 640 - 30 }); K.op(slash, sl);
        if (sl > 0) set(V[7].firstChild, { stroke: '#ff5f6d' }); else set(V[7].firstChild, { stroke: A });
        if (t > 16 && !this._sl) { this._sl = 1; api.sfx('thump'); }
      };
    },
    details: `
      <p>Proof-of-stake was part of Ethereum’s roadmap from the start. After years of research (Casper, sharding) the first step, the <b>Beacon Chain</b>, launched on <b>1 December 2020 at 12:00:23 UTC</b>. Its genesis required at least 16,384 validators with 32 ETH each, <b>524,288 ETH</b>, in the deposit contract; that threshold was reached on 24 November.</p>
      <p>Time is divided into <b>slots</b> of 12 seconds; 32 slots form an <b>epoch</b> (6.4 minutes). In each slot one validator, chosen pseudo-randomly in proportion to stake, proposes a block, and committees of other validators <b>attest</b> to it. When two-thirds of the stake has voted for consecutive checkpoints, history becomes <b>final</b>. Validators that sign contradictory messages are <b>slashed</b>: part of their deposit is destroyed and they are ejected.</p>
      <p>Deposited ether could not be withdrawn until a later upgrade (Shapella, April 2023). For almost two years the Beacon Chain ran in parallel with the proof-of-work chain, coming to consensus on nothing but itself.</p>
      <div class="why"><b>Why it matters:</b> Security no longer comes from burning energy but from capital that can be destroyed if validators misbehave. The Beacon Chain was the new engine, warming up next to the old one.</div>`,
    links: [['ethereum.org: the Beacon Chain', 'https://ethereum.org/en/roadmap/beacon-chain/'], ['ethereum.org: proof-of-stake', 'https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'nft', year: 2021, date: '11 March 2021',
    title: 'The NFT Boom', who: 'Beeple · CryptoPunks · ERC-721',
    accent: '#ffcf4a', accent2: '#ff6bd6', mood: 'hope',
    lines: [
      'A non-fungible token is a one-of-a-kind entry on a blockchain: this ID, this owner. It can stand for a picture, a game item, a ticket.',
      'On 11 March 2021 Christie’s sells a digital collage by Beeple as an NFT for 69.3 million dollars. Pixel punks and apes trade for fortunes.',
      'By late 2022 most of the trading is gone. The idea of provable digital ownership remains.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      // generated symmetric pixel sprite
      const sprite = (p, seed, px, pal) => {
        const g = el('g', null, p), R = rng(seed), n = 10;
        for (let y = 0; y < n; y++) for (let x = 0; x < n / 2; x++) {
          const edge = Math.abs(x - n / 2 + 0.5) + Math.abs(y - n / 2 + 0.5);
          if (R() < 0.62 - edge * 0.04) {
            const c = pal[Math.floor(R() * pal.length)];
            el('rect', { x: x * px, y: y * px, width: px, height: px, fill: c }, g);
            el('rect', { x: (n - 1 - x) * px, y: y * px, width: px, height: px, fill: c }, g);
          }
        }
        return g;
      };
      const frame = el('g', null, svg);
      el('rect', { x: -150, y: -150, width: 300, height: 300, fill: '#3a2a12', stroke: A, 'stroke-width': 10 }, frame);
      el('rect', { x: -130, y: -130, width: 260, height: 260, fill: '#191b30' }, frame);
      const sp = sprite(frame, 77, 22, ['#ff6bd6', '#ffcf4a', '#5dffe0', '#8c8cff']); K.tr(sp, -110, -110);
      const card = el('g', null, svg);
      el('rect', { x: -170, y: -90, width: 340, height: 180, rx: 12, fill: '#141428', stroke: A2, 'stroke-width': 2 }, card);
      [['standard', 'ERC-721'], ['contract', '0x9f3c…41a2'], ['token ID', '#4,281'], ['owner', '0x7a3e…f19b']].forEach(([k, v], i) => {
        el('text', { x: -150, y: -50 + i * 36, class: 'lbl tiny', fill: '#8f98b3', text: k }, card);
        el('text', { x: 150, y: -50 + i * 36, 'text-anchor': 'end', class: 'mono', 'font-size': 16, fill: '#fff', text: v }, card);
      });
      const bid = el('text', { x: 660, y: 420, 'text-anchor': 'middle', class: 'mono', 'font-size': 32, 'font-weight': 700, fill: A }, svg);
      const bidL = K.label(svg, 660, 452, 'Beeple, “Everydays: The First 5000 Days” · Christie’s', 'lbl tiny dim');
      const ham = el('g', null, svg);
      el('rect', { x: -8, y: 0, width: 16, height: 90, rx: 4, fill: '#a0703a' }, ham);
      el('rect', { x: -40, y: -24, width: 80, height: 36, rx: 8, fill: '#c98a3a' }, ham);
      const minis = [];
      for (let i = 0; i < 12; i++) { const g = sprite(svg, 100 + i * 13, 5, [['#ff6bd6', '#ffcf4a'], ['#5dffe0', '#8c8cff'], ['#ff9a5c', '#c3ff8c']][i % 3]); minis.push(g); }

      return t => {
        K.pop(frame, 230, 270, seg(t, 0.3, 0.8));
        K.pop(card, 660, 200, seg(t, 3, 0.6));
        if (t > 3 && !this._c1) { this._c1 = 1; api.sfx('chime'); }
        const b = seg(t, 9, 6, ease.in);
        set(bid, { text: t > 9 ? '$' + fmt(b * 69346250) : '' });
        K.op(bidL, seg(t, 9.3, 0.5));
        const hit = t > 15;
        K.tr(ham, 840, 360, 1, hit ? -10 + 50 * seg(t, 15, 0.15) : -30 + Math.sin(t * 6) * 5); K.op(ham, seg(t, 9, 0.5));
        if (hit && !this._h) { this._h = 1; api.sfx('thump'); }
        if (t > 9 && t < 15 && Math.floor(t * 5) !== this._k) { this._k = Math.floor(t * 5); api.sfx('tick'); }
        minis.forEach((g, i) => K.pop(g, 90 + i * 64, 560 + (i % 2) * 40, seg(t, 16 + i * 0.25, 0.5)));
      };
    },
    details: `
      <p>Most tokens are <b>fungible</b>: one DAI is as good as another. A <b>non-fungible token</b> (NFT) has a unique ID, so each one can be owned, traded and proven separately. <b>CryptoPunks</b> (Larva Labs, June 2017) gave away 10,000 pixel characters; <b>CryptoKitties</b> (late 2017) inspired the <b>ERC-721</b> standard, finalised in 2018.</p>
      <p>On <b>11 March 2021</b> Christie’s sold <b>Beeple</b>’s (Mike Winkelmann’s) <i>Everydays: The First 5000 Days</i>, a collage of 5,000 daily images, for <b>$69,346,250</b>, making him one of the three most valuable living artists at auction. The <b>Bored Ape Yacht Club</b> launched in April 2021, and celebrities and brands followed. NFT trading volume reached tens of billions of dollars in 2021.</p>
      <p>Most NFTs store only a link to the image, not the image itself, and many collections lost almost all their value when the market cooled; monthly trading volume fell by more than 90 % during 2022.</p>
      <div class="why"><b>Why it matters:</b> NFTs brought millions of people who did not care about money or finance into crypto wallets, and turned the question “who owns this digital thing?” into a line of code.</div>`,
    links: [['Christie’s: Beeple’s Everydays', 'https://www.christies.com/features/monumental-collage-by-beeple-is-first-purely-digital-artwork-nft-to-come-to-auction-11510-7.aspx'], ['ERC-721 standard', 'https://eips.ethereum.org/EIPS/eip-721']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'memecoins', year: 2021, date: 'May 2021',
    title: 'Memecoin Mania', who: 'Dogecoin · Shiba Inu · social media',
    accent: '#e1b303', accent2: '#ff5f6d', mood: 'hope',
    lines: [
      'Lockdown traders arrive on phone apps by the millions. Tweets move markets, and the 2013 joke coin becomes a giant.',
      'Dogecoin rises a hundredfold in four months and peaks near 73 cents on 8 May 2021, the day Elon Musk hosts a TV comedy show.',
      'Copies multiply: Shiba Inu and thousands of tokens with a dog, a frog or nothing at all. Most go to zero.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const X0 = 80, X1 = 820, Y0 = 560, Y1 = 110;
      const pts = [[0, 0.01], [0.1, 0.012], [0.16, 0.08], [0.22, 0.06], [0.32, 0.1], [0.42, 0.09], [0.5, 0.24], [0.58, 0.45], [0.64, 0.7], [0.7, 1], [0.74, 0.62], [0.8, 0.5], [0.88, 0.42], [1, 0.3]];
      el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: '#fff', 'stroke-opacity': 0.2 }, svg);
      const line = K.drawable(svg, chartPath(pts, X0, X1, Y0, Y1), { stroke: A, 'stroke-width': 4, 'stroke-linejoin': 'round' });
      K.label(svg, X0, Y0 + 26, 'Jan 2021', 'lbl tiny dim', 'start'); K.label(svg, X1, Y0 + 26, 'Jul 2021', 'lbl tiny dim', 'end');
      const peak = K.label(svg, X0 + 0.7 * (X1 - X0), Y1 - 18, '8 May 2021 · ≈ $0.73', 'lbl small accent');
      const coin = K.coin(svg, 34, A, 'Ð');
      const tv = el('g', null, svg);
      el('rect', { x: -90, y: -60, width: 180, height: 120, rx: 14, fill: '#1a1a2e', stroke: '#cfd6ea', 'stroke-width': 4 }, tv);
      el('rect', { x: -70, y: -42, width: 46, height: 18, rx: 4, fill: A2 }, tv);
      el('text', { x: -47, y: -29, 'text-anchor': 'middle', class: 'lbl tiny', fill: '#fff', 'font-weight': 700, text: 'LIVE' }, tv);
      el('text', { y: 20, 'text-anchor': 'middle', class: 'lbl', fill: '#fff', text: '“a hustle”' }, tv);
      const R = rng(21), memes = [];
      const nm = ['SHIB', 'FROG', 'MOON', 'WOOF', 'CAT', 'SAFE', 'ELON', '2X', 'INU', 'APE', 'FLOK', 'DOGE2'];
      for (let i = 0; i < 24; i++) memes.push({ g: K.coin(svg, 18 + R() * 10, ['#ff9a5c', '#ff6bd6', '#5dffe0', '#c3ff8c', '#ff5f6d', '#8c8cff'][i % 6], nm[i % nm.length].slice(0, 4)), x: 80 + R() * 740, y: 160 + R() * 360, at: 15 + R() * 5, fall: 20 + R() * 4 });
      const mult = el('text', { x: 230, y: 180, 'text-anchor': 'middle', class: 'mono', 'font-size': 44, 'font-weight': 700, fill: A }, svg);

      return t => {
        const p = seg(t, 0.5, 10, ease.linear);
        K.draw(line, p);
        // coin rides the line
        const xs = p, idx = Math.min(pts.length - 2, pts.findIndex((q, i) => pts[i + 1] && pts[i + 1][0] >= xs));
        const [ax, ay] = pts[Math.max(0, idx)], [bx, by] = pts[Math.max(0, idx) + 1];
        const yv = lerp(ay, by, clamp((xs - ax) / (bx - ax || 1)));
        K.pop(coin, X0 + xs * (X1 - X0), Y0 - yv * (Y0 - Y1) - 40, seg(t, 0.4, 0.5), t * 50);
        set(mult, { text: t > 1 ? '×' + Math.max(1, Math.round(yv * 150)) : '' }); K.op(mult, seg(t, 1, 0.4) * (1 - seg(t, 14, 1)));
        K.op(peak, seg(t, 7.6, 0.5));
        K.pop(tv, 690, 230, win(t, 7.5, 14.5), Math.sin(t * 3) * 2);
        if (t > 7.6 && !this._p) { this._p = 1; api.sfx('chime'); }
        memes.forEach((m, i) => {
          const a = seg(t, m.at, 0.5), f = seg(t, m.fall, 1.5, ease.in);
          K.pop(m.g, m.x, m.y + f * 500, a, Math.sin(t * 2 + i) * 15); K.op(m.g, a * (1 - f));
          if (a > 0 && !this['_m' + i]) { this['_m' + i] = 1; if (i % 3 === 0) api.sfx('blip'); }
        });
      };
    },
    details: `
      <p>In 2020–2021, stimulus cheques, lockdowns and zero-commission trading apps brought a wave of retail investors into markets, from GameStop shares to crypto. <b>Dogecoin</b> was the perfect vehicle: cheap per coin, funny, and repeatedly promoted by <b>Elon Musk</b> on Twitter.</p>
      <p>DOGE started 2021 below one cent and reached an all-time high of about <b>$0.73</b> on <b>8 May 2021</b>, hours before Musk hosted <i>Saturday Night Live</i>, where in a sketch he called it “a hustle”. The price fell by about a third during the show and kept falling in the weeks after. At its peak Dogecoin was worth around $90 billion.</p>
      <p><b>Shiba Inu</b> (SHIB), an ERC-20 token launched anonymously in August 2020 and promoted as a “Dogecoin killer”, rose even more steeply in 2021. Thousands of imitators followed, many of them “rug pulls” in which the creators sold all their tokens and vanished.</p>
      <div class="why"><b>Why it matters:</b> Memecoins show the purest form of crypto speculation: value made entirely of attention. They brought millions of newcomers, and taught many of them painful lessons.</div>`,
    links: [['Dogecoin (Wikipedia)', 'https://en.wikipedia.org/wiki/Dogecoin'], ['Shiba Inu token (Wikipedia)', 'https://en.wikipedia.org/wiki/Shiba_Inu_(cryptocurrency)']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'states', year: 2021, date: 'June – September 2021',
    title: 'Bitcoin Meets the State', who: 'El Salvador · China',
    accent: '#4f9dff', accent2: '#ff5f6d', mood: 'calm',
    lines: [
      'In June 2021 El Salvador makes bitcoin legal tender next to the US dollar. On 7 September the law takes effect, a world first.',
      'Meanwhile China bans mining. About half of the hash rate switches off, and miners ship their machines abroad.',
      'The network barely notices: the difficulty adjusts automatically, and within months the hash rate is back.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      el('line', { x1: 450, y1: 60, x2: 450, y2: 640, stroke: '#fff', 'stroke-opacity': 0.12, 'stroke-width': 2 }, svg);
      K.label(svg, 225, 50, 'El Salvador', 'lbl wide accent');
      K.label(svg, 675, 50, 'hash rate', 'lbl wide accent2');
      // shop
      const shop = el('g', null, svg);
      el('rect', { x: -150, y: -60, width: 300, height: 220, fill: '#1c2a44' }, shop);
      el('path', { d: 'M-170,-60 H170 L150,-110 H-150 Z', fill: A }, shop);
      for (let i = 0; i < 6; i++) el('path', { d: `M${-170 + i * 56.6},-60 q28,30 56.6,0`, fill: i % 2 ? '#ffffff' : A }, shop);
      el('rect', { x: -110, y: 10, width: 120, height: 150, fill: '#0e1626' }, shop);
      el('rect', { x: 40, y: 10, width: 80, height: 70, fill: '#2a4a7a' }, shop);
      const sign = el('g', null, shop);
      el('rect', { x: -96, y: -40, width: 192, height: 36, rx: 6, fill: '#f7931a' }, sign);
      el('text', { y: -16, 'text-anchor': 'middle', class: 'lbl small', fill: '#1b0f00', 'font-weight': 700, text: '₿ aceptado aquí' }, sign);
      const phone = el('g', null, svg);
      el('rect', { x: -32, y: -56, width: 64, height: 112, rx: 10, fill: '#111', stroke: '#cfd6ea', 'stroke-width': 3 }, phone);
      const qr = el('g', null, phone); const Rq = rng(4);
      for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) if (Rq() < 0.5 || (x < 2 && y < 2)) el('rect', { x: -21 + x * 6, y: -30 + y * 6, width: 6, height: 6, fill: '#fff' }, qr);
      const ok = el('text', { y: 36, 'text-anchor': 'middle', class: 'lbl tiny', fill: '#5dff9d', text: 'paid ✓' }, phone);
      const lt = K.label(svg, 225, 520, 'legal tender · 7 September 2021', 'lbl small accent');
      // hash rate chart
      const X0 = 490, X1 = 860, Y0 = 500, Y1 = 150;
      const pts = [[0, 0.82], [0.12, 0.88], [0.22, 0.85], [0.3, 0.6], [0.38, 0.45], [0.46, 0.5], [0.56, 0.62], [0.68, 0.74], [0.8, 0.84], [0.9, 0.9], [1, 0.95]];
      el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: '#fff', 'stroke-opacity': 0.2 }, svg);
      const hr = K.drawable(svg, chartPath(pts, X0, X1, Y0, Y1), { stroke: A2, 'stroke-width': 4 });
      K.label(svg, X0, Y0 + 24, 'Apr 2021', 'lbl tiny dim', 'start'); K.label(svg, X1, Y0 + 24, 'Jan 2022', 'lbl tiny dim', 'end');
      const drop = K.label(svg, X0 + 0.38 * (X1 - X0), Y0 - 0.45 * (Y0 - Y1) + 40, '≈ −50 %', 'lbl small accent2');
      const diff = el('g', null, svg);
      el('rect', { x: -130, y: -20, width: 260, height: 40, rx: 20, fill: 'none', stroke: '#5dff9d', 'stroke-width': 2 }, diff);
      el('text', { y: 6, 'text-anchor': 'middle', class: 'lbl tiny', fill: '#5dff9d', text: 'difficulty adjusts · −28 %, July 2021' }, diff);
      const boxes = []; for (let i = 0; i < 6; i++) { const b = el('g', null, svg); el('rect', { x: -16, y: -12, width: 32, height: 24, rx: 3, fill: '#8f98b3' }, b); el('rect', { x: -10, y: -6, width: 20, height: 4, fill: '#333' }, b); boxes.push(b); }
      const ship = K.label(svg, 675, 600, 'miners move to the US, Kazakhstan, Russia…', 'lbl tiny dim');

      return t => {
        K.pop(shop, 225, 270, seg(t, 0.3, 0.7));
        K.pop(phone, 330, 400, seg(t, 3, 0.5), -8);
        const scan = (t % 3) > 1.5 && t > 4;
        K.op(ok, scan ? 1 : 0);
        if (scan && !this._sc) { this._sc = 1; api.sfx('blip'); } if (!scan) this._sc = 0;
        K.op(lt, seg(t, 2, 0.6));
        K.draw(hr, seg(t, 8, 9, ease.linear));
        K.op(drop, seg(t, 11.5, 0.5));
        if (t > 11.5 && !this._d) { this._d = 1; api.sfx('thump'); }
        K.pop(diff, 675, 110, seg(t, 13.5, 0.5));
        boxes.forEach((b, i) => {
          const f = seg(t, 9 + i * 0.4, 3, ease.inOut);
          K.tr(b, 520 + i * 10 + f * 300, 560 - Math.sin(f * Math.PI) * 30, 1); K.op(b, f > 0 && f < 1 ? 1 : 0);
        });
        K.op(ship, seg(t, 9.5, 0.5));
        if (t > 17 && !this._c) { this._c = 1; api.sfx('chime'); }
      };
    },
    details: `
      <p>On <b>9 June 2021</b> El Salvador’s Legislative Assembly passed President <b>Nayib Bukele</b>’s Bitcoin Law, making bitcoin legal tender alongside the US dollar, which the country has used since 2001. It took effect on <b>7 September 2021</b>, with a government wallet that gave each citizen $30 in bitcoin. Adoption remained modest, the IMF objected, and the country later bought bitcoin for its treasury. <small>(Postscript: in January 2025, as part of an IMF agreement, the law was amended so that businesses are no longer required to accept bitcoin.)</small></p>
      <p>Meanwhile <b>China</b>, home to most of the world’s mining, announced a crackdown in May 2021; provinces from Inner Mongolia to Sichuan shut mines down in June, and in September all crypto transactions were declared illegal. Around half of Bitcoin’s hash rate went offline within weeks. On 3 July the network made its largest downward <b>difficulty adjustment</b> ever, about −28 %, and blocks returned to ten minutes. Miners moved to the <b>United States</b>, <b>Kazakhstan</b>, Russia and elsewhere, and by early 2022 the hash rate had fully recovered.</p>
      <p>Also in 2021: <b>Taproot</b>, Bitcoin’s biggest upgrade since SegWit, activated on 14 November (block 709,632), bringing Schnorr signatures and more private, efficient scripts.</p>
      <div class="why"><b>Why it matters:</b> One state adopted Bitcoin, the most powerful mining state banned it, and the protocol kept producing a block every ten minutes. Satoshi’s difficulty adjustment did exactly what it was designed for.</div>`,
    links: [['Bitcoin in El Salvador (Wikipedia)', 'https://en.wikipedia.org/wiki/Bitcoin_in_El_Salvador'], ['Cambridge Bitcoin Electricity Consumption Index: mining map', 'https://ccaf.io/cbnsi/cbeci/mining_map']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'scaling', year: 2021, date: 'August – September 2021',
    title: 'Scaling: Rollups & Fast Chains', who: 'Arbitrum · Optimism · Solana',
    accent: '#28a0f0', accent2: '#b072ff', mood: 'calm',
    lines: [
      'Ethereum is so busy that a single trade can cost tens of dollars in fees. Two answers compete.',
      'Layer 2 rollups bundle thousands of transactions and post them to Ethereum as one. Arbitrum opens to all on 31 August 2021.',
      'Others build faster base chains. Solana handles thousands of transactions per second, but in September 2021 it halts for 17 hours.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      K.label(svg, 450, 46, 'layer 2 rollup on Ethereum', 'lbl wide accent');
      K.label(svg, 450, 400, 'fast layer 1 chain', 'lbl wide accent2');
      // L1 slow blocks
      const L1 = []; for (let i = 0; i < 6; i++) { const g = el('g', null, svg); el('rect', { x: -40, y: -40, width: 80, height: 80, rx: 10, fill: '#1b1b3a', stroke: '#8c8cff', 'stroke-width': 3 }, g); L1.push(g); }
      const batches = L1.map(g => { const b = el('rect', { x: -26, y: -14, width: 52, height: 28, rx: 6, fill: A }, g); return b; });
      const R = rng(8), txs = [];
      for (let i = 0; i < 36; i++) txs.push({ n: el('circle', { r: 4, fill: '#cfe9ff' }, svg), x: 120 + R() * 660, y: 90 + R() * 70, o: R() });
      const bus = el('g', null, svg);
      el('rect', { x: -60, y: -20, width: 120, height: 40, rx: 12, fill: A }, bus);
      el('text', { y: 6, 'text-anchor': 'middle', class: 'lbl tiny', fill: '#001a2e', 'font-weight': 700, text: 'batch · 1 tx on L1' }, bus);
      const feeT = el('text', { x: 860, y: 340, 'text-anchor': 'end', class: 'mono', 'font-size': 16, fill: '#cfe9ff' }, svg);
      // fast chain
      const fast = []; for (let i = 0; i < 26; i++) fast.push(el('rect', { width: 26, height: 26, rx: 4, fill: A2 }, svg));
      const halt = el('g', null, svg);
      el('rect', { x: -120, y: -26, width: 240, height: 52, rx: 26, fill: '#3a0d14', stroke: '#ff5f6d', 'stroke-width': 3 }, halt);
      const haltT = el('text', { y: 7, 'text-anchor': 'middle', class: 'lbl small', fill: '#ff5f6d', 'font-weight': 700 }, halt);
      const tri = K.label(svg, 450, 650, 'the trilemma: fast · secure · decentralised, pick at most two?', 'lbl tiny dim');

      return t => {
        // L1 blocks drift slowly; a rollup batch lands in each
        const per = 3.2;
        L1.forEach((g, i) => {
          const x = 140 + i * 125 - ((t % per) / per) * 125 + 125;
          K.tr(g, x, 270, 1); K.op(g, seg(t, 0.2 + i * 0.1, 0.4) * clamp((x - 60) / 80) * clamp((880 - x) / 80));
          K.op(batches[i], t > 4 ? 1 : 0);
        });
        txs.forEach(s => {
          const f = ((t * 0.35 + s.o) % 1);
          const on = t > 4;
          set(s.n, { cx: lerp(s.x, 450, on ? ease.in(f) : 0), cy: lerp(s.y, 200, on ? ease.in(f) : 0) });
          K.op(s.n, seg(t, 1, 0.5) * (on ? 1 - f * f : 1));
        });
        K.pop(bus, 450, 200, seg(t, 4, 0.5));
        set(feeT, { text: t < 4 ? 'L1 fee: $40+' : 'rollup fee: ≈ $0.50' }); K.op(feeT, seg(t, 1, 0.5));
        if (t > 4 && Math.floor(t / per) !== this._b) { this._b = Math.floor(t / per); api.sfx('blip'); }
        // the fast chain streams… until it halts
        const haltOn = t > 14, resume = t > 20;
        fast.forEach((b, i) => {
          const speed = 110, tt = haltOn && !resume ? 14 : (resume ? t - 6 : t);
          const x = ((i * 36 + tt * speed) % 936) - 36;
          K.tr(b, x, 500, 1); K.op(b, seg(t, 8, 0.6) * (haltOn && !resume ? 0.35 : 1));
        });
        if (!haltOn && t > 8 && Math.floor(t * 5) !== this._f) { this._f = Math.floor(t * 5); api.sfx('tick'); }
        set(haltT, { text: resume ? 'restarted after ≈ 17 h' : 'network halted · 14 Sep 2021' });
        K.pop(halt, 450, 580, seg(t, 14, 0.5));
        if (haltOn && !this._h) { this._h = 1; api.sfx('thump'); }
        K.op(tri, seg(t, 20.5, 0.6));
      };
    },
    details: `
      <p>By 2021 Ethereum’s blocks were constantly full and fees rose into tens of dollars per transaction. In October 2020 Vitalik Buterin published a <b>rollup-centric roadmap</b>: Ethereum would scale by securing layer 2 networks instead of processing everything itself.</p>
      <p>A <b>rollup</b> executes transactions off-chain and posts compressed transaction data plus the resulting state to Ethereum. <b>Optimistic rollups</b> (Arbitrum, Optimism) assume batches are valid unless someone submits a fraud proof within a challenge window; <b>zk-rollups</b> (zkSync, StarkNet and others) attach a cryptographic validity proof. <b>Arbitrum One</b> opened to the public on <b>31 August 2021</b>; <b>Optimism</b> removed its whitelist in December 2021. In August 2021 Ethereum’s <b>London</b> upgrade (EIP-1559) also changed the fee market and began <b>burning</b> part of every fee.</p>
      <p>The alternative was a faster, more demanding base layer. <b>Solana</b>, founded by Anatoly Yakovenko, launched its mainnet beta in March 2020 and uses “proof of history” timestamps and powerful validators to process thousands of transactions per second. On <b>14 September 2021</b> a flood of bot transactions during a token sale overwhelmed validators and the network stopped producing blocks for about <b>17 hours</b>, until validators coordinated a restart. Binance Smart Chain, Avalanche and others competed for the same users.</p>
      <div class="why"><b>Why it matters:</b> The block size war in a new form: scale the base layer and accept heavier nodes, or keep it lean and scale in layers. Bitcoin and Ethereum both chose layers.</div>`,
    links: [['Vitalik Buterin: a rollup-centric roadmap', 'https://ethereum-magicians.org/t/a-rollup-centric-ethereum-roadmap/4698'], ['The Block: Arbitrum launches mainnet', 'https://www.theblock.co/post/116148/ethereum-scaling-solution-arbitrum-launches-mainnet-raises-120-million-funding'], ['Solana: 14 September network outage overview', 'https://solana.com/news/9-14-network-outage-initial-overview']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'terra', year: 2022, date: 'May 2022',
    title: 'The Collapse of Terra', who: 'Do Kwon · Terraform Labs',
    accent: '#ff5f6d', accent2: '#ffd166', mood: 'tension',
    lines: [
      'TerraUSD is a dollar with no dollars behind it, only a swap into its sister coin LUNA. A platform called Anchor pays nearly 20 percent.',
      'In May 2022 big withdrawals break the peg. To pay out, the system prints LUNA: from under a billion coins to over six trillion in days.',
      'About 40 billion dollars evaporate, and the crash drags down Celsius, Three Arrows Capital and Voyager.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const X0 = 80, X1 = 520, Y0 = 400, Y1 = 120;
      const pegY = Y0 - 0.9 * (Y0 - Y1);
      el('line', { x1: X0, y1: pegY, x2: X1, y2: pegY, stroke: '#5dff9d', 'stroke-width': 2, 'stroke-dasharray': '6 6' }, svg);
      K.label(svg, X0, pegY - 12, '$1.00 peg', 'lbl tiny', 'start').style.fill = '#5dff9d';
      const pts = [[0, 0.9], [0.4, 0.9], [0.5, 0.89], [0.56, 0.84], [0.62, 0.62], [0.7, 0.68], [0.78, 0.3], [0.86, 0.15], [1, 0.08]];
      const ust = K.drawable(svg, chartPath(pts, X0, X1, Y0, Y1), { stroke: A2, 'stroke-width': 4 });
      K.label(svg, X1, Y0 + 26, 'UST · May 2022', 'lbl tiny dim', 'end');
      const coin = K.coin(svg, 30, '#5493f7', 'UST');
      // LUNA printer
      const sup = el('text', { x: 700, y: 120, 'text-anchor': 'middle', class: 'mono', 'font-size': 30, 'font-weight': 700, fill: A }, svg);
      K.label(svg, 700, 150, 'LUNA supply', 'lbl tiny dim');
      const R = rng(12), luna = [];
      for (let i = 0; i < 70; i++) luna.push({ g: K.coin(svg, 12 + R() * 6, '#ffd83d', 'L'), x: 560 + R() * 300, y: 190 + R() * 270, at: 8 + i * 0.12 });
      // contagion dominos
      const D = ['Terra', 'Celsius', '3AC', 'Voyager', '…'].map((n, i) => {
        const g = el('g', null, svg);
        el('rect', { x: -22, y: -100, width: 44, height: 100, rx: 6, fill: i ? '#3a4060' : A, stroke: '#cfd6ea', 'stroke-width': 2 }, g);
        el('text', { x: 0, y: 24, 'text-anchor': 'middle', class: 'lbl tiny', fill: '#cfd6ea', text: n }, g);
        return g;
      });
      const loss = K.label(svg, 700, 520, '≈ $40 billion lost', 'lbl big accent');

      return t => {
        K.draw(ust, seg(t, 2, 9, ease.linear));
        const p = seg(t, 2, 9, ease.linear);
        let k = 0; while (k < pts.length - 2 && pts[k + 1][0] < p) k++;
        const yv = lerp(pts[k][1], pts[k + 1][1], clamp((p - pts[k][0]) / (pts[k + 1][0] - pts[k][0])));
        K.pop(coin, X0 + p * (X1 - X0), Y0 - yv * (Y0 - Y1) - 34, seg(t, 0.5, 0.5), p > 0.55 ? Math.sin(t * 9) * 12 : 0);
        const s = t < 8 ? 0.35e9 : 0.35e9 * Math.pow(18000, seg(t, 8, 7, ease.in));
        set(sup, { text: s >= 1e12 ? (s / 1e12).toFixed(2) + ' trillion' : s >= 1e9 ? (s / 1e9).toFixed(2) + ' billion' : fmt(s / 1e6) + ' million' });
        luna.forEach((l, i) => { const a = seg(t, l.at, 0.3); K.pop(l.g, l.x, l.y, a, i * 20); });
        if (t > 8 && t < 16 && Math.floor(t * 6) !== this._k) { this._k = Math.floor(t * 6); api.sfx('tick'); }
        D.forEach((g, i) => {
          const fall = seg(t, 16 + i * 0.55, 0.6, ease.in);
          K.tr(g, 120 + i * 80, 620, seg(t, 14, 0.5), fall * 75); K.op(g, seg(t, 14, 0.5));
          if (fall > 0.95 && !this['_d' + i]) { this['_d' + i] = 1; api.sfx('thump'); }
        });
        K.op(loss, seg(t, 18, 0.6));
      };
    },
    details: `
      <p><b>TerraUSD (UST)</b> was an <b>algorithmic stablecoin</b> created by <b>Do Kwon</b>’s Terraform Labs. It held no dollars in reserve. Instead, the protocol always let users burn 1 UST to mint $1 worth of <b>LUNA</b>, and vice versa, so arbitrage was supposed to keep the price at $1. Demand came largely from <b>Anchor Protocol</b>, which paid close to <b>20 %</b> interest on UST deposits.</p>
      <p>On <b>7 May 2022</b> large amounts of UST were withdrawn from Anchor and sold, and UST slipped below $1. Holders rushed to redeem UST for LUNA and sell it, so the protocol minted ever more LUNA into a falling market: a <b>death spiral</b>. Within days LUNA’s supply went from several hundred million to about <b>6.5 trillion</b>, its price from around $80 to fractions of a cent, and on 12–13 May the Terra chain was halted. Roughly <b>$40 billion</b> in market value was wiped out.</p>
      <p>The shock spread through the lenders that had taken big bets: crypto hedge fund <b>Three Arrows Capital</b> collapsed, and the lenders <b>Celsius</b> (which froze withdrawals on 12 June) and <b>Voyager</b> filed for bankruptcy in July. Do Kwon was later arrested and extradited to the United States, where he pleaded guilty to fraud charges.</p>
      <div class="why"><b>Why it matters:</b> Terra showed that a promise written in code is only as strong as the assets behind it. Bitcoin had been born from distrust of unbacked promises; this was an unbacked promise with a blockchain attached.</div>`,
    links: [['DefiLlama: the Great Depegging', 'https://wiki.defillama.com/wiki/The_Great_Depegging'], ['Terra (blockchain) (Wikipedia)', 'https://en.wikipedia.org/wiki/Terra_(blockchain)']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'merge', year: 2022, date: '15 September 2022',
    title: 'The Merge', who: 'Ethereum’s researchers, client teams and validators',
    accent: '#c3ff8c', accent2: '#8c8cff', mood: 'hope',
    lines: [
      'Since 2020 Ethereum has run two chains side by side: the original proof-of-work chain and the proof-of-stake Beacon Chain.',
      'On 15 September 2022 they merge. The miners are switched off, the validators take over, without a second of downtime.',
      'Energy use drops by about 99.95 percent overnight. Like swapping a plane’s engine in mid-flight: one of the boldest upgrades ever made to a live system.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const MX = 470, YT = 150, YB = 330, YM = 240;
      const top = [], bot = [], after = [];
      const mk = (col, txt) => { const g = el('g', null, svg); el('rect', { x: -30, y: -30, width: 60, height: 60, rx: 9, fill: mix(col, '#000000', 0.6), stroke: col, 'stroke-width': 3 }, g); if (txt) el('text', { y: 5, 'text-anchor': 'middle', class: 'lbl tiny', fill: '#fff', text: txt }, g); return g; };
      for (let i = 0; i < 5; i++) { top.push(mk('#ff9a5c', '⛏')); bot.push(mk(A2, '32Ξ')); }
      for (let i = 0; i < 4; i++) after.push(mk(A, 'PoS'));
      const lt = K.label(svg, 60, YT - 48, 'execution layer · proof-of-work (miners)', 'lbl tiny', 'start'); lt.style.fill = '#ff9a5c';
      const lb = K.label(svg, 60, YB + 58, 'consensus layer · Beacon Chain (validators)', 'lbl tiny accent2', 'start');
      const join = el('path', { d: `M${MX - 70},${YT} C${MX - 20},${YT} ${MX - 20},${YM} ${MX + 20},${YM} M${MX - 70},${YB} C${MX - 20},${YB} ${MX - 20},${YM} ${MX + 20},${YM}`, stroke: '#fff', 'stroke-opacity': 0.6, 'stroke-width': 3, fill: 'none' }, svg);
      const flash = el('circle', { cx: MX, cy: YM, r: 10, fill: '#fff', filter: 'url(#softglow)' }, svg);
      const ttd = K.label(svg, MX, YM - 40, 'terminal total difficulty reached', 'lbl tiny dim');
      // energy meter
      const mX = 150, mW = 600, mY = 520;
      el('rect', { x: mX, y: mY, width: mW, height: 34, rx: 17, fill: '#fff', opacity: 0.07 }, svg);
      const bar = el('rect', { x: mX, y: mY, height: 34, rx: 17, fill: '#ff9a5c' }, svg);
      const eT = el('text', { x: 450, y: mY - 16, 'text-anchor': 'middle', class: 'lbl small', fill: '#fff' }, svg);
      const eT2 = K.label(svg, 450, mY + 70, 'from roughly a mid-sized country’s electricity use to that of a few thousand homes', 'lbl tiny dim');
      // smoke from the power plant
      const R = rng(30), smoke = []; for (let i = 0; i < 10; i++) smoke.push({ n: el('circle', { r: 8 + R() * 10, fill: '#8f98b3' }, svg), o: R() });

      return t => {
        const go = seg(t, 0.2, 0.5);
        const pre = t < 10;
        const shift = Math.min(t, 10) * 18 % 80;
        top.forEach((g, i) => { const x = 90 + i * 80 - shift + (t < 10 ? 0 : 0); K.tr(g, x, YT, 1); K.op(g, go * (pre ? 1 : 1 - seg(t, 10, 1.5)) * clamp((x - 40) / 50)); });
        bot.forEach((g, i) => { const x = 90 + i * 80 - shift; K.tr(g, x, YB, 1); K.op(g, go * clamp((x - 40) / 50)); });
        K.op(lt, go * (1 - seg(t, 11, 1) * 0.6)); K.op(lb, go);
        K.op(join, seg(t, 8, 1));
        const fl = win(t, 9.5, 11.5, 0.3);
        set(flash, { r: 10 + fl * 50 }); K.op(flash, fl);
        K.op(ttd, win(t, 8, 12));
        if (t > 9.8 && !this._m) { this._m = 1; api.sfx('chime'); api.sfx('thump'); }
        after.forEach((g, i) => K.pop(g, MX + 80 + i * 80, YM, seg(t, 10.5 + i * 0.6, 0.5)));
        const e = t < 13 ? 1 : 1 - seg(t, 13, 3, ease.inOut) * 0.9995;
        set(bar, { width: Math.max(4, mW * e), fill: e > 0.5 ? '#ff9a5c' : A });
        set(eT, { text: `energy use: ${e > 0.01 ? (e * 100).toFixed(1) : (e * 100).toFixed(2)} %` + (t > 16 ? '   (−99.95 %)' : '') });
        K.op(eT2, seg(t, 16.5, 0.6));
        smoke.forEach((s, i) => { const f = (t * 0.3 + s.o) % 1; set(s.n, { cx: 760 + Math.sin(i + t) * 10, cy: mY - 20 - f * 140 }); K.op(s.n, 0.25 * (1 - f) * (1 - seg(t, 13, 2))); });
      };
    },
    details: `
      <p><b>The Merge</b> joined Ethereum’s original proof-of-work chain, which held every account, contract and balance, to the proof-of-stake <b>Beacon Chain</b> that had been running since December 2020. It was triggered not by a date but by a <b>terminal total difficulty</b>: once the accumulated mining work passed a preset value, on <b>15 September 2022</b> at about 06:42 UTC, proof-of-work blocks stopped and the next blocks were proposed by validators.</p>
      <p>The switch had been rehearsed for years on test networks and “shadow forks” of mainnet, and required every client team, exchange, wallet and node operator to upgrade in step. It happened without downtime, with ether worth around <b>$200 billion</b> on the network. According to the Ethereum Foundation, Ethereum’s energy consumption dropped by about <b>99.95 %</b>; the Crypto Carbon Ratings Institute estimated 99.988 %. Ethereum’s own staff compare it to <i>changing the engine of an airplane in mid-flight</i>.</p>
      <p>Vitalik Buterin wrote that day: <i>“Happy merge all. This is a big moment for the Ethereum ecosystem.”</i> Miners moved to other chains; a proof-of-work fork, <b>EthereumPoW</b>, attracted little support.</p>
      <div class="why"><b>Why it matters:</b> No other system of this size has replaced its consensus mechanism while running. Whatever one thinks of proof-of-stake, The Merge is a landmark of distributed systems engineering, arguably one of the great live migrations in computing history.</div>`,
    links: [['ethereum.org: The Merge', 'https://ethereum.org/en/roadmap/merge/'], ['TechCrunch: Ethereum completes the Merge', 'https://techcrunch.com/2022/09/15/ethereum-switches-to-proof-of-stake-consensus-after-completing-the-merge/'], ['Blockworks: Ethereum switches to proof-of-stake', 'https://blockworks.com/ethereum-switches-to-proof-of-stake-after-7-years-of-work/']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'ftx', year: 2022, date: '2 – 11 November 2022',
    title: 'The Fall of FTX', who: 'Sam Bankman-Fried',
    accent: '#5fc8d6', accent2: '#ff5f6d', mood: 'tension',
    lines: [
      'FTX is a top exchange, its founder Sam Bankman-Fried the industry’s celebrated face. On 2 November a leak shows his trading firm rests on FTX’s own token.',
      'Customers rush to withdraw. Their deposits had secretly been lent to that firm. On 11 November FTX files for bankruptcy, billions short.',
      'Eight years after Mt. Gox, the oldest lesson in crypto is taught again: not your keys, not your coins.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const tower = el('g', null, svg);
      el('path', { d: 'M-90,230 V-180 L0,-230 L90,-180 V230 Z', fill: '#16333a', stroke: A, 'stroke-width': 3 }, tower);
      for (let y = 0; y < 10; y++) for (let x = 0; x < 4; x++) el('rect', { x: -72 + x * 38, y: -160 + y * 38, width: 26, height: 24, fill: A, opacity: 0.25 + ((x * 7 + y * 3) % 5) / 12 }, tower);
      el('text', { y: -190, 'text-anchor': 'middle', class: 'lbl', fill: '#fff', 'font-weight': 700, text: 'FTX' }, tower);
      // days
      const days = [['2 Nov', 'CoinDesk: Alameda’s balance sheet'], ['6 Nov', 'Binance says it will sell its FTT'], ['8 Nov', 'withdrawals stop · Binance offers a rescue'], ['9 Nov', 'Binance walks away'], ['11 Nov', 'Chapter 11 bankruptcy']];
      const D = days.map(([d, s]) => {
        const g = el('g', null, svg);
        el('text', { x: 0, y: 0, class: 'mono', 'font-size': 18, fill: A, 'font-weight': 700, text: d }, g);
        el('text', { x: 84, y: 0, class: 'lbl small', fill: '#dfe4f2', text: s }, g);
        return g;
      });
      const arrows = []; for (let i = 0; i < 14; i++) arrows.push(K.coin(svg, 11, '#cfd6ea', '$'));
      const wd = el('text', { x: 230, y: 610, 'text-anchor': 'middle', class: 'mono', 'font-size': 20, fill: A2 }, svg);
      const hole = K.label(svg, 230, 645, '', 'lbl small');
      const motto = K.label(svg, 640, 470, 'not your keys, not your coins', 'lbl big serif');
      motto.style.fill = '#ffd166';

      return t => {
        const fall = seg(t, 15, 2.5, ease.in);
        K.pop(tower, 230, 330 + fall * 40, seg(t, 0.2, 0.7), fall * -14);
        K.op(tower, seg(t, 0.2, 0.4) * (1 - fall * 0.6));
        D.forEach((g, i) => { K.tr(g, 420, 120 + i * 62, 1); K.op(g, seg(t, 2 + i * 2.6, 0.5)); if (t > 2 + i * 2.6 && !this['_d' + i]) { this['_d' + i] = 1; api.sfx(i === 4 ? 'thump' : 'blip'); } });
        arrows.forEach((c, i) => {
          const f = ((t * 0.6) + i / arrows.length) % 1, on = t > 7 && t < 12.5;
          K.tr(c, 230 + Math.sin(i * 2.1) * 60, 320 + f * 260, on ? 1 : 0); K.op(c, on ? 1 - f : 0);
        });
        const w = seg(t, 7, 5, ease.out);
        set(wd, { text: t > 7 ? `withdrawals: $${(w * 6).toFixed(1)} billion in 72 h` : '' });
        set(hole, { text: t > 12.5 ? 'shortfall ≈ $8 billion' : '' }); hole.style.fill = A2;
        K.op(motto, seg(t, 19, 0.8));
        if (t > 19 && !this._c) { this._c = 1; api.sfx('chime'); }
      };
    },
    details: `
      <p>By 2022 <b>FTX</b>, founded in 2019 by <b>Sam Bankman-Fried</b> (“SBF”), was one of the world’s largest crypto exchanges, valued at $32 billion. SBF testified before Congress, funded stadium names and Super Bowl ads, and bailed out failing lenders during the Terra contagion.</p>
      <p>On <b>2 November 2022</b> CoinDesk reported that much of the balance sheet of <b>Alameda Research</b>, SBF’s trading firm, consisted of <b>FTT</b>, a token FTX itself had created. On 6 November Binance CEO Changpeng Zhao announced that Binance would sell its FTT holdings, and customers withdrew about $6 billion within 72 hours. On <b>8 November</b> FTX stopped processing withdrawals and Binance signed a non-binding deal to buy it, then walked away the next day after looking at the books. On <b>11 November</b> FTX filed for Chapter 11 bankruptcy with a shortfall of up to <b>$8 billion</b>: customer deposits had been used by Alameda for trading, loans, venture investments and political donations.</p>
      <p>In November 2023 a New York jury convicted Bankman-Fried of fraud and conspiracy; in March 2024 he was sentenced to 25 years in prison. In the bankruptcy, most customers were eventually repaid in dollars at the November 2022 value of their claims.</p>
      <div class="why"><b>Why it matters:</b> FTX ended the boom that began with DeFi summer and closes this episode where Mt. Gox left off: custodians fail, protocols keep running. On 11 November 2022 Bitcoin and Ethereum produced blocks as usual.</div>`,
    links: [['The Block: FTX collapse timeline', 'https://www.theblock.co/post/186132/ftx-collapse-timeline-six-days-that-rocked-the-crypto-industry'], ['Bankruptcy of FTX (Wikipedia)', 'https://en.wikipedia.org/wiki/Bankruptcy_of_FTX']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'now', year: new Date().getUTCFullYear(), date: 'live',
    title: 'Still Running', who: 'Ethereum’s beacon chain, right now',
    accent: '#8c8cff', accent2: '#c3ff8c', mood: 'hope',
    finale: true, flash: 'NOW', yearLabel: 'Today',
    lines: [],
    details: `
      <p>Through hacks, forks, bubbles and bankruptcies, the chains themselves kept running. What you see now is <b>live</b>: the slot number is the real current slot of Ethereum’s beacon chain, computed in your browser from its genesis time (1 December 2020, 12:00:23 UTC) and its 12-second clock. A new card appears exactly when the real network starts its next slot.</p>
      <p>The proposers, transactions, attestation figures and the occasional missed slot (about 1 % on the real network) are <b>simulated</b>, since this page makes no network requests. The Bitcoin block height is an <b>estimate</b> from the 840,000th block (the halving of 20 April 2024) and an average block interval of a little under ten minutes.</p>
      <p><b>Where this episode stops:</b> at the end of 2022. The years after, with spot bitcoin ETFs, new halvings and Ordinals, and the newest questions about AI-driven attacks and the coming threat of quantum computers to today’s signatures, belong to <b>Episode 3</b>, once we know how that story turns out.</p>
      <p>Episode 1, <b>The Road to Genesis</b>, tells how cryptographers and cypherpunks built the pieces of Bitcoin, from 1976 to the genesis block in 2009. You can open it from the card on the right of the chain, or from the title screen.</p>
      <div class="why"><b>The thread through both episodes:</b> trust minimised, not eliminated. Each fork, crash and upgrade in this story was a fight about whom you have to trust: miners, developers, companies, code, or yourself.</div>`,
    links: [['Episode 1: The Road to Genesis', '../index.html'], ['Beacon chain explorer (beaconcha.in)', 'https://beaconcha.in/'], ['Bitcoin block explorer (mempool.space)', 'https://mempool.space/']],
  });
})();
