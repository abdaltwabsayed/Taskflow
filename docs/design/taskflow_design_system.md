---
name: "Taskflow — Electric Botanical"
description: "A bold, dark, architectural design system pairing deep obsidian-charcoal surfaces with electric lime and warm gold accents for high-precision task management."
---

## Overview

Taskflow is a high-craft productivity workspace built for builders, designers, and focused teams who want clarity without visual noise. Its visual identity—**Electric Botanical**—combines the quiet authority of deep obsidian charcoal with the vitality of electric lime and burnished warm gold. The aesthetic pairs **Architectural Precision** (crisp 1px hairline borders, tonal surface stepping, and tabular alignment) with subtle organic growth motifs—most notably the **Sprouting Checkmark** brand mark, where a growing branch sweeps cleanly into a decisive checkmark.

## Colors

The palette is dark-first and high-contrast, avoiding pure `#000000` to prevent text halation while maintaining deep midnight-charcoal depth.

- **Primary (Electric Lime):** Signals active focus, primary actions, completion states, and growth momentum.
- **Secondary (Warm Gold):** Highlights priority milestones, streaks, and high-urgency attention without alarmist clutter.
- **Tertiary (Crisp Mint):** Supports secondary progress indicators and healthy project states.
- **Surfaces:** Tonal stepping from recessed obsidian (`surface-container-lowest`) for the navigation rail to elevated charcoal (`surface-container` and `surface-container-high`) for interactive cards and modals.

```yaml
colors:
  primary: "#CCFF80"
  on-primary: "#213600"
  primary-container: "#A3E635"
  on-primary-container: "#416400"
  secondary: "#FFB95F"
  on-secondary: "#472A00"
  secondary-container: "#EE9800"
  on-secondary-container: "#5B3800"
  tertiary: "#B1FFD7"
  on-tertiary: "#003825"
  tertiary-container: "#54EBAF"
  on-tertiary-container: "#006747"
  error: "#FFB3AD"
  on-error: "#68000A"
  error-container: "#930013"
  on-error-container: "#FFDAD7"
  background: "#101511"
  on-background: "#DFE4DD"
  surface: "#101511"
  surface-dim: "#0D110E"
  surface-bright: "#353A36"
  surface-container-lowest: "#0A0F0C"
  surface-container-low: "#181D19"
  surface-container: "#1C211D"
  surface-container-high: "#262B27"
  surface-container-highest: "#313631"
  on-surface: "#DFE4DD"
  surface-variant: "#424936"
  on-surface-variant: "#C2CAB0"
  outline: "#8C947C"
  outline-variant: "#424936"
  inverse-surface: "#DFE4DD"
  inverse-on-surface: "#2D322D"
  inverse-primary: "#446900"
  shadow: "#000000"
  scrim: "#000000"
```

## Typography

Taskflow uses a three-family technical pairing: **Space Grotesk** for geometric, confident headings; **Geist** for crisp, legible UI and body copy; and **Geist Mono** for tabular metrics, due dates, keyboard shortcuts, and task IDs.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Geist"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Geist"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Taskflow uses a **Fixed Sidebar + Fluid Workspace** layout on desktop (`1280px+`), collapsing the `260px` navigation rail into a slide-over drawer on tablet and mobile (`< 1024px`). Content sits on a strict `4px` base unit (`8px` primary rhythm) so task rows, stat cards, and calendar cells align across columns.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy is established through **tonal surface stepping** and **1px hairline borders** (`outline-variant` at low opacity), rather than heavy drop shadows or glowing neon blurs. The sidebar rests on `surface-container-lowest`, the main canvas on `surface`, task cards on `surface-container`, and elevated modals/popovers on `surface-container-high` with a crisp `outline-variant` border.

## Shapes

**Architectural Precision**: corners are clean and intentional, never overly bubbly. Task cards and stat tiles use `12px` (`md`), interactive buttons and inputs use `8px` (`DEFAULT`), checkboxes and micro-badges use `4px`–`6px`, and status pills use `full`.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, tactile, and purposeful. Task completion checkboxes animate their stroke and scale in `150ms` with a snappy ease-out curve. Hover states shift surface tone and border contrast within `100ms`. Modals and drawers decelerate smoothly into view over `220ms`. Nothing loops or pulses without user intent.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  check-complete:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, encouraging, and unhurried. Celebrates completed work without hyperbole ("4 of 7 done today" instead of "Crushing it!!").
- **Capitalisation:** Sentence case for task titles, descriptions, and empty-state copy; concise title case for navigation labels and project names.
- **Terminology:** Always use *Task*, *Project*, *Milestone*, and *Priority* (`Urgent`, `High`, `Normal`, `Low`). Avoid *To-do* or *Ticket*.
- **Button and action labels:** Action-oriented verb phrases (`New task`, `Save changes`, `Mark complete`, `Schedule for tomorrow`).
- **Numbers and dates:** Use `tabular-nums` in `Geist Mono` for counts, percentages, and due times (`Today, 4:00 PM`, `Dec 28`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Checkbox** → `@components/checkbox.html` — `checkbox-standard`, `checkbox-group`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
