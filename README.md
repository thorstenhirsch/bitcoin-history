# The Road to Genesis · Forks & the World Computer

A cinematic history of crypto in the browser, in two episodes so far.

* **Episode 1: The Road to Genesis** (`index.html`, 1976 → 2009)
* **Episode 2: Forks & the World Computer** (`forks/index.html`, 2010 → 2022)

Each episode ends with a "next / previous chapter" card that links to the other one, and the
title screens link to each other too.

## Episode 1: The Road to Genesis

A cinematic journey through time, in the browser: the milestones of cryptography,
the cypherpunk movement and digital cash that led to Bitcoin's whitepaper (31 October 2008)
and genesis block (3 January 2009). The film ends with an endless chain: a new
block is mined live in your browser about every ten seconds, and the block height keeps
counting up forever.

## Watch it

Open `index.html` (episode 1) or `forks/index.html` (episode 2) in any modern browser (Chrome, Edge, Firefox, Safari, desktop or mobile).
There is no build step and there are no dependencies, so it also works straight from the file
system. To serve it locally:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. It also works as-is on GitHub Pages or any static host.

## Controls

| Action | Keyboard | Mouse / touch |
| --- | --- | --- |
| Pause and open the "read more" notes / resume | <kbd>Space</kbd> or <kbd>K</kbd> | click the picture, ⏯ button |
| Previous / next chapter | <kbd>←</kbd> / <kbd>→</kbd> | ⏮ ⏭ buttons, swipe, timeline |
| Read more | <kbd>I</kbd> | "Read more" |
| Sound on / off | <kbd>M</kbd> | 🔊 |
| Fullscreen | <kbd>F</kbd> | ⛶ |
| First / last chapter | <kbd>Home</kbd> / <kbd>End</kbd> | |

Chapters can be linked directly, for example `index.html#hashcash` or `forks/index.html#dao`.

## The chapters

| Year | Chapter |
| --- | --- |
| antiquity–1975 | The key distribution problem (Caesar, Enigma) |
| 1976 | Diffie & Hellman, *New Directions in Cryptography* |
| 1977 | RSA |
| 1979 | Merkle trees |
| 1982 | David Chaum's blind signatures |
| 1985 | Elliptic-curve cryptography (Koblitz, Miller) |
| 1988 | Tim May, *The Crypto Anarchist Manifesto* |
| 1989 | DigiCash and eCash |
| 1991 | Haber & Stornetta, linked time-stamping (the first blockchain) |
| 1991 | Phil Zimmermann's PGP and the crypto wars |
| 1992 | Dwork & Naor, *Pricing via Processing* (proof-of-work against spam) |
| 1992 | The cypherpunks mailing list |
| 1993 | Eric Hughes, *A Cypherpunk's Manifesto* |
| 1994 | Nick Szabo's smart contracts |
| 1997 | Adam Back's Hashcash |
| 1998 | Wei Dai's b-money and Nick Szabo's bit gold |
| 1999–2002 | Peer-to-peer networks (Napster, Gnutella, BitTorrent, Tor) |
| 2001 | SHA-256 |
| 2004 | Hal Finney's Reusable Proofs of Work |
| 2008 | The global financial crisis |
| 2008 | The Bitcoin whitepaper |
| 2009 | The genesis block |
| 2009 | "Running bitcoin": v0.1 and the first transaction |
| ∞ | The chain grows: live mining, forever |

## Episode 2: Forks & the World Computer

| Year | Chapter |
| --- | --- |
| 2010 | Bitcoin Pizza Day |
| 2010 | The value overflow bug and the first emergency fork |
| 2010–2011 | Satoshi steps away |
| 2011–2012 | The first altcoins (Namecoin, Litecoin, Peercoin) |
| 2013 | Vitalik Buterin and the idea of a world computer |
| 2013 | Dogecoin, the first memecoin |
| 2014 | The fall of Mt. Gox |
| 2014 | Privacy coins: Monero (and Zcash) |
| 2015 | Ethereum goes live |
| 2015–2017 | The block size war and SegWit |
| 2016 | The DAO and Ethereum Classic |
| 2017 | The great fork: Bitcoin Cash |
| 2017–2018 | ICO mania and crypto winter |
| 2018 | The Lightning Network |
| 2018 | Hash war: Bitcoin SV |
| 2020 | DeFi summer |
| 2020 | The Beacon Chain |
| 2021 | The NFT boom |
| 2021 | Memecoin mania |
| 2021 | Bitcoin meets the state (El Salvador, China's mining ban) |
| 2021 | Scaling: rollups and fast chains (Arbitrum, Optimism, Solana) |
| 2022 | The collapse of Terra |
| 2022 | The Merge |
| 2022 | The fall of FTX |
| now | Still running: Ethereum's beacon chain, live |

The episode deliberately stops at the end of 2022. The finale shows the real, current beacon
chain slot (computed from the chain's genesis time and 12-second slot clock); proposers and
block contents there are simulated, as the page makes no network requests.

Every chapter has a narrated caption track and long-form notes with quotes, the connection
to Bitcoin and links to the original papers.

## How it's made

* **Plain HTML, CSS and JavaScript** with no framework, no build and no external requests.
* **Illustrations** are flat vector SVG, animated as pure functions of time (`js/scenes-*.js`,
  props in `js/kit.js`).
* **Real cryptography on screen**: SHA-256, double SHA-256 and SHA-1 are implemented in
  `js/util.js`. The Hashcash stamp is a real 20-bit stamp, the SHA-256 avalanche demo hashes
  live, the elliptic-curve chapter computes points on `y² = x³ + 7` over a small prime field,
  and the finale mines every block for real at a toy difficulty of 16 zero bits.
* **Music and sound** are generated with the Web Audio API (`js/audio.js`): pads, sub bass,
  plucks through a delay and a synthetic reverb, plus whooshes and chimes. No audio files.
* **Backdrop**: a canvas field of drifting hex glyphs that warps between chapters
  (`js/background.js`), with film grain and vignette in CSS.

```
index.html        page skeleton, controls, reading drawer
css/style.css     visual style, transitions, layouts (landscape and portrait)
js/util.js        SVG helpers, easing, SHA-256 / SHA-1
js/kit.js         illustration props (people, padlocks, coins, blocks…)
js/audio.js       generative score and sound effects
js/background.js  glyph field and time-warp effect
js/scenes-*.js    the chapters: captions, artwork, notes
js/finale.js      the endless chain
js/player.js      playback, transitions, timeline, input (shared by both episodes)
forks/            episode 2: index.html, css/ep2.css, js/scenes-*.js, js/finale.js
fonts/            Space Grotesk, JetBrains Mono, Fraunces (SIL OFL 1.1)
```

## Credits

Fonts are bundled from [Fontsource](https://fontsource.org) under the SIL Open Font
License (see `fonts/OFL.txt`). Quotes are from the original publications and posts referenced
in each chapter's notes.
