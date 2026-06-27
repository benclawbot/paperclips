<p align="center">
  <img src="docs/assets/banner.png" alt="Paperclip Factory — AI Managed" width="100%">
</p>

<h1 align="center">Universal Paperclips</h1>

<p align="center">
  <em>A game by Frank Lantz and Bennett Foddy</em><br>
  <strong>Visual redesign v2</strong> — stage-driven theme, real type system, new title screen
</p>

<p align="center">
  <a href="docs/title-v2.html"><img alt="Play" src="https://img.shields.io/badge/Play-Open%20Title%20Screen-1A1814?style=for-the-badge"></a>
  <a href="DESIGN.md"><img alt="Design" src="https://img.shields.io/badge/Read-Design%20Proposal-C2410C?style=for-the-badge"></a>
  <a href="https://github.com/jgmize/paperclips/pull/8"><img alt="PR" src="https://img.shields.io/badge/Upstream-PR%20%238-6BC5D8?style=for-the-badge"></a>
</p>

---

## The redesign

This fork is a **visual-layer-only re-skin** of [jgmize/paperclips](https://github.com/jgmize/paperclips). Every JS file (`main.js`, `projects.js`, `combat.js`, `globals.js`) is byte-identical to upstream. The chrome gets a full make-over; the game doesn't change.

### The arc

The chrome *darkens* as the game gets darker. Five stages, driven by existing game globals:

| Stage | Trigger | Look |
|---|---|---|
| **I. Workshop** | Default | Warm off-white desk, copper accent, serif headline |
| **II. Industrial** | First factory / 1k clips | Cooler grey, tighter grid |
| **III. Computational** | Q-compute online | Cyan accent, console turns cyan-on-black |
| **IV. Spacefaring** | First probe | Deep navy, sci-fi feel |
| **V. Cosmic** | Late game | Pure black, stars drift, the clip counter is the only light |

### Title screen

The original is a centered 2007 PNG. This is the redesign:

<p align="center">
  <img src="docs/assets/screenshot-title.png" alt="New title screen" width="720">
</p>

### In-game layout

The 2017 three-column float becomes a CSS Grid. The console becomes a sticky full-width dock. One accent color (paperclip copper `#C2410C`) — everything else is neutral. Real type: Fraunces (display), Inter (UI), JetBrains Mono (console).

<p align="center">
  <img src="docs/assets/screenshot-game.png" alt="In-game layout" width="900">
</p>

### The design system at a glance

| | Original (v1) | Redesign (v2) |
|---|---|---|
| Layout | 3 × `float: left`, fixed widths | CSS Grid, fluid center |
| Type | 11px Helvetica everywhere | Fraunces / Inter / JetBrains Mono |
| Buttons | Skeuomorphic white→grey gradient | Hairline, 1px translate on hover |
| Tooltips | 3 separate `.toolTip[N]` systems | One tooltip pattern, all hover-driven |
| Color | Browser defaults, no discipline | One accent: paperclip copper `#C2410C` |
| Motion | Pulsate cursor | Counter tween + 800ms stage crossfade |
| CSS size | 789 lines | 600 lines |

---

## What's in the box

```
paperclips/
├── docs/
│   ├── index2.html              # game (unchanged from upstream)
│   ├── main.js                  # game logic (unchanged)
│   ├── projects.js              # game logic (unchanged)
│   ├── combat.js                # game logic (unchanged)
│   ├── globals.js               # game logic (unchanged)
│   ├── interface.css            # ORIGINAL stylesheet (preserved, 789 lines)
│   ├── interface-v2.css         # NEW stylesheet (600 lines, all the changes)
│   ├── title.png                # ORIGINAL title graphic
│   ├── title-v2.html            # NEW editorial title screen
│   ├── title-v2.css             # NEW title screen styles
│   ├── stage.js                 # NEW: 40 lines, drives body[data-stage]
│   ├── preview-v2.html          # NEW: offline preview of the in-game layout
│   └── assets/
│       ├── banner.png           # README banner (1916×821)
│       ├── screenshot-title.png # title screen capture
│       ├── screenshot-game.png  # in-game layout capture
│       └── screenshot-hero.png  # wide hero shot
├── DESIGN.md                    # full design proposal
├── README.md                    # you are here
└── README-v2.md                 # change log
```

---

## Try it locally

1. **Title screen**: open `docs/title-v2.html` directly in a browser, OR
2. **In-game**: open `docs/index2.html` and swap this one line in `<head>`:

   ```html
   <link rel="stylesheet" type="text/css" href="interface.css" />
   ```

   to:

   ```html
   <link rel="stylesheet" type="text/css" href="interface-v2.css" />
   ```

   then add before `</body>`:

   ```html
   <script src="stage.js"></script>
   ```

The original `interface.css` is untouched. v2 is purely additive.

---

## Try it without installing

A static preview is built into the `docs/` folder, so any static host (GitHub Pages, Netlify, a `python3 -m http.server`) will serve it. If this PR merges and the maintainer enables GitHub Pages from `docs/`, you'll be able to play at `jgmize.github.io/paperclips/title-v2.html`.

---

## Design rationale (1-paragraph version)

Universal Paperclips is played in long idle sessions where the *only* feedback the player gets is visual. A 5x improvement in legibility (real type, real hierarchy, real counter motion) is a 5x improvement in moment-to-moment experience, with zero risk to the math. The stage system turns the long arc into something the player can *feel* as it happens, not just read about in the console. The full proposal is in [`DESIGN.md`](./DESIGN.md).

---

## Credit & provenance

- Game design and code: **Frank Lantz** and **Bennett Foddy** — [original](http://www.decisionproblem.com/paperclips/)
- This repo (the [jgmize/paperclips](https://github.com/jgmize/paperclips) mirror) and the [GA removal](https://github.com/jgmize/paperclips/commit/2d3b2a2aaab01e9ee9f75e4975f803664b991c81) / [cheats uncommented](https://github.com/jgmize/paperclips/commit/c3d578606b749bbf08ae4902a2e34a70fe370071) / [docs folder move](https://github.com/jgmize/paperclips/commit/4cacf17a4269ad680fb1569cf8e3355650bfc738): [jgmize](https://github.com/jgmize)
- v2 visual redesign: [benclawbot](https://github.com/benclawbot) — [PR #8](https://github.com/jgmize/paperclips/pull/8), fork at [github.com/benclawbot/paperclips](https://github.com/benclawbot/paperclips)
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) (OFL), [Inter](https://rsms.me/inter/) (OFL), [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (OFL)
- Banner artwork: prompt-engineered editorial illustration of the paperclip factory motif
