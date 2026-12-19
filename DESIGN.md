# WayForward — Design System (`Architectural Atlas`)

**Version:** 2.0 (Iteration 02 UI Redesign)  
**Date:** 2026-12-19  
**Mode:** Operate / Read (Studio-Editorial Architectural, mobile-first light/obsidian polarity)

---

## 1. Visual World & Principles
Replaced the generic rounded-card SaaS UI with a sharp, studio-editorial **Architectural Atlas** grammar distilled from the user's 7 reference sites (`contentarchitecture.dev`, `fineacts.co`, `ethiack.com`, `continuance.ai`, `monument.tv`, `kissbranding.co.uk`, `no.merci-michel.com`):

1. **Polarity Shifts:** Full-bleed warm architectural paper (`#EFECE5`) alternating with high-contrast obsidian dark stages (`#111312`).
2. **Sharp `0px` Geometry:** Zero `rounded-xl` SaaS boxes or soft drop shadows; structure comes from contiguous `1px` hairline grids (`border-t border-l` + cells `border-r border-b`).
3. **Typographic Tension:** Monumental tight-tracked `Schibsted Grotesk` display headings paired with precision `Azeret Mono` telemetry coordinates, indices, and tabular counts.
4. **Signature Micro-Chrome:** Split `[count][→]` action cells on live track rows and career match cards, square status pips, dashed optional branch toggles, and the subtle kinetic `AtlasCompass` SVG reticle beside the Home headline.
5. **Restraint & Low-Data Discipline:** Pure CSS/SVG motion only, zero external raster assets, zero runtime JS bloat, full `prefers-reduced-motion` support.

---

## 2. Color Tokens (`src/app/globals.css`)

| Token | Hex | Role |
|---|---|---|
| `--bg-paper` | `#EFECE5` | Primary warm architectural paper canvas |
| `--bg-surface` | `#F8F6F1` | Subtle elevated light grid cells & filter strips |
| `--bg-white` | `#FFFFFF` | Crisp reading/checklist/input surface |
| `--bg-obsidian` | `#111312` | Sticky masthead, dark track ledger, page title bands, colophon |
| `--bg-obsidian-elev` | `#181C1A` | Hover rows, spec strips, dark-mode control surfaces |
| `--bg-checked-row` | `#EFFAF3` | Completed checklist row tint |
| `--rule-light` | `#D5D0C5` | Internal row dividers on light |
| `--rule-ink` | `#111312` | Structural grid borders and band cuts |
| `--rule-dark` | `#272B29` | Hairline rules inside obsidian bands |
| `--ink-primary` | `#111312` | Primary light-surface ink |
| `--ink-secondary` | `#3F4441` | Body copy on light (`>= 4.5:1`) |
| `--ink-muted` | `#646A66` | Coordinates and muted metadata on light |
| `--ink-inv` | `#F4F2EC` | Primary ink on obsidian |
| `--ink-inv-secondary` | `#A8AFA9` | Body copy on obsidian (`>= 4.5:1`) |
| `--ink-inv-muted` | `#88918C` | Spec/index labels on obsidian |
| `--signal-mint` | `#3EE88A` | Active/live signal on obsidian (`11.4:1` on `#111312`) |
| `--signal-mint-ink` | `#0B6B3A` | Accessible green signal on light (`6.1:1` on `#F8F6F1`) |
| `--signal-mint-soft` | `#E5F8EC` | Completed stage plate tint |
| `--signal-amber` | `#F59E0B` | Active pulse / queued status on obsidian |
| `--signal-amber-ink` | `#B45309` | Accessible amber text on light (`5.0:1` on `#FFFFFF`) |
| `--signal-amber-soft` | `#FEF3C7` | Soft amber status surface |

---

## 3. Typography (`next/font/google`)
- **Primary / Display (`--font-sans`):** `Schibsted Grotesk` (`400`, `500`, `600`, `700`, `800`).
  - Home H1: `36px → 52px → 62px`, `font-extrabold`, `leading-[0.98]`, `tracking-[-0.04em]`.
  - Section H2: `24px → 32px`, `font-bold`, `tracking-[-0.03em]`.
  - Body: `14px–16px`, `leading-relaxed`.
- **Technical / Telemetry (`--font-mono`, class `.font-mono-tech`):** `Azeret Mono` (`400`, `500`, `600`) with `font-variant-numeric: tabular-nums` for counts, indices (`01`–`05`), spec strips, status pips, and badge coordinates.

---

## 4. Layout & Surface Rules
- **Sticky Masthead (`SiteHeader`):** Obsidian `#111312`, uppercase `WAYFORWARD` wordmark with geometric vector mark, optional breadcrumb rail, sharp `1px`-bordered `UNILAG · V1` and `MIT · OSS` strips.
- **Dot-Grid Stage Map (`HybridStageMap`):** Strictly scoped to `.bg-dot-grid` (`#E7E3DA` ground + `#BDB7AA` 1px dots at `16px 16px`), horizontal `snap-x snap-mandatory` on mobile with `w-[232px]` single-line stage sub-rows and right-edge scroll fade. Active stage plate flips to obsidian `#111312` with `#3EE88A` / `#F59E0B` signals.
- **Command Rail (`DiscoveryIntake`):** Full `1px` `#111312`-bordered search bar + 2-column stage/interest toggle strip directly anchored in the Home paper hero.

---

## 5. Craft Floor Guardrails
- Zero eyebrow/kicker labels above any `<h1>` or `<h2>`.
- Zero nested cards, zero thick one-sided borders, zero gradient text, zero hard offset shadows.
- Zero Unicode emojis or glyphs standing in for icons (`lucide-react` single-stroke icons only).
- Zero login / profile / notification chrome in v1.
- Custom browser surfaces: `::selection` (`#3EE88A` / `#111312`), `caret-color`, sharp `:focus-visible` outlines (light & `.focus-on-dark`), and thin `#111312` scrollbar on `.map-scroll`.
- Every animation (`atlas-spin`, `atlas-spin-reverse`, `signal-pulse`) and micro-transition respects `@media (prefers-reduced-motion: reduce)`.
