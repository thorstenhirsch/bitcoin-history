# The Road to Genesis

A cinematic journey through time, in the browser: the milestones of cryptography,
the cypherpunk movement and digital cash that led to Bitcoin's whitepaper (31 October 2008)
and genesis block (3 January 2009). The film ends with an endless chain: a new
block is mined live in your browser about every ten seconds, and the block height keeps
counting up forever.

## Watch it

Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari, desktop or mobile).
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

Chapters can be linked directly, for example `index.html#hashcash`.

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
js/player.js      playback, transitions, timeline, input
fonts/            Space Grotesk, JetBrains Mono, Fraunces (SIL OFL 1.1)
```

## Credits

Fonts are bundled from [Fontsource](https://fontsource.org) under the SIL Open Font
License (see `fonts/OFL.txt`). Quotes are from the original publications and posts referenced
in each chapter's notes.
