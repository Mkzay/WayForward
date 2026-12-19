# Stage 5 Design System — WayForward (Architectural Atlas)

**Date:** 2026-12-19  
**Revision:** Iteration 02 — Replaced generic rounded-card SaaS UI with the **Architectural Atlas** studio-editorial system inspired by the 7 user-provided reference sites.  
**Canonical Root Doc:** See [`DESIGN.md`](../DESIGN.md) for the full token table, typography scale, and polarity rules.

---

## 1. Quick Token Summary (`src/app/globals.css`)
- **Light Polarity:** `--bg-paper: #EFECE5`, `--bg-surface: #F8F6F1`, `--bg-white: #FFFFFF`, `--bg-checked-row: #EFFAF3`, `--rule-light: #D5D0C5`, `--rule-ink: #111312`.
- **Obsidian Polarity:** `--bg-obsidian: #111312`, `--bg-obsidian-elev: #181C1A`, `--rule-dark: #272B29`, `--ink-inv: #F4F2EC`, `--ink-inv-secondary: #A8AFA9`, `--ink-inv-muted: #88918C`.
- **Signals:** `--signal-mint: #3EE88A` (dark), `--signal-mint-ink: #0B6B3A` (light), `--signal-mint-soft: #E5F8EC`, `--signal-amber: #F59E0B` (dark), `--signal-amber-ink: #B45309` (light), `--signal-amber-soft: #FEF3C7`.

## 2. Typography
- **Display & UI Sans:** `Schibsted Grotesk` (`400–800`, `--font-sans`) via `next/font/google`.
- **Coordinates & Telemetry:** `Azeret Mono` (`400–600`, `--font-mono`, `.font-mono-tech` with `tabular-nums`).

## 3. Non-Negotiable Craft Floor Rules
- Sharp `0px` architectural geometry (`rounded-none`) and contiguous `1px` hairline grids.
- Zero eyebrow / kicker labels above `<h1>` or `<h2>` headings.
- Zero nested cards, zero thick one-sided borders, zero gradient text, zero hard offset shadows.
- Zero Unicode emojis standing in for UI icons (`lucide-react` single-stroke icons only).
- Zero login / profile / notification chrome in v1.
- Horizontal scroll-snap (`snap-x snap-mandatory`) + single-line stage sub-row (`w-[232px]`) + right-edge fade on `<640px` mobile `HybridStageMap`.
- Full `@media (prefers-reduced-motion: reduce)` support on all orbital animations and transitions.
