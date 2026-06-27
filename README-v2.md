# Universal Paperclips — Visual Redesign (v2)

A sleek re-skin of [jgmize/paperclips](https://github.com/jgmize/paperclips) (the Frank Lantz / Bennett Foddy incremental).

> **Full design rationale**: see [DESIGN.md](./DESIGN.md) at the repo root.

## What's new in v2

- **Stage-driven visual system** — the chrome darkens and shifts as you progress (Workshop → Industrial → Computational → Spacefaring → Cosmic).
- **Real type system** — Fraunces (display serif), Inter (UI), JetBrains Mono (console). Tabular numerals on every counter.
- **CSS Grid layout** — replaces the 2017-era three-column float.
- **One accent color** — paperclip copper `#C2410C` is the only saturated color in the whole UI.
- **New title screen** — `docs/title-v2.html` + `docs/title-v2.css`. Replaces the centered 2007 PNG.
- **Counter motion** — the paperclip number eases on update instead of snapping.
- **No game logic changed** — every JS file (`main.js`, `projects.js`, `combat.js`, `globals.js`) is byte-identical to upstream.

## Files

| File | Purpose |
|---|---|
| `docs/interface-v2.css` | New main stylesheet (replaces `docs/interface.css`) |
| `docs/stage.js` | Sets `body[data-stage]` based on existing game globals |
| `docs/title-v2.html` | New title screen |
| `docs/title-v2.css` | New title screen styles |
| `DESIGN.md` | Full design proposal |

## Trying it

1. Open `docs/index2.html` and swap the `<link rel="stylesheet" href="interface.css" />` line to `interface-v2.css`.
2. Add `<script src="stage.js"></script>` near the end of `<body>`.
3. Or just open `docs/title-v2.html` for the new title.

The original `interface.css` is preserved — v2 is purely additive.

## Fork

This is a fork of [github.com/jgmize/paperclips](https://github.com/jgmize/paperclips) by [benclawbot](https://github.com/benclawbot).
