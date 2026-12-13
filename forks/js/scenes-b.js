/* =========================================================================
   Episode 2 · scenes-b.js — Chapters: 2015 → 2018
   ========================================================================= */
(function () {
  'use strict';
  const { el, set, seg, win, ease, clamp, lerp, mix, rng } = U;
  const S = window.SCENES;

  /** Square block with a label; origin = centre. */
  function blk(p, col, w, txt, sub) {
    const g = el('g', null, p);
    el('rect', { x: -w / 2, y: -w / 2, width: w, height: w, rx: Math.min(10, w / 6), fill: mix(col, '#000000', 0.6), stroke: col, 'stroke-width': 3 }, g);
    if (txt) el('text', { y: sub ? 0 : 5, 'text-anchor': 'middle', class: 'mono', 'font-size': 12, fill: '#fff', text: txt }, g);
    if (sub) el('text', { y: 16, 'text-anchor': 'middle', class: 'lbl tiny', fill: col, text: sub }, g);
    return g;
  }

  // ----------------------------------------------------------------------
  S.push({
    id: 'ethereum', year: 2015, date: '30 July 2015',
    title: 'Ethereum Goes Live', who: 'Vitalik Buterin · Gavin Wood · and co-founders',
    accent: '#8c8cff', accent2: '#c3ff8c', mood: 'hope',
    lines: [
      'In 2014 Ethereum sells ether to the public for about 31,500 bitcoins, then roughly 18 million dollars.',
      'Gavin Wood writes the Yellow Paper, an exact specification of the Ethereum Virtual Machine. On 30 July 2015, Frontier goes live.',
      'Now anyone can deploy a program that lives on the blockchain, holds money and runs exactly as written.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      // globe of nodes
      const C = [300, 300], R = 190;
      const globe = el('g', null, svg);
      el('circle', { cx: C[0], cy: C[1], r: R, fill: '#12122e', stroke: A, 'stroke-width': 3 }, globe);
      const mer = [];
      for (let i = 0; i < 4; i++) mer.push(el('ellipse', { cx: C[0], cy: C[1], rx: R, ry: R, fill: 'none', stroke: A, 'stroke-opacity': 0.35, 'stroke-width': 1.5 }, globe));
      [-0.5, 0, 0.5].forEach(k => el('ellipse', { cx: C[0], cy: C[1] + k * R, rx: R * Math.sqrt(1 - k * k), ry: R * 0.16 * Math.sqrt(1 - k * k), fill: 'none', stroke: A, 'stroke-opacity': 0.3 }, globe));
      const Rr = rng(15), dots = [];
      for (let i = 0; i < 22; i++) dots.push({ lon: Rr() * Math.PI * 2, lat: (Rr() - 0.5) * 2.6, n: el('circle', { r: 6, fill: A2 }, svg) });
      const gl = K.label(svg, 300, 518, 'every node runs the same EVM', 'lbl small dim');
      // crowdsale
      const sale = el('text', { x: 300, y: 70, 'text-anchor': 'middle', class: 'mono', 'font-size': 28, 'font-weight': 700, fill: '#f7931a' }, svg);
      const saleL = K.label(svg, 300, 100, 'ether sale · 22 July – 2 September 2014', 'lbl tiny dim');
      // contract card
      const card = el('g', null, svg);
      el('rect', { x: -170, y: -110, width: 340, height: 220, rx: 14, fill: '#14142e', stroke: A2, 'stroke-width': 2 }, card);
      el('text', { x: -150, y: -80, class: 'lbl tiny', fill: A2, text: 'CONTRACT  0x5a0b…9c1e' }, card);
      const code = ['balance:   12.5 ETH', 'storage:   name → owner', 'code:      register()', '           transfer()', '           withdraw()'];
      code.forEach((c, i) => el('text', { x: -150, y: -44 + i * 30, class: 'mono', 'font-size': 16, fill: '#dfe4f2', text: c }, card));
      // gas meter
      const gasBg = el('rect', { x: 600, y: 470, width: 230, height: 14, rx: 7, fill: '#fff', opacity: 0.08 }, svg);
      const gas = el('rect', { x: 600, y: 470, height: 14, rx: 7, fill: '#ff8bd1' }, svg);
      const gasT = el('text', { x: 715, y: 460, 'text-anchor': 'middle', class: 'lbl tiny', fill: '#ff8bd1' }, svg);
      // chain
      const blocks = [];
      for (let i = 0; i < 6; i++) blocks.push(blk(svg, A, 62, i === 0 ? 'genesis' : '#' + i, i === 0 ? 'Frontier' : null));
      const banner = K.label(svg, 600, 620, '30 July 2015 · block 0', 'lbl wide accent');

      return t => {
        K.op(globe, seg(t, 0.2, 0.8));
        mer.forEach((m, i) => { const a = (t * 0.25 + i * Math.PI / 4) % Math.PI; m.setAttribute('rx', Math.abs(Math.cos(a)) * R); });
        dots.forEach(d => {
          const lon = d.lon + t * 0.25, x = Math.cos(d.lat) * Math.sin(lon), z = Math.cos(d.lat) * Math.cos(lon), y = Math.sin(d.lat);
          set(d.n, { cx: C[0] + x * R * 0.96, cy: C[1] - y * R * 0.6 * 0.96 });
          K.op(d.n, seg(t, 0.8, 0.8) * (z > 0 ? 1 : 0.25));
        });
        K.op(gl, seg(t, 1.2, 0.6));
        const sp = seg(t, 0.5, 4, ease.out);
        set(sale, { text: '≈ ' + Math.round(sp * 31500).toLocaleString('en-US') + ' BTC raised' });
        K.op(sale, seg(t, 0.4, 0.4)); K.op(saleL, seg(t, 0.8, 0.4));
        blocks.forEach((b, i) => K.pop(b, 440 + i * 80, 560, seg(t, 8 + i * 0.8, 0.5)));
        blocks.forEach((b, i) => { if (t > 8 + i * 0.8 && this._b !== i && i >= (this._b || -1)) { this._b = i; api.sfx('blip'); } });
        K.op(banner, seg(t, 8.5, 0.6));
        K.pop(card, 700, 230, seg(t, 13, 0.7));
        const g = ((t - 14) % 4) / 4;
        set(gas, { width: t > 14 ? 230 * g : 0 });
        set(gasT, { text: t > 14 ? `gas used: ${Math.floor(g * 52000).toLocaleString('en-US')}` : '' });
        K.op(gasBg, seg(t, 14, 0.4));
        if (t > 13 && !this._c) { this._c = 1; api.sfx('chime'); }
      };
    },
    details: `
      <p>Buterin announced Ethereum in January 2014 at the North American Bitcoin Conference in Miami. Its co-founders included <b>Gavin Wood</b>, <b>Joseph Lubin</b>, <b>Charles Hoskinson</b>, <b>Anthony Di Iorio</b>, <b>Mihai Alisie</b>, <b>Amir Chetrit</b> and <b>Jeffrey Wilcke</b>.</p>
      <p>From <b>22 July to 2 September 2014</b> the project sold about 60 million ether for roughly <b>31,500 BTC</b>, then about $18 million, one of the first large crowdsales. Gavin Wood’s <b>Yellow Paper</b> formally specified the <b>Ethereum Virtual Machine</b> (EVM), and he proposed <b>Solidity</b>, the language most contracts are written in.</p>
      <p>The genesis block of <b>Frontier</b> was created on <b>30 July 2015</b>. It was a bare-bones release for developers, with a command-line interface and warnings that things could break. Accounts in Ethereum are either people (keys) or <b>contracts</b>: code with its own balance and storage that runs whenever someone sends it a transaction. Every operation costs <b>gas</b>, which keeps miners paid and stops runaway programs.</p>
      <div class="why"><b>Why it matters:</b> Bitcoin is a ledger of coins. Ethereum is a ledger of <i>programs and their state</i>, a shared computer nobody owns. Tokens, DAOs, DeFi and NFTs, the next chapters of this story, are all just contracts.</div>`,
    links: [['Ethereum Yellow Paper', 'https://ethereum.github.io/yellowpaper/paper.pdf'], ['Ethereum: history and forks', 'https://ethereum.org/en/history/']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'blocksize', year: 2015, date: 'August 2015 – August 2017',
    title: 'The Block Size War', who: 'Small blocks vs. big blocks',
    accent: '#f7931a', accent2: '#4fd1ff', mood: 'tension',
    lines: [
      'Bitcoin blocks are capped at one megabyte, a safety limit Satoshi added in 2010. By 2015 they are full, and fees rise.',
      'One camp wants bigger blocks for cheap payments. The other wants small blocks so anyone can run a node, and to scale in layers.',
      'The fight lasts two years. In 2017 users threaten to reject non-signalling blocks, the miners give in, and SegWit activates.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      // the full block
      const box = el('g', null, svg);
      el('rect', { x: -150, y: -110, width: 300, height: 220, rx: 14, fill: '#1c1208', stroke: A, 'stroke-width': 4 }, box);
      el('text', { x: 0, y: -124, 'text-anchor': 'middle', class: 'lbl', fill: A, 'font-weight': 700, text: 'block · max 1 MB' }, box);
      const tiles = [];
      for (let i = 0; i < 40; i++) tiles.push(el('rect', { x: -136 + (i % 8) * 34, y: -96 + Math.floor(i / 8) * 40, width: 30, height: 34, rx: 4, fill: mix(A, '#ffffff', (i * 37 % 10) / 25) }, box));
      // mempool queue
      const R = rng(9), queue = [];
      for (let i = 0; i < 30; i++) queue.push({ n: el('rect', { width: 26, height: 26, rx: 4, fill: '#8f98b3' }, svg), x: 610 + (i % 6) * 32 + R() * 4, y: 260 - Math.floor(i / 6) * 32 });
      const qL = K.label(svg, 700, 300, 'waiting transactions', 'lbl tiny dim');
      const fee = el('text', { x: 700, y: 330, 'text-anchor': 'middle', class: 'mono', 'font-size': 20, fill: '#ff5f6d' }, svg);
      // tug of war
      const rope = el('line', { x1: 140, y1: 520, x2: 760, y2: 520, stroke: '#c9a56b', 'stroke-width': 7, 'stroke-linecap': 'round' }, svg);
      const flag = el('path', { d: 'M0,0 V-40 L30,-30 L0,-20', fill: '#fff', stroke: '#fff', 'stroke-width': 3 }, svg);
      const L = [], Rg = [];
      for (let i = 0; i < 3; i++) { L.push(K.person(svg, A2)); Rg.push(K.person(svg, A)); }
      const lL = K.label(svg, 220, 640, 'bigger blocks · cheap on-chain payments', 'lbl tiny accent2');
      const lR = K.label(svg, 680, 640, 'small blocks · full nodes for all · layers', 'lbl tiny accent');
      const names = K.label(svg, 450, 428, 'Bitcoin XT · Classic · Unlimited · New York Agreement · UASF', 'lbl tiny dim');
      const sw = el('g', null, svg);
      el('rect', { x: -170, y: -28, width: 340, height: 56, rx: 28, fill: A }, sw);
      el('text', { y: 8, 'text-anchor': 'middle', class: 'lbl', fill: '#1b0f00', 'font-weight': 700, text: 'SegWit active · 24 Aug 2017' }, sw);

      return t => {
        K.pop(box, 300, 210, seg(t, 0.2, 0.6));
        const fill = seg(t, 0.8, 4, ease.linear);
        tiles.forEach((n, i) => K.op(n, i < fill * tiles.length ? 1 : 0));
        queue.forEach((q, i) => {
          const p = seg(t, 4 + i * 0.12, 0.4);
          K.tr(q.n, q.x, q.y + (1 - p) * -40, 1); K.op(q.n, p);
        });
        K.op(qL, seg(t, 4.5, 0.5));
        const f = seg(t, 4, 5, ease.in);
        set(fee, { text: t > 4 ? `average fee: $${(0.05 + f * 9.95).toFixed(2)} ↑` : '' });
        // the war
        const w = seg(t, 9, 0.6);
        K.op(rope, w); K.op(names, seg(t, 10, 0.6));
        const shift = t < 9 ? 0 : Math.sin((t - 9) * 1.3) * 26 * (1 - seg(t, 18, 2)) + seg(t, 18, 2, ease.out) * 70;
        L.forEach((p, i) => K.pop(p, 150 + i * 70 + shift, 450, w, -8));
        Rg.forEach((p, i) => K.pop(p, 610 + i * 70 + shift, 450, w, 8));
        K.tr(flag, 450 + shift, 520, w); K.op(flag, w);
        K.op(lL, seg(t, 9.5, 0.5)); K.op(lR, seg(t, 9.8, 0.5));
        if (t > 9 && Math.floor((t - 9) / 2.4) !== this._k && t < 18) { this._k = Math.floor((t - 9) / 2.4); api.sfx('thump'); }
        K.pop(sw, 450, 372, seg(t, 19, 0.6));
        if (t > 19 && !this._c) { this._c = 1; api.sfx('chime'); }
      };
    },
    details: `
      <p>In 2010 Satoshi quietly added a <b>1 MB block size limit</b> as an anti-spam measure, suggesting it could be raised later. By 2015 the limit was being reached, confirmation times grew, and fees climbed, peaking at an average above $50 in December 2017.</p>
      <p>The <b>big-block</b> camp (including Gavin Andresen, Mike Hearn, Roger Ver and several large miners and businesses) wanted a hard fork to raise the limit: <b>Bitcoin XT</b> (2015), <b>Bitcoin Classic</b> (2016), <b>Bitcoin Unlimited</b>. The <b>small-block</b> camp, including most Bitcoin Core developers, argued that bigger blocks would make running a full node expensive and centralise the network, and preferred scaling with <b>Segregated Witness (SegWit)</b>, which moves signature data out of the old size count, and with second layers such as Lightning.</p>
      <p>In May 2017 businesses and miners signed the <b>New York Agreement</b>: SegWit now, a 2 MB hard fork later (“SegWit2x”). Meanwhile users pushed a <b>user-activated soft fork</b> (BIP 148), whose nodes would reject non-signalling blocks from 1 August 2017. Miners locked in SegWit via BIP 91 in July, and SegWit activated on <b>24 August 2017</b> at block 481,824. The 2x hard fork was called off in November.</p>
      <div class="why"><b>Why it matters:</b> The war settled who has the final say in Bitcoin: not miners or companies, but the users who run nodes and choose which rules to enforce. Those who disagreed did the only thing left: they forked.</div>`,
    links: [['The Blocksize War (book by Jonathan Bier)', 'https://www.goodreads.com/book/show/57524298-the-blocksize-war'], ['Segregated Witness (Bitcoin Wiki)', 'https://en.bitcoin.it/wiki/Segregated_Witness'], ['BIP 148', 'https://github.com/bitcoin/bips/blob/master/bip-0148.mediawiki']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'dao', year: 2016, date: 'April – July 2016',
    title: 'The DAO', who: 'Slock.it · the Ethereum community',
    accent: '#ff5f6d', accent2: '#8c8cff', mood: 'tension',
    lines: [
      'The DAO is an investment fund with no managers, only code. Investors pour in ether worth about 150 million dollars.',
      'On 17 June an attacker exploits a flaw: the contract pays before it updates the balance, so withdrawals repeat. 3.6 million ether drain away.',
      'Ethereum hard-forks to return the funds. A minority refuses, “code is law”, and keeps the old chain alive: Ethereum Classic.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const card = el('g', null, svg);
      el('rect', { x: -210, y: -88, width: 420, height: 176, rx: 12, fill: '#141428', stroke: A2, 'stroke-width': 2 }, card);
      const lines = [['function withdraw() {', '#cfd6ea'], ['  send(msg.sender, balance);', '#ff9aa4'], ['  balance = 0;', '#8f98b3'], ['}', '#cfd6ea']];
      const L = lines.map(([s, c], i) => el('text', { x: -190, y: -46 + i * 32, class: 'mono', 'font-size': 18, fill: c, text: s }, card));
      const n1 = el('text', { x: 200, y: -10, 'text-anchor': 'end', class: 'lbl tiny', fill: A, text: '① pays first' }, card);
      const n2 = el('text', { x: 200, y: 22, 'text-anchor': 'end', class: 'lbl tiny', fill: '#8f98b3', text: '② updates later' }, card);
      // vault
      const vault = el('g', null, svg);
      el('rect', { x: -90, y: -80, width: 180, height: 160, rx: 14, fill: '#22223e', stroke: A2, 'stroke-width': 3 }, vault);
      el('circle', { r: 40, fill: 'none', stroke: A2, 'stroke-width': 5 }, vault);
      for (let i = 0; i < 6; i++) el('line', { x1: 0, y1: 0, x2: Math.cos(i) * 40, y2: Math.sin(i) * 40, stroke: A2, 'stroke-width': 3 }, vault);
      const vT = el('text', { x: 0, y: 112, 'text-anchor': 'middle', class: 'mono', 'font-size': 18, fill: '#fff' }, vault);
      // recursion stack
      const stack = [];
      for (let i = 0; i < 7; i++) {
        const g = el('g', null, svg);
        el('rect', { x: 0, y: -13, width: 150, height: 26, rx: 6, fill: mix(A, '#000000', 0.55), stroke: A }, g);
        el('text', { x: 10, y: 5, class: 'mono', 'font-size': 13, fill: '#fff', text: 'withdraw()' + (i ? ' ↺' : '') }, g);
        stack.push(g);
      }
      const coins = []; for (let i = 0; i < 8; i++) coins.push(K.coin(svg, 12, A2, 'Ξ'));
      const att = K.person(svg, '#40404f', 'attacker');
      const drained = el('text', { x: 450, y: 440, 'text-anchor': 'middle', class: 'mono', 'font-size': 26, 'font-weight': 700, fill: A }, svg);
      // the fork
      const Y = 560;
      const pre = [blk(svg, '#8f98b3', 46), blk(svg, '#8f98b3', 46)];
      const up = [], dn = [];
      for (let i = 0; i < 4; i++) { up.push(blk(svg, A2, 46)); dn.push(blk(svg, '#3ab06a', 46)); }
      const fb = K.label(svg, 130, Y + 52, 'block 1,920,000 · 20 July 2016', 'lbl tiny dim');
      const lu = K.label(svg, 530, Y - 34, 'Ethereum (ETH) · funds returned', 'lbl small accent2', 'start');
      const ld = K.label(svg, 530, Y + 46, 'Ethereum Classic (ETC) · “code is law”', 'lbl small', 'start');
      const lnU = el('path', { d: `M183,${Y} C230,${Y} 230,${Y - 40} 277,${Y - 40}`, stroke: A2, 'stroke-width': 3, fill: 'none' }, svg);
      const lnD = el('path', { d: `M183,${Y} C230,${Y} 230,${Y + 40} 277,${Y + 40}`, stroke: '#3ab06a', 'stroke-width': 3, fill: 'none' }, svg);

      return t => {
        K.pop(card, 240, 115, seg(t, 0.2, 0.6));
        K.op(n1, seg(t, 8, 0.4)); K.op(n2, seg(t, 8.6, 0.4));
        K.pop(vault, 720, 130, seg(t, 0.6, 0.6));
        const raise = seg(t, 1, 3, ease.out), drain = seg(t, 9.5, 8, ease.inOut);
        const bal = raise * 11.5 - drain * 3.6;
        set(vT, { text: bal.toFixed(1) + 'M ETH' });
        stack.forEach((g, i) => K.pop(g, 120 + i * 16, 240 + i * 22, seg(t, 9 + i * 0.6, 0.3)));
        K.pop(att, 840, 290, seg(t, 8.5, 0.5));
        coins.forEach((c, i) => {
          const f = ((t - 9.5) * 0.7 + i / coins.length) % 1, on = t > 9.5 && t < 17.5;
          const [x, y] = K.qb(720, 190, 830, 200, 840, 290, f);
          K.tr(c, x, y, on ? 1 : 0); K.op(c, on ? Math.sin(f * Math.PI) : 0);
        });
        set(drained, { text: drain > 0 ? `drained: ${(drain * 3.6).toFixed(2)} million ETH` : '' });
        if (t > 9.5 && t < 17.5 && Math.floor(t * 4) !== this._k) { this._k = Math.floor(t * 4); api.sfx('tick'); }
        L[1].style.fill = t > 8 && Math.floor(t * 3) % 2 ? '#ff5f6d' : '#ff9aa4';
        // fork
        pre.forEach((b, i) => K.pop(b, 100 + i * 60, Y, seg(t, 18 + i * 0.2, 0.4)));
        up.forEach((b, i) => K.pop(b, 300 + i * 60, Y - 40, seg(t, 19 + i * 0.35, 0.4)));
        dn.forEach((b, i) => K.pop(b, 300 + i * 60, Y + 40, seg(t, 19.2 + i * 0.5, 0.4)));
        K.op(lnU, seg(t, 18.8, 0.3)); K.op(lnD, seg(t, 19, 0.3));
        K.op(fb, seg(t, 18.5, 0.5)); K.op(lu, seg(t, 20, 0.5)); K.op(ld, seg(t, 20.6, 0.5));
        if (t > 18.8 && !this._f) { this._f = 1; api.sfx('chime'); }
      };
    },
    details: `
      <p><b>The DAO</b> (“decentralised autonomous organisation”), built by the German start-up <b>Slock.it</b>, was a smart contract meant to act as a venture fund steered by its token holders’ votes. Its token sale in <b>April–May 2016</b> collected about 12 million ether from more than 11,000 people, worth around <b>$150 million</b> and about <b>14 % of all ether</b> then in existence.</p>
      <p>On <b>17 June 2016</b> an attacker exploited a <b>re-entrancy</b> bug in the “split” function: the contract sent ether to the caller <i>before</i> updating its records, and the caller’s code called back into the contract again and again inside the same transaction. About <b>3.6 million ETH</b> moved into a “child DAO”, where by the contract’s own rules it was locked for 28 days.</p>
      <p>That window gave the community time to argue. On <b>20 July 2016</b>, at <b>block 1,920,000</b>, a hard fork supported by roughly 85 % of the hash power moved the funds into a recovery contract from which investors could withdraw. Those who believed the blockchain must be immutable, whatever the outcome, kept mining the original chain: <b>Ethereum Classic</b>.</p>
      <div class="why"><b>Why it matters:</b> The DAO was the first great test of “code is law”. Ethereum chose social consensus over immutability once, and never did again. Re-entrancy became the textbook bug every smart contract auditor checks first.</div>`,
    links: [['Ethereum Foundation: hard fork completed', 'https://blog.ethereum.org/2016/07/20/hard-fork-completed'], ['The DAO (Wikipedia)', 'https://en.wikipedia.org/wiki/The_DAO'], ['Gemini Cryptopedia: the DAO hack', 'https://www.gemini.com/cryptopedia/the-dao-hack-makerdao']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'bch', year: 2017, date: '1 August 2017',
    title: 'The Great Fork: Bitcoin Cash', who: 'Roger Ver · Bitmain · ViaBTC',
    accent: '#0ac18e', accent2: '#f7931a', mood: 'tension',
    lines: [
      'On 1 August 2017 the big-block camp leaves. After block 478,558, a new chain, Bitcoin Cash, accepts blocks of up to 8 megabytes.',
      'Everyone who held bitcoin now holds the same amount on both chains. A chain split has created a lasting second coin.',
      'Three weeks later SegWit activates on Bitcoin. In November the plan to double its block size anyway is called off.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const Y = 300, FX = 380;
      const pre = [];
      for (let i = 0; i < 4; i++) pre.push(blk(svg, '#8f98b3', 56, i === 3 ? '478,558' : ''));
      const up = [], dn = [];
      for (let i = 0; i < 4; i++) up.push(blk(svg, A2, 56, i === 0 ? '478,559' : '', i === 0 ? '1 MB' : null));
      for (let i = 0; i < 4; i++) dn.push(blk(svg, A, 56 + 26, i === 0 ? '478,559' : '', i === 0 ? '8 MB' : null));
      const lnU = el('path', { d: `M${FX - 50},${Y} C${FX},${Y} ${FX},${Y - 110} ${FX + 50},${Y - 110}`, stroke: A2, 'stroke-width': 4, fill: 'none' }, svg);
      const lnD = el('path', { d: `M${FX - 50},${Y} C${FX},${Y} ${FX},${Y + 110} ${FX + 50},${Y + 110}`, stroke: A, 'stroke-width': 4, fill: 'none' }, svg);
      [lnU, lnD].forEach(n => svg.insertBefore(n, svg.firstChild.nextSibling));
      const lu = K.label(svg, 860, Y - 170, 'Bitcoin (BTC)', 'lbl accent2', 'end');
      const lu2 = K.label(svg, 860, Y - 148, 'small blocks · SegWit · 24 Aug 2017', 'lbl tiny dim', 'end');
      const ld = K.label(svg, 860, Y + 190, 'Bitcoin Cash (BCH)', 'lbl accent', 'end');
      const ld2 = K.label(svg, 860, Y + 212, 'big blocks · no SegWit', 'lbl tiny dim', 'end');
      // the wallet that doubles
      const w = el('g', null, svg);
      const c0 = K.coin(w, 44, A2, '₿');
      const c1 = K.coin(w, 44, A, '₿');
      const wl = el('text', { x: 0, y: 84, 'text-anchor': 'middle', class: 'lbl small', fill: '#fff' }, w);
      const no2x = el('g', null, svg);
      el('rect', { x: -150, y: -22, width: 300, height: 44, rx: 22, fill: 'none', stroke: '#8f98b3', 'stroke-width': 2, 'stroke-dasharray': '6 6' }, no2x);
      el('text', { y: 6, 'text-anchor': 'middle', class: 'lbl small', fill: '#8f98b3', text: 'SegWit2x · cancelled 8 Nov 2017' }, no2x);
      el('line', { x1: -140, y1: 0, x2: 140, y2: 0, stroke: '#ff5f6d', 'stroke-width': 3 }, no2x);

      return t => {
        pre.forEach((b, i) => K.pop(b, 70 + i * 76 - 0, Y, seg(t, 0.2 + i * 0.25, 0.4)));
        if (t > 1.3 && !this._s) { this._s = 1; api.sfx('thump'); }
        K.op(lnU, seg(t, 2, 0.4)); K.op(lnD, seg(t, 2, 0.4));
        up.forEach((b, i) => K.pop(b, FX + 90 + i * 100, Y - 110, seg(t, 2.4 + i * 1.2, 0.4)));
        dn.forEach((b, i) => K.pop(b, FX + 100 + i * 100, Y + 110, seg(t, 2.6 + i * 1.2, 0.4)));
        K.op(lu, seg(t, 3, 0.5)); K.op(lu2, seg(t, 3.3, 0.5)); K.op(ld, seg(t, 3.4, 0.5)); K.op(ld2, seg(t, 3.7, 0.5));
        const sp = seg(t, 9, 1.4, ease.outBack);
        K.pop(w, 190, 560, seg(t, 8, 0.6));
        K.tr(c0, -sp * 60, 0); K.tr(c1, sp * 60, 0); K.op(c1, seg(t, 9, 0.3));
        set(wl, { text: t < 9 ? '1 BTC' : '1 BTC  +  1 BCH' });
        if (t > 9 && !this._c) { this._c = 1; api.sfx('chime'); }
        K.pop(no2x, 630, 600, seg(t, 17, 0.6));
      };
    },
    details: `
      <p>On <b>1 August 2017</b> Bitcoin Cash split from Bitcoin. Both chains share all history up to <b>block 478,558</b>; the first Bitcoin Cash block, 478,559, was mined by the pool ViaBTC and was larger than 1 MB, which Bitcoin nodes rejected. Bitcoin Cash raised the limit to <b>8 MB</b> (later 32 MB), did not adopt SegWit, and added replay protection so a transaction on one chain could not be replayed on the other.</p>
      <p>Its main backers included early investor <b>Roger Ver</b>, mining-hardware giant <b>Bitmain</b> (Jihan Wu) and <b>ViaBTC</b>. Because it is a fork of the <i>chain</i>, every bitcoin holder automatically owned the same amount of BCH: an “airdrop” that inspired a wave of copycat forks such as Bitcoin Gold (October 2017).</p>
      <p>SegWit activated on Bitcoin on <b>24 August 2017</b>. The second half of the New York Agreement, the SegWit2x hard fork to 2 MB, was <b>cancelled on 8 November 2017</b> for lack of consensus.</p>
      <div class="why"><b>Why it matters:</b> This was the first contentious hard fork of Bitcoin that never healed. The market had to decide which chain deserved the name, and it chose BTC by a wide margin. Bitcoin Cash would soon split again.</div>`,
    links: [['Bitcoin Cash (Wikipedia)', 'https://en.wikipedia.org/wiki/Bitcoin_Cash'], ['Bitcoin scalability problem (Wikipedia)', 'https://en.wikipedia.org/wiki/Bitcoin_scalability_problem']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'ico', year: 2017, date: '2017 – 2018',
    title: 'ICO Mania', who: 'ERC-20 tokens · CryptoKitties',
    accent: '#ff8bd1', accent2: '#5dffe0', mood: 'hope',
    lines: [
      'On Ethereum, anyone can create a token in a few lines of code. The ERC-20 standard makes every token work the same way.',
      '2017 is the year of the ICO: start-ups sell tokens, often for just a whitepaper. Billions flow in, and bitcoin nears 20,000 dollars.',
      'Then the bubble bursts. Most projects fail, and through 2018 prices fall by over 80 percent. Crypto winter.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      // factory
      const fac = el('g', null, svg);
      el('rect', { x: -90, y: -70, width: 180, height: 140, rx: 12, fill: '#2a1430', stroke: A, 'stroke-width': 3 }, fac);
      el('rect', { x: -60, y: -110, width: 30, height: 50, fill: '#2a1430', stroke: A, 'stroke-width': 3 }, fac);
      el('text', { y: -14, 'text-anchor': 'middle', class: 'lbl', fill: A, 'font-weight': 700, text: 'ERC-20' }, fac);
      el('text', { y: 14, 'text-anchor': 'middle', class: 'mono', 'font-size': 12, fill: '#cfd6ea', text: 'transfer()' }, fac);
      el('text', { y: 32, 'text-anchor': 'middle', class: 'mono', 'font-size': 12, fill: '#cfd6ea', text: 'balanceOf()' }, fac);
      el('text', { y: 50, 'text-anchor': 'middle', class: 'mono', 'font-size': 12, fill: '#cfd6ea', text: 'approve()' }, fac);
      const names = ['TKN', 'GEM', 'MOON', 'PLAY', 'DATA', 'CHAIN', 'COIN', 'BIT', 'NET', 'X'];
      const cols = ['#ff8bd1', '#5dffe0', '#ffd166', '#8c8cff', '#ff9a5c'];
      const toks = names.map((n, i) => ({ g: K.coin(svg, 26, cols[i % cols.length], n.length > 3 ? n.slice(0, 4) : n), a: -Math.PI * (0.2 + 0.6 * (i / names.length)), d: 120 + (i % 3) * 40 }));
      // price chart (stylised BTC 2017–2018)
      const X0 = 330, X1 = 860, Y0 = 600, Y1 = 120;
      const pts = [[0, 0.04], [0.15, 0.06], [0.3, 0.12], [0.42, 0.2], [0.5, 0.32], [0.56, 0.55], [0.6, 0.98], [0.64, 0.62], [0.7, 0.5], [0.78, 0.42], [0.86, 0.32], [0.93, 0.2], [1, 0.17]];
      const d = pts.map(([x, y], i) => (i ? 'L' : 'M') + (X0 + x * (X1 - X0)).toFixed(1) + ',' + (Y0 - y * (Y0 - Y1)).toFixed(1)).join(' ');
      el('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, stroke: '#fff', 'stroke-opacity': 0.2 }, svg);
      const line = K.drawable(svg, d, { stroke: A2, 'stroke-width': 4, 'stroke-linejoin': 'round' });
      const peak = K.label(svg, X0 + 0.6 * (X1 - X0), Y1 - 16, 'Dec 2017 · ≈ $20,000', 'lbl small accent2');
      const low = K.label(svg, X1 - 10, Y0 - 0.17 * (Y0 - Y1) + 34, 'Dec 2018 · ≈ $3,200', 'lbl small', 'end');
      K.label(svg, X0, Y0 + 26, 'Jan 2017', 'lbl tiny dim', 'start');
      K.label(svg, X1, Y0 + 26, 'Dec 2018', 'lbl tiny dim', 'end');
      const snow = [];
      const R = rng(3);
      for (let i = 0; i < 40; i++) snow.push({ n: el('circle', { r: 1.5 + R() * 2.5, fill: '#dff4ff' }, svg), x: X0 + R() * (X1 - X0 + 40), s: 20 + R() * 40, o: R() * 600 });

      return t => {
        K.pop(fac, 160, 470, seg(t, 0.3, 0.6));
        toks.forEach((k, i) => {
          const p = seg(t, 1.5 + i * 0.45, 0.6);
          K.pop(k.g, 160 + Math.cos(k.a) * k.d, 400 + Math.sin(k.a) * k.d - Math.sin(t + i) * 5, p, Math.sin(t + i) * 10);
          if (p > 0 && !this['_t' + i]) { this['_t' + i] = 1; api.sfx('blip'); }
        });
        K.draw(line, seg(t, 7, 11, ease.linear));
        K.op(peak, seg(t, 13.5, 0.5));
        K.op(low, seg(t, 18, 0.5));
        if (t > 13.5 && !this._p) { this._p = 1; api.sfx('chime'); }
        if (t > 14.5 && !this._d) { this._d = 1; api.sfx('thump'); }
        const sn = seg(t, 17, 2);
        snow.forEach(s => { set(s.n, { cx: s.x + Math.sin(t + s.o) * 10, cy: 80 + ((t * s.s + s.o) % 540) }); K.op(s.n, sn * 0.7); });
      };
    },
    details: `
      <p><b>ERC-20</b>, proposed by Fabian Vogelsteller and Vitalik Buterin in November 2015, defined a common interface for tokens: <code>transfer</code>, <code>balanceOf</code>, <code>approve</code> and a few more. Any wallet or exchange that supported one token now supported all of them, and launching a new currency took an afternoon.</p>
      <p>An <b>initial coin offering</b> (ICO) sold such tokens directly to the public, usually for ether, to fund a project. After early examples like Mastercoin (2013) and Ethereum itself, 2017 brought a flood: projects raised billions of dollars, some in minutes, many with little more than a website. Ethereum’s price rose from about $8 to over $700 within the year, and in <b>December 2017</b> bitcoin briefly approached <b>$20,000</b>.</p>
      <p>The same month a game of collectible digital cats, <b>CryptoKitties</b>, became so popular that it congested the entire Ethereum network, an early warning about scaling.</p>
      <p>Then it collapsed. Many ICOs turned out to be failures or frauds; the US SEC began treating many tokens as securities. By December 2018 bitcoin had fallen to about $3,200 and ether by more than 90 % from its peak.</p>
      <div class="why"><b>Why it matters:</b> The ICO boom proved that Ethereum could create and move value at scale, and that it could also fund an unprecedented bubble. The token standards it produced became the plumbing for everything that came next.</div>`,
    links: [['ERC-20 token standard', 'https://eips.ethereum.org/EIPS/eip-20'], ['Initial coin offering (Wikipedia)', 'https://en.wikipedia.org/wiki/Initial_coin_offering']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'lightning', year: 2018, date: '15 March 2018',
    title: 'The Lightning Network', who: 'Joseph Poon · Thaddeus Dryja',
    accent: '#ffd400', accent2: '#b07cff', mood: 'hope',
    lines: [
      'Instead of writing every coffee to the blockchain, two people lock bitcoin into a channel and update the balance between them, instantly.',
      'Channels link into a network. Payments hop across them, secured by hash locks, so nobody along the way can steal them.',
      'In March 2018 it reaches Bitcoin’s main network. Only opening and closing a channel touches the chain.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const al = K.person(svg, '#4f7cff', 'Alice'), bo = K.person(svg, '#3fb37f', 'Bob');
      const ch = el('rect', { x: 230, y: 136, width: 440, height: 30, rx: 15, fill: '#22223e', stroke: A, 'stroke-width': 2 }, svg);
      const fillA = el('rect', { x: 232, y: 138, height: 26, rx: 13, fill: '#4f7cff' }, svg);
      const fillB = el('rect', { y: 138, height: 26, rx: 13, fill: '#3fb37f' }, svg);
      const ta = el('text', { x: 240, y: 124, class: 'mono', 'font-size': 15, fill: '#9fb6ff' }, svg);
      const tb = el('text', { x: 660, y: 124, 'text-anchor': 'end', class: 'mono', 'font-size': 15, fill: '#8fe0b5' }, svg);
      const upd = el('text', { x: 450, y: 200, 'text-anchor': 'middle', class: 'lbl tiny dim' }, svg);
      const onc = K.label(svg, 450, 60, 'on-chain: open channel (once) … close channel (once)', 'lbl tiny accent');
      // network
      const N = [[120, 470], [250, 380], [260, 580], [400, 470], [540, 380], [560, 580], [690, 470], [800, 380], [810, 580]];
      const E = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [6, 7], [6, 8], [1, 4], [2, 5]];
      const route = [0, 1, 3, 4, 6, 7];
      const lines = E.map(([a, b]) => el('line', { x1: N[a][0], y1: N[a][1], x2: N[b][0], y2: N[b][1], stroke: A2, 'stroke-width': 3, opacity: 0.35 }, svg));
      const nodes = N.map(([x, y]) => el('circle', { cx: x, cy: y, r: 16, fill: '#1c1c3a', stroke: A2, 'stroke-width': 3 }, svg));
      const bolt = el('path', { d: 'M4,-16 L-8,2 H0 L-4,16 L8,-2 H0 Z', fill: A, filter: 'url(#glow)' }, svg);
      const lk = K.label(svg, 120, 520, 'pays', 'lbl tiny dim'), lk2 = K.label(svg, 800, 345, 'receives', 'lbl tiny dim');
      const hl = K.label(svg, 450, 650, 'hash time-locked: each hop gets paid only if the next one is', 'lbl tiny dim');

      return t => {
        K.pop(al, 160, 120, seg(t, 0.2, 0.5)); K.pop(bo, 740, 120, seg(t, 0.4, 0.5));
        const o = seg(t, 1, 0.6);
        K.op(ch, o); K.op(fillA, o); K.op(fillB, o); K.op(onc, seg(t, 1.2, 0.6));
        const n = Math.max(0, Math.floor((t - 2) * 2.2));
        const bal = 0.5 + 0.35 * Math.sin((t - 2) * 1.4) * (t > 2 ? 1 : 0);
        const wA = 436 * bal;
        set(fillA, { width: Math.max(0, wA - 2) }); set(fillB, { x: 232 + wA + 2, width: Math.max(0, 436 - wA - 2) });
        set(ta, { text: Math.round(bal * 100000).toLocaleString('en-US') + ' sats' });
        set(tb, { text: Math.round((1 - bal) * 100000).toLocaleString('en-US') + ' sats' });
        set(upd, { text: t > 2 ? `off-chain updates: ${n.toLocaleString('en-US')}` : '' });
        if (t > 2 && n !== this._n) { this._n = n; if (n % 2 === 0) api.sfx('tick'); }
        const net = seg(t, 9, 0.8);
        lines.forEach(l => K.op(l, net * 0.35)); nodes.forEach(c => K.op(c, net));
        K.op(lk, net); K.op(lk2, net); K.op(hl, seg(t, 12, 0.6));
        const f = Math.max(0, ((t - 10) / 2.6) % 1), on = t > 10;
        const seg_ = Math.min(route.length - 2, Math.floor(f * (route.length - 1))), r = f * (route.length - 1) - seg_;
        const a = N[route[seg_]], b = N[route[seg_ + 1]];
        K.tr(bolt, lerp(a[0], b[0], r), lerp(a[1], b[1], r), on ? 1.4 : 0); K.op(bolt, on ? 1 : 0);
        route.slice(0, -1).forEach((x, i) => {
          const ei = E.findIndex(([p, q]) => (p === x && q === route[i + 1]) || (q === x && p === route[i + 1]));
          set(lines[ei], { stroke: on && i <= seg_ ? A : A2, opacity: on && i <= seg_ ? 1 : net * 0.35 });
        });
        if (on && seg_ !== this._s) { this._s = seg_; api.sfx('blip'); if (seg_ === route.length - 2) api.sfx('chime'); }
      };
    },
    details: `
      <p>The <b>Lightning Network</b> was described by <b>Joseph Poon</b> and <b>Thaddeus Dryja</b> in a 2015 paper (final version January 2016), building on older ideas of payment channels. Two parties lock funds in a 2-of-2 multisignature output, then exchange signed but unbroadcast transactions that redistribute the balance. Only the final state is settled on-chain. Cheating, by broadcasting an old state, lets the other side take all the funds.</p>
      <p>Payments across several channels use <b>hashed time-locked contracts</b> (HTLCs): the receiver reveals a secret whose hash locks every hop, so each intermediary is paid only if it forwards the payment. SegWit, activated in 2017, fixed the transaction malleability that had made channels unsafe.</p>
      <p>On <b>15 March 2018</b> Lightning Labs released <b>lnd 0.4-beta</b>, the first implementation it recommended for real bitcoin on mainnet; c-lightning (Blockstream) and Eclair (ACINQ) followed the same path. Later upgrades, such as <b>Taproot</b> (activated in November 2021), made channels cheaper and more private.</p>
      <div class="why"><b>Why it matters:</b> Lightning is Bitcoin’s answer to the block size war: keep the base layer small and secure, and scale payments in a layer on top. Ethereum would take a similar path with rollups.</div>`,
    links: [['The Lightning Network paper (PDF)', 'https://lightning.network/lightning-network-paper.pdf'], ['Lightning Labs: lnd mainnet beta', 'https://lightning.engineering/posts/2018-03-15-lnd-beta']],
  });

  // ----------------------------------------------------------------------
  S.push({
    id: 'hashwar', year: 2018, date: '15 November 2018',
    title: 'Hash War: Bitcoin SV', who: 'Craig Wright · Calvin Ayre vs. Bitcoin ABC',
    accent: '#eab300', accent2: '#0ac18e', mood: 'tension',
    lines: [
      'Bitcoin Cash splits again. Craig Wright, who claims to be Satoshi, wants even bigger blocks and “Satoshi’s Vision”: Bitcoin SV.',
      'On 15 November 2018 both sides aim their hash power at each other’s chain. In the end, the two chains simply part.',
      'The family tree keeps growing. In 2024 a UK court rules that Wright is not Satoshi.',
    ],
    art(svg, api) {
      const A = this.accent, A2 = this.accent2;
      const BTC = '#f7931a';
      const trunk = K.drawable(svg, 'M40,140 H860', { stroke: BTC, 'stroke-width': 8, 'stroke-linecap': 'round' });
      const bchB = K.drawable(svg, 'M240,140 C300,140 300,320 380,320 H860', { stroke: A2, 'stroke-width': 7, 'stroke-linecap': 'round' });
      const bsvB = K.drawable(svg, 'M520,320 C580,320 580,500 660,500 H860', { stroke: A, 'stroke-width': 7, 'stroke-linecap': 'round' });
      const twigs = [['M330,140 C360,140 370,90 420,80', 'Bitcoin Gold · Oct 2017'], ['M400,140 C430,140 440,200 480,210', 'Bitcoin Diamond · Nov 2017'], ['M600,320 C630,320 640,260 690,250', 'BCH ABC → eCash · 2020']]
        .map(([d, n]) => ({ p: K.drawable(svg, d, { stroke: '#8f98b3', 'stroke-width': 3, 'stroke-dasharray': '1 1' }), l: K.label(svg, 0, 0, n, 'lbl tiny dim') }));
      twigs.forEach((w, i) => { const xy = [[425, 72], [490, 232], [696, 244]][i]; set(w.l, { x: xy[0], y: xy[1], 'text-anchor': 'start' }); });
      const l1 = K.label(svg, 860, 125, 'Bitcoin · BTC', 'lbl', 'end'); l1.style.fill = BTC;
      const l2 = K.label(svg, 860, 305, 'Bitcoin Cash · BCH · 2017', 'lbl accent2', 'end');
      const l3 = K.label(svg, 860, 485, 'Bitcoin SV · BSV · 2018', 'lbl accent', 'end');
      // hash cannons
      const bar = (x, col, lbl) => {
        const g = el('g', null, svg);
        el('rect', { x: -20, y: -150, width: 40, height: 150, rx: 6, fill: '#fff', opacity: 0.06 }, g);
        const f = el('rect', { x: -20, width: 40, rx: 6, fill: col }, g);
        el('text', { y: 26, 'text-anchor': 'middle', class: 'lbl tiny', fill: col, text: lbl }, g);
        K.tr(g, x, 640); return { g, f };
      };
      const hb = bar(130, A2, 'ABC hash'), hs = bar(220, A, 'SV hash');
      const hl = K.label(svg, 175, 440, 'hash war', 'lbl wide accent');
      const shots = []; for (let i = 0; i < 6; i++) shots.push(el('circle', { r: 5, fill: i % 2 ? A : A2, filter: 'url(#glow)' }, svg));

      return t => {
        K.draw(trunk, seg(t, 0.2, 2));
        K.op(l1, seg(t, 1.5, 0.5));
        K.draw(bchB, seg(t, 2.5, 2)); K.op(l2, seg(t, 4, 0.5));
        twigs.forEach((w, i) => { K.draw(w.p, seg(t, 5 + i * 0.6, 1)); K.op(w.l, seg(t, 5.6 + i * 0.6, 0.5)); });
        const war = win(t, 9, 16.5, 0.6);
        K.op(hb.g, war); K.op(hs.g, war); K.op(hl, war);
        const h1 = 60 + 40 * Math.sin(t * 2.1), h2 = 90 + 50 * Math.sin(t * 1.7 + 1);
        set(hb.f, { y: -h1, height: h1 }); set(hs.f, { y: -h2, height: h2 });
        shots.forEach((s, i) => {
          const f = ((t * 0.9) + i / shots.length) % 1;
          const [x, y] = i % 2 ? K.qb(220, 500, 400, 330, 560, 330, f) : K.qb(130, 500, 360, 360, 560, 500, f);
          set(s, { cx: x, cy: y }); K.op(s, war * Math.sin(f * Math.PI));
        });
        if (war > 0.5 && Math.floor(t * 1.2) !== this._k) { this._k = Math.floor(t * 1.2); api.sfx('thump'); }
        K.draw(bsvB, seg(t, 15.5, 2)); K.op(l3, seg(t, 17, 0.5));
        if (t > 17 && !this._c) { this._c = 1; api.sfx('chime'); }
      };
    },
    details: `
      <p>In 2018 Bitcoin Cash developers disagreed about its next upgrade. <b>Bitcoin ABC</b> (led by Amaury Séchet, backed by Bitmain and Roger Ver) wanted new features such as canonical transaction ordering. <b>nChain</b>’s Craig Wright and the entrepreneur <b>Calvin Ayre</b> (CoinGeek) wanted to “restore the original protocol” and raise the block limit to 128 MB, under the name <b>Bitcoin SV</b>, for “Satoshi Vision”.</p>
      <p>At the scheduled upgrade on <b>15 November 2018</b> both sides threatened a <b>hash war</b>: using mining power to reorganise or attack the rival chain until only one survived. Miners rented extra hash power and the networks became expensive to run, but no decisive attack happened. The two chains separated; exchanges listed BSV as a new coin, and most of the ecosystem stayed with BCH (ABC). In 2020 Bitcoin Cash split once more, the ABC side continuing as <b>eCash</b>.</p>
      <p>Craig Wright had claimed since 2016 to be Satoshi Nakamoto. In March 2024 the UK High Court ruled, in a case brought by the Crypto Open Patent Alliance, that he is <b>not</b> Satoshi and did not write the Bitcoin whitepaper, and found that he had forged documents to support his claim.</p>
      <div class="why"><b>Why it matters:</b> Each fork took a smaller share of users, developers and value with it. The hash war showed that in a minority chain, whoever controls the most mining power could rewrite history, which is exactly why size of the network matters for security.</div>`,
    links: [['Bitcoin SV (Wikipedia)', 'https://en.wikipedia.org/wiki/Bitcoin_SV'], ['Bitcoin Magazine: how the hash war came and went', 'https://bitcoinmagazine.com/technical/week-2-how-bitcoin-cash-hash-war-came-and-went-and-not-much-happened'], ['Craig Wright (Wikipedia)', 'https://en.wikipedia.org/wiki/Craig_Steven_Wright']],
  });
})();
