/* =========================================================================
   finale.js — the endless chain. Starting from the real genesis block, a
   new block is mined (for real: double-SHA-256, toy difficulty of 16 zero
   bits) and appended about every ten seconds, for as long as the page is
   open. The block height keeps counting up forever.
   ========================================================================= */
(function () {
  'use strict';
  const { html } = U;
  const BLOCK_SECONDS = 10;          // wall-clock time per block
  const CHAIN_SECONDS = 600;         // simulated chain time per block
  const GENESIS_TIME = 1231006505;   // 2009-01-03 18:15:05 UTC
  const ZERO_BITS = 16;
  const STRIDE = 300;                // px between cards in the chain row
  const QUOTES = [
    ['The root problem with conventional currency is all the trust that’s required to make it work.', 'Satoshi Nakamoto, 2009'],
    ['Running bitcoin', 'Hal Finney, 10 January 2009'],
    ['Cypherpunks write code.', 'Eric Hughes, 1993'],
    ['We stand today on the brink of a revolution in cryptography.', 'Diffie & Hellman, 1976'],
    ['It might make sense just to get some in case it catches on.', 'Satoshi Nakamoto, 2009'],
    ['A purely peer-to-peer version of electronic cash would allow online payments to be sent directly from one party to another without going through a financial institution.', 'Bitcoin whitepaper, 2008'],
    ['Privacy is necessary for an open society in the electronic age.', 'Eric Hughes, 1993'],
  ];

  const reward = h => 50 / Math.pow(2, Math.floor(h / 210000));
  function supply(h) { // total created in blocks 0..h
    let s = 0, era = 0, left = h + 1;
    while (left > 0 && era < 64) { const n = Math.min(left, 210000); s += n * 50 / Math.pow(2, era); left -= n; era++; }
    return s;
  }
  const fmtBTC = v => (Math.round(v * 1e8) / 1e8).toLocaleString('en-US', { maximumFractionDigits: 8 });
  const fmtTime = s => new Date(s * 1000).toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
  const short = h => h.slice(0, 12) + '…' + h.slice(-6);
  function zeroHTML(h) {
    let i = 0; while (i < h.length && h[i] === '0') i++;
    return `<b>${h.slice(0, i)}</b>${h.slice(i)}`;
  }

  const F = {
    root: null, started: false, blocks: [], cand: null, hashes: 0, quoteIdx: 0, quoteT: 0,
    onDate: null, sfx: () => {},

    mount(root) {
      this.root = root;
      root.innerHTML = `<div class="f-inner">
        <div class="f-head">
          <div class="f-kicker">block height</div>
          <div class="f-height" id="fHeight">0</div>
          <div class="f-sub" id="fSub">genesis</div>
        </div>
        <div class="f-chain"><div class="f-track" id="fTrack"></div></div>
        <a class="f-next" href="forks/index.html" title="Episode 2: Forks &amp; the World Computer">
          <span class="fn-k">next chapter</span>
          <span class="fn-t">Forks &amp; the World Computer</span>
          <span class="fn-y">2010 → 2022</span>
          <span class="fn-go">Episode 2 →</span>
        </a>
        <div class="f-miner">
          <div class="f-col">
            <div class="f-k">mining block</div><div class="f-v big" id="mH">#1</div>
            <div class="f-k">previous block</div><div class="f-v mono" id="mPrev"></div>
            <div class="f-k">merkle root · <span id="mTx"></span></div><div class="f-v mono" id="mMerkle"></div>
            <div class="f-k">timestamp</div><div class="f-v mono" id="mTime"></div>
          </div>
          <div class="f-col wide">
            <div class="f-k">nonce</div><div class="f-v nonce mono" id="mNonce">0</div>
            <div class="f-k">sha256d(header)</div><div class="f-v hash mono" id="mHash"></div>
            <div class="f-k">target: hash must start with ${ZERO_BITS} zero bits (0000…)</div>
            <div class="f-bar"><div id="mBar"></div></div>
          </div>
        </div>
        <div class="f-stats">
          <div><span class="f-k">block reward</span><span id="sReward"></span></div>
          <div><span class="f-k">bitcoins issued</span><span id="sSupply"></span></div>
          <div><span class="f-k">next halving in</span><span id="sHalving"></span></div>
          <div><span class="f-k">hashes computed by your browser</span><span id="sHashes"></span></div>
        </div>
        <div class="f-quote" id="fQuote"><q></q><cite></cite></div></div>`;
      this.$ = id => root.querySelector('#' + id);
    },

    start() {
      if (this.started) return;
      this.started = true;
      this.addBlock({
        h: 0, hash: '000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f',
        time: GENESIS_TIME, tx: 1, nonce: 2083236893, genesis: true,
      });
      this.newCandidate();
      this.showQuote();
    },

    addBlock(b) {
      this.blocks.push(b);
      const card = html('div', { class: 'f-block' + (b.genesis ? ' genesis' : '') });
      card.innerHTML = `
        <div class="fb-h">#${b.h.toLocaleString('en-US')}</div>
        <div class="fb-hash mono">${zeroHTML(short(b.hash))}</div>
        <div class="fb-row"><span>time</span><span class="mono">${fmtTime(b.time).slice(0, 16)}</span></div>
        <div class="fb-row"><span>transactions</span><span class="mono">${b.tx.toLocaleString('en-US')}</span></div>
        <div class="fb-row"><span>reward</span><span class="mono">${fmtBTC(reward(b.h))} BTC</span></div>
        ${b.genesis ? '<div class="fb-note">The Times 03/Jan/2009 Chancellor on brink of second bailout for banks</div>' : '<div class="fb-note">nonce ' + b.nonce.toLocaleString('en-US') + '</div>'}`;
      card.style.left = (b.h * STRIDE) + 'px';
      const track = this.$('fTrack');
      track.appendChild(card);
      requestAnimationFrame(() => card.classList.add('in'));
      // keep the DOM small: only the most recent cards stay
      while (track.children.length > 9) track.removeChild(track.firstChild);
      // newest mined block sits just left of the candidate slot
      track.style.transform = `translateX(${1060 - b.h * STRIDE - STRIDE}px)`;
      const hEl = this.$('fHeight');
      hEl.textContent = b.h.toLocaleString('en-US');
      hEl.classList.remove('bump'); void hEl.offsetWidth; hEl.classList.add('bump');
      this.$('fSub').textContent = b.genesis ? 'genesis · 3 January 2009' : 'blocks on top of genesis';
      this.$('sReward').textContent = fmtBTC(reward(b.h + 1)) + ' BTC';
      this.$('sSupply').textContent = fmtBTC(supply(b.h)) + ' BTC';
      this.$('sHalving').textContent = (210000 - ((b.h + 1) % 210000)).toLocaleString('en-US') + ' blocks';
      if (this.onDate) this.onDate(b.time);
    },

    newCandidate() {
      const prev = this.blocks[this.blocks.length - 1], h = prev.h + 1;
      // early blocks were nearly empty; let activity grow slowly over time
      const ntx = 1 + Math.floor(Math.random() * Math.min(12, 1 + h / 3));
      let ids = []; for (let i = 0; i < ntx; i++) ids.push(U.sha256d((i ? 'tx' : 'coinbase') + h + ':' + i + ':' + Math.random()));
      while (ids.length > 1) { const nx = []; for (let i = 0; i < ids.length; i += 2) nx.push(U.sha256d(ids[i] + (ids[i + 1] || ids[i]))); ids = nx; }
      const time = GENESIS_TIME + 6 * 86400 + h * CHAIN_SECONDS + Math.floor((Math.random() - 0.5) * 300);
      const head = `01000000|${prev.hash}|${ids[0]}|${time}|1f00ffff|`;
      this.cand = { h, prev: prev.hash, merkle: ids[0], time, ntx, head, nonce: 0, sol: null, t: 0, shown: false, committed: false };
      this.$('mH').textContent = '#' + h.toLocaleString('en-US');
      this.$('mPrev').innerHTML = zeroHTML(short(prev.hash));
      this.$('mMerkle').textContent = short(ids[0]);
      this.$('mTx').textContent = ntx + (ntx === 1 ? ' transaction' : ' transactions');
      this.$('mTime').textContent = fmtTime(time);
      this.root.classList.remove('found');
    },

    showQuote() {
      const q = QUOTES[this.quoteIdx++ % QUOTES.length], el = this.$('fQuote');
      el.classList.remove('in');
      setTimeout(() => { el.querySelector('q').textContent = q[0]; el.querySelector('cite').textContent = '— ' + q[1]; el.classList.add('in'); }, 600);
    },

    update(dt) {
      if (!this.started) return;
      const c = this.cand;
      c.t += dt;
      // real proof-of-work search, a few milliseconds per frame
      if (!c.sol) {
        const t0 = performance.now();
        while (performance.now() - t0 < 5) {
          for (let k = 0; k < 200; k++) {
            const h = U.sha256d(c.head + c.nonce);
            this.hashes++;
            if (h.charCodeAt(0) === 48 && h.charCodeAt(1) === 48 && h.charCodeAt(2) === 48 && h.charCodeAt(3) === 48) { c.sol = { nonce: c.nonce, hash: h }; break; }
            c.nonce++;
          }
          if (c.sol) break;
        }
      }
      const reveal = BLOCK_SECONDS - 1;
      const p = Math.min(1, c.t / reveal);
      let shownNonce = c.sol ? Math.floor(c.sol.nonce * (p < 1 ? Math.pow(p, 1.4) : 1)) : c.nonce;
      if (!c.sol || p < 1) {
        const hh = U.sha256d(c.head + shownNonce);
        this.$('mNonce').textContent = shownNonce.toLocaleString('en-US');
        this.$('mHash').innerHTML = zeroHTML(hh);
      } else if (!c.shown) {
        c.shown = true;
        this.$('mNonce').textContent = c.sol.nonce.toLocaleString('en-US');
        this.$('mHash').innerHTML = zeroHTML(c.sol.hash);
        this.root.classList.add('found');
        this.sfx('chime');
      }
      this.$('mBar').style.width = (p * 100).toFixed(1) + '%';
      this.$('sHashes').textContent = this.hashes.toLocaleString('en-US');
      if (c.shown && c.t >= BLOCK_SECONDS && !c.committed) {
        c.committed = true;
        this.addBlock({ h: c.h, hash: c.sol.hash, time: c.time, tx: c.ntx, nonce: c.sol.nonce });
        this.sfx('thump');
        this.newCandidate();
      }
      this.quoteT += dt;
      if (this.quoteT > 16) { this.quoteT = 0; this.showQuote(); }
    },
  };
  window.Finale = F;
})();
