/* =========================================================================
   forks/js/finale.js — "Still running": Ethereum's beacon chain, live.
   The slot number on screen is the real one, computed from the beacon
   chain's genesis time and the 12-second slot clock, so the rhythm here is
   exactly the rhythm of the real network right now. Proposers, attestation
   counts and block contents are simulated (no network requests are made).
   Same API as the episode 1 finale: mount, start, update, blocks, onDate.
   ========================================================================= */
(function () {
  'use strict';
  const { html } = U;
  const GENESIS = 1606824023;                       // 1 Dec 2020 12:00:23 UTC, beacon chain genesis
  const SLOT = 12, PER_EPOCH = 32;
  const MERGE = Date.UTC(2022, 8, 15, 6, 42, 42) / 1000; // The Merge, 15 Sep 2022
  const BTC_ANCHOR = { h: 840000, t: Date.UTC(2024, 3, 20, 0, 9, 27) / 1000 }; // the fourth halving
  const BTC_AVG = 590;                              // observed average block interval since then, roughly
  const STRIDE = 300;
  const QUOTES = [
    ['I’ll pay 10,000 bitcoins for a couple of pizzas.', 'Laszlo Hanyecz, 18 May 2010'],
    ['WikiLeaks has kicked the hornet’s nest, and the swarm is headed towards us.', 'Satoshi Nakamoto, December 2010'],
    ['I’ve moved on to other things. It’s in good hands with Gavin and everyone.', 'Satoshi Nakamoto, April 2011'],
    ['A blockchain with a built-in fully fledged Turing-complete programming language.', 'Ethereum whitepaper, 2013'],
    ['Code is law.', 'Lawrence Lessig, 1999 · motto of The DAO era'],
    ['Not your keys, not your coins.', 'Bitcoin proverb'],
    ['Happy merge all. This is a big moment for the Ethereum ecosystem.', 'Vitalik Buterin, 15 September 2022'],
  ];

  const now = () => Date.now() / 1000;
  const slotAt = t => Math.floor((t - GENESIS) / SLOT);
  const slotTime = s => GENESIS + s * SLOT;
  const fmt = n => n.toLocaleString('en-US');
  const hms = s => new Date(s * 1000).toISOString().slice(11, 19) + ' UTC';
  function pr(slot, k) { const r = U.rng((slot * 2654435761 + k * 97531) >>> 0); r(); r(); return r(); }
  const missed = slot => pr(slot, 1) < 0.012;       // about 1 % of slots stay empty on the real network
  const proposer = slot => Math.floor(pr(slot, 2) * 1000000);
  const ntx = slot => 60 + Math.floor(pr(slot, 3) * 260);
  const part = slot => 96 + pr(slot, 4) * 3.6;      // attestation participation, %
  const fakeHash = slot => '0x' + U.sha256('slot' + slot);
  function zeroHTML(h) { return `<b>${h.slice(0, 6)}</b>${h.slice(6)}`; }
  const short = h => h.slice(0, 12) + '…' + h.slice(-6);

  const F = {
    root: null, started: false, blocks: [], cur: -1, quoteIdx: 0, quoteT: 0, watched: 0, clockT: 0,
    onDate: null, sfx: () => {},

    mount(root) {
      this.root = root;
      let squares = ''; for (let i = 0; i < PER_EPOCH; i++) squares += '<i></i>';
      root.innerHTML = `<div class="f-inner">
        <div class="f-head">
          <div class="f-kicker">beacon chain slot · live</div>
          <div class="f-height" id="fHeight">0</div>
          <div class="f-sub" id="fSub"></div>
        </div>
        <div class="f-chain"><div class="f-track" id="fTrack"></div></div>
        <div class="f-nexts">
          <a class="f-next back" href="../index.html" title="Episode 1: The Road to Genesis">
            <span class="fn-k">previous chapter</span>
            <span class="fn-t">The Road to Genesis</span>
            <span class="fn-go">← Episode 1</span>
          </a>
          <div class="f-next soon" title="Coming when we know how it ends">
            <span class="fn-k">next chapter</span>
            <span class="fn-t">Episode 3</span>
            <span class="fn-go">still being written…</span>
          </div>
        </div>
        <div class="f-miner">
          <div class="f-col">
            <div class="f-k">proposing slot</div><div class="f-v big" id="mH"></div>
            <div class="f-k">proposer, picked at random from the stake</div><div class="f-v mono" id="mProp"></div>
            <div class="f-k">parent block</div><div class="f-v mono" id="mPrev"></div>
            <div class="f-k">slot started</div><div class="f-v mono" id="mTime"></div>
          </div>
          <div class="f-col wide">
            <div class="f-k" id="mEpochK"></div>
            <div class="f-epoch" id="mEpoch">${squares}</div>
            <div class="f-fin" id="mFin"></div>
            <div class="f-k">attestations · votes from this slot’s committee</div><div class="f-v mono" id="mAtt"></div>
            <div class="f-bar"><div id="mBar"></div></div>
          </div>
        </div>
        <div class="f-stats">
          <div><span class="f-k">since The Merge</span><span id="sMerge"></span></div>
          <div><span class="f-k">energy vs. proof-of-work</span><span>≈ −99.95 %</span></div>
          <div><span class="f-k">bitcoin block height (estimate)</span><span id="sBtc"></span></div>
          <div><span class="f-k">slots watched in your browser</span><span id="sWatched">0</span></div>
        </div>
        <div class="f-quote" id="fQuote"><q></q><cite></cite></div></div>`;
      this.$ = id => root.querySelector('#' + id);
      this.squares = [...root.querySelectorAll('.f-epoch i')];
    },

    start() {
      if (this.started) return;
      this.started = true;
      const s = slotAt(now());
      for (let k = 3; k >= 1; k--) this.addBlock(s - k, true);
      this.begin(s);
      this.showQuote();
    },

    addBlock(slot, quiet) {
      const miss = missed(slot);
      const b = { h: slot, time: slotTime(slot), miss, hash: fakeHash(slot) };
      this.blocks.push(b);
      if (this.blocks.length > 50) this.blocks.shift();
      const card = html('div', { class: 'f-block' + (miss ? ' missed' : '') });
      const ep = Math.floor(slot / PER_EPOCH), k = slot % PER_EPOCH;
      card.innerHTML = miss ? `
        <div class="fb-h">#${fmt(slot)}</div>
        <div class="fb-hash mono">no block</div>
        <div class="fb-row"><span>time</span><span class="mono">${hms(b.time)}</span></div>
        <div class="fb-row"><span>proposer</span><span class="mono">offline</span></div>
        <div class="fb-note">A missed slot: the chosen validator was offline. The chain simply waits for the next one.</div>` : `
        <div class="fb-h">#${fmt(slot)}</div>
        <div class="fb-hash mono">${zeroHTML(short(b.hash))}</div>
        <div class="fb-row"><span>time</span><span class="mono">${hms(b.time)}</span></div>
        <div class="fb-row"><span>transactions</span><span class="mono">${ntx(slot)}</span></div>
        <div class="fb-row"><span>proposer</span><span class="mono">#${fmt(proposer(slot))}</span></div>
        <div class="fb-note">epoch ${fmt(ep)} · slot ${k + 1} of ${PER_EPOCH}</div>`;
      this.n = (this.n || 0) + 1;
      card.style.left = (this.n * STRIDE) + 'px';
      const track = this.$('fTrack');
      track.appendChild(card);
      requestAnimationFrame(() => card.classList.add('in'));
      while (track.children.length > 9) track.removeChild(track.firstChild);
      track.style.transition = quiet ? 'none' : '';
      track.style.transform = `translateX(${1060 - this.n * STRIDE - STRIDE}px)`;
      if (quiet) { void track.offsetWidth; track.style.transition = ''; }
      if (!quiet) this.watched++;
    },

    /** Start following slot s (the one in progress now). */
    begin(s) {
      this.cur = s; this.shown = false;
      const ep = Math.floor(s / PER_EPOCH), k = s % PER_EPOCH;
      const hEl = this.$('fHeight');
      hEl.textContent = fmt(s);
      hEl.classList.remove('bump'); void hEl.offsetWidth; hEl.classList.add('bump');
      this.$('fSub').textContent = `epoch ${fmt(ep)} · a new slot every 12 seconds since 1 Dec 2020`;
      this.$('mH').textContent = '#' + fmt(s);
      this.$('mProp').textContent = missed(s) ? 'validator #' + fmt(proposer(s)) + ' (offline?)' : 'validator #' + fmt(proposer(s));
      const parent = [...this.blocks].reverse().find(b => !b.miss);
      this.$('mPrev').innerHTML = parent ? zeroHTML(short(parent.hash)) : '';
      this.$('mTime').textContent = hms(slotTime(s));
      this.$('mEpochK').textContent = `epoch ${fmt(ep)} · slot ${k + 1} of ${PER_EPOCH}`;
      this.squares.forEach((q, i) => {
        q.className = i < k ? (missed(ep * PER_EPOCH + i) ? 'miss' : 'done') : i === k ? 'now' : '';
      });
      this.$('mFin').innerHTML = `justified: epoch <b>${fmt(ep - 1)}</b> · finalized: epoch <b>${fmt(ep - 2)}</b> · after finality, history cannot be reverted without destroying at least a third of all stake`;
      this.root.classList.remove('found');
      if (this.onDate) this.onDate(now());
    },

    showQuote() {
      const q = QUOTES[this.quoteIdx++ % QUOTES.length], el = this.$('fQuote');
      el.classList.remove('in');
      setTimeout(() => { el.querySelector('q').textContent = q[0]; el.querySelector('cite').textContent = '— ' + q[1]; el.classList.add('in'); }, 600);
    },

    update(dt) {
      if (!this.started) return;
      const t = now(), s = slotAt(t);
      if (s !== this.cur) {
        // commit the slot that just ended (and catch up quietly after a hidden tab)
        const gap = s - this.cur;
        if (gap > 4) { for (let k = 3; k >= 1; k--) this.addBlock(s - k, true); }
        else for (let x = this.cur; x < s; x++) this.addBlock(x, x < s - 1);
        if (gap <= 4) this.sfx(missed(s - 1) ? 'blip' : 'thump');
        this.begin(s);
      }
      const into = t - slotTime(s), p = Math.min(1, into / SLOT);
      // a block is proposed at the start of the slot; the committee votes on it by second 4
      const att = missed(s) ? 0 : Math.min(1, Math.max(0, (into - 1) / 3));
      this.$('mAtt').textContent = missed(s) ? 'no block to vote on' : (att * part(s)).toFixed(1) + ' % of committee';
      this.$('mBar').style.width = (p * 100).toFixed(1) + '%';
      if (!this.shown && into >= 4 && !missed(s)) {
        this.shown = true;
        this.root.classList.add('found');
        this.sfx('chime');
      }
      const days = Math.floor((t - MERGE) / 86400);
      this.$('sMerge').textContent = fmt(days) + ' days';
      this.$('sBtc').textContent = '≈ ' + fmt(BTC_ANCHOR.h + Math.floor((t - BTC_ANCHOR.t) / BTC_AVG));
      this.$('sWatched').textContent = fmt(this.watched);
      this.clockT += dt;
      if (this.clockT > 1) { this.clockT = 0; if (this.onDate) this.onDate(t); }
      this.quoteT += dt;
      if (this.quoteT > 16) { this.quoteT = 0; this.showQuote(); }
    },
  };
  window.Finale = F;
})();
