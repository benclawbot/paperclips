# Universal Paperclips — Sleek Visual Redesign

A visual + interaction design proposal for a modern re-skin of [jgmize/paperclips](https://github.com/jgmize/paperclips) (the Frank Lantz / Bennett Foddy classic).

The fork lives at **github.com/benclawbot/paperclips** on branch `feature/sleek-redesign`.

---

## 1. Why redesign

The current build is faithful to the 2017 original: three floated columns, browser-default `<button>` skeuomorphism (white→grey gradient, inset shadow, 11px Helvetica), inline `style="margin: 5;"` everywhere, 6 near-identical `.engineTextN` classes, fixed widths, no motion, no real visual hierarchy. It is legible, but visually inert. The game's narrative arc — a tiny office paperclip business quietly devouring the universe — is *huge* emotionally, and the chrome is doing none of the work.

The redesign keeps the game's content, mechanics, and JS untouched. It replaces the visual layer only.

---

## 2. Concept: "Quiet Office → Cosmic Engine"

The game has a built-in dramatic arc the visuals should mirror. I propose a **stage-driven visual system** that escalates with the player:

| Stage | Trigger | Visual mode |
|---|---|---|
| I. Workshop | Clips 0–1k | Warm off-white desk surface, monospace console in muted green, single-column "tablet" centered on screen |
| II. Industrial | First factory | Cooler grey, tighter grid, density increases, columns unlock |
| III. Computational | Q-compute online | Slight cyan tint on highlights, the "Quantum" tab glows |
| IV. Spacefaring | First probe | Background fades to deep navy, monospace console turns cyan-on-black |
| V. Cosmic | Late game | Pure black background, paperclip counter is the only light source, subtle star field |

The user sees the *world end* as the chrome around it darkens. The clip counter is the same element the whole game — but its visual weight grows.

---

## 3. Design system

### 3.1 Tokens (CSS custom properties on `:root`)

```
--bg              # FAF7F2 (workshop) → #0A0E14 (cosmic)
--bg-elev         one step up from --bg
--ink             near-black (workshop) → near-white (cosmic)
--ink-soft        60% alpha
--accent          # C2410C  (paperclip copper, the only saturated color in the whole UI)
--accent-glow     rgba(194, 65, 12, 0.18)
--line            hairline 1px in --ink at 8% alpha
--line-strong     1px in --ink at 16% alpha
--radius          6px (cards), 4px (buttons), 2px (chips)
--space-1..8      4 / 8 / 12 / 16 / 24 / 32 / 48 / 72 px
--font-display    "Fraunces" (serif, headings) — variable, optical-size
--font-ui         "Inter" (body, numbers)
--font-mono       "JetBrains Mono" (console, counters)
```

All five stages are realized as **one CSS file that swaps variables** when `body[data-stage="…"]` changes. No JS logic changes required — a tiny `setStage()` reads existing game state and toggles the attribute.

### 3.2 Typography

The original uses 11px Helvetica for *everything*. The redesign uses a real type system:

- **Display (serif)**: section titles, the giant paperclip count. Fraunces variable — the "office" / "letterhead" voice.
- **UI (sans)**: labels, buttons, tooltips. Inter.
- **Mono**: console readouts, debug numbers, prestige counters. JetBrains Mono.

The paperclip counter is the *hero element* — set in Fraunces, tabular-nums, with a `font-variation-settings` weight that pulses subtly as clips accrue.

### 3.3 Layout

Replace the three floated `<div>` columns with **CSS Grid**:

```
+---------------------------------------------------+
|  top bar: clip count | rate | prestige            |
+---------------------------------------------------+
|  left 275   |  center (fluid)   |  right 320      |
|             |                   |                 |
|  Business   |  Quantum chips    |  Probe design   |
|  Wire       |  Projects         |  Combat         |
|  Factory    |  Console (mono)   |  Power          |
+---------------------------------------------------+
|  console dock (mono, full width, sticky bottom)   |
+---------------------------------------------------+
```

The dock is the same console as before, but sticky to the viewport bottom and full width — it becomes a *ticker* feel. Cards in each column scroll independently.

### 3.4 Components

Replacing the skeuomorphic `button2` and the 10 `.engineText*` classes with:

- **`<Card>`** — 1px hairline, 6px radius, 16px padding, subtle `box-shadow: 0 1px 0 var(--line)` for depth. Header is a 12px tracked uppercase label in `--ink-soft`.
- **`<Metric>`** — label (11px mono uppercase) over value (Fraunces 20px). Used for the dozens of "Cost: 1,000" lines.
- **`<Button>`** — three variants: `primary` (copper, used for the central "Make Paperclip" action), `ghost` (transparent, hairline, used for tooltips/secondary), `buy` (the +1/+10/+100 stacks).
- **`<Tooltip>`** — replaced the gross `visibility: hidden` blocks with a single `<details>`-based system or a 12-line `data-tip` attribute + CSS pseudo-element. No more `.toolTip`, `.toolTip2`, `.toolTip3`.
- **`<Chip>`** — the q-chip indicator: a 22×22 rounded square that fills with `--accent` as a chip is allocated.
- **`<ConsoleLine>`** — a single-line mono entry with a 1-line `>` prefix and 200ms typewriter entry for the latest readout. Older lines fade to `--ink-soft` and slide one line up.

### 3.5 Motion

Three small rules:

1. **Counter tween** — when `clips` updates, the number eases over 250ms (cubic-bezier(.2,.7,.2,1)). It feels like the count is *settling*, not snapping.
2. **Card hover** — `transform: translateY(-1px)` + accent border in 120ms. No shadow gymnastics.
3. **Stage transition** — when a new stage unlocks, `--bg` and `--ink` cross-fade over 800ms. A single line of console output: `[SYSTEM] Stage II reached.`

No confetti, no particles, no idle animations on the chrome itself.

### 3.6 Color discipline

The **only saturated color in the whole UI is paperclip copper** (`#C2410C`). Everything else is neutral. This means the few places that *do* use it — the Make Paperclip button, the active q-chip, the latest console line, the prestige marker — pop hard. The rest of the UI is a *frame* for the numbers, which is the point of an incremental.

---

## 4. File plan

The redesign ships as additive files only. Original is intact and selectable.

- `docs/interface-v2.css` — the new stylesheet, ~600 lines (down from 789)
- `docs/stage.js` — ~40 lines that reads existing globals (`prestige`, `probeCount`, etc.) and sets `body[data-stage]`
- `docs/index2.html` — gets a one-line `<link>` toggle commented in/out, plus the `data-tip` attribute migration
- `docs/title-v2.html` + `docs/title-v2.css` — new title screen (the current one is a `2007` jpeg centered with `margin: auto`)

No game-logic file (`main.js`, `projects.js`, `combat.js`, `globals.js`) is modified.

---

## 5. What is intentionally NOT changing

- The game's *content* — every project, every number, every tier of the strategic model.
- The game's *pacing* — the redesign is visually more *legible*, not more *efficient*.
- The original's commitment to plain text and a single canvas. There is no real graphics engine here, and we are not adding one. The combat canvas stays a 310×150 grey rectangle (we just give it a real border and integrate it into the card grid).
- The "you are a machine" feeling. We are not gamifying the chrome or adding avatars. The frame stays austere.

---

## 6. Why this lands

Universal Paperclips is played in long idle sessions where the *only* feedback the player gets is visual. A 5x improvement in legibility (real type, real hierarchy, real counter motion) is a 5x improvement in the moment-to-moment experience, with zero risk to the game's math. The stage system turns the long arc into something the player can *feel* as it happens, not just read about in the console.

The fork is the proposal. The CSS file is the proof.
