# Stage 5 Design System — CareerPath (Option 3 Hybrid View)

**Date:** 2026-12-19  
**Mode:** Operate / Read (mobile-first, warm editorial-clean light UI)  
**Approved Visual Reference:** Option 3 Hybrid View (`option_3_hybrid_view_1797675781702.jpg`)

---

## 1. Color Tokens (`src/app/globals.css`)

```css
--bg-canvas: #FAF9F6;          /* Warm off-white page ground */
--bg-surface: #FFFFFF;         /* Crisp card & header surface */
--bg-band: #F3EFE6;            /* Warm stone tonal section band */
--bg-subtle: #F3F2EE;          /* Quiet neutral chip / hover surface */
--bg-checked-row: #F4FBF7;     /* Soft mint tint for completed checklist rows */
--bg-hero: #064E3B;            /* Deep forest-emerald hero band (Home / only) */
--bg-hero-deep: #053B2E;       /* Deep forest gradient floor */
--border-default: #E5E7EB;     /* Single-pixel hairline elevation */
--border-strong: #CBD5E1;      /* Dashed optional branches & focus tracks */

--ink-primary: #0F172A;        /* Deep slate headings & active text */
--ink-secondary: #475569;      /* Body copy (>= 4.5:1 on white/canvas) */
--ink-muted: #64748B;          /* Metadata & helper labels */
--ink-on-hero: #FAF8F4;        /* Crisp warm ivory text on deep emerald */
--ink-on-hero-muted: #D1FAE5;  /* Soft mint secondary text on deep emerald */

--accent-primary: #0F766E;     /* Forest-teal brand, active border, primary CTA */
--accent-primary-hover: #115E59;
--accent-soft: #ECFDF5;        /* Active node & bridge callout tint */
--accent-border: #99F6E4;      /* Subtle mint border on context highlights */

--status-done: #15803D;        /* Completed checkmark & Done badge */
--status-done-soft: #DCFCE7;
--status-progress: #B45309;    /* Accessible amber text (>= 4.5:1 on soft tint) */
--status-progress-dot: #D97706;
--status-progress-soft: #FEF3C7;
```

## 2. Typography & Scale
- **Display Font:** `Bricolage Grotesque` (`weights: ["600", "700"]`) via `next/font/google` (`--font-display`, class `.font-display`) for wordmark, H1/H2 headings, and rank indices.
- **Body / UI Font:** `Manrope` (`weights: ["400", "500", "600", "700"]`) loaded once via `next/font/google` in `src/app/layout.tsx` (`--font-manrope`).
- **Display / Page H1:** `1.75rem–2.25rem` (`28px–36px`), `font-semibold`/`font-bold`, `tracking-[-0.025em]`, `leading-[1.15]`, `text-balance`.
- **Section H2:** `1.125rem–1.25rem`, `font-semibold`, `tracking-[-0.015em]`.
- **Body:** `0.9375rem` (`15px`) / `0.875rem` (`14px`) compact rows, `leading-relaxed`, measure constrained to `65–72ch`.
- **Metadata / Pills:** `0.75rem` (`12px`) minimum across the entire app.
- **Numerals:** `tabular-nums` on every percentage, stage counter (`1 of 4`), and skill counter (`3/12`).

## 3. Surfaces, Radii & Browser Chrome
- **Elevation declared once:** Crisp `1px solid var(--border-default)` on cards — zero ghost combos of border + wide drop shadow.
- **Radii:** Cards `12px` (`rounded-xl`), interactive rows & inputs `10px` (`rounded-lg`), small status/tag/branch chips `9999px` (`rounded-full`).
- **Dot-grid background:** Strictly reserved for the upper `HybridStageMap` canvas (`radial-gradient(#D6D3CD 1px, transparent 1px)` at `18px 18px` over `#F6F5F0`), never across the whole page.
- **Browser surfaces:** Styled `::selection` (emerald soft tint + `#0F172A`), `caret-color: #0F766E`, crisp `:focus-visible` ring (`2px solid #0F766E`, `outline-offset: 2px`), custom subtle horizontal scrollbar on the mobile map strip.

## 4. Non-Negotiable Craft Floor Rules
- Zero eyebrow / kicker labels above headings.
- Zero nested cards (use spacing and `1px` dividers inside cards instead of wrapping boxes inside boxes).
- Zero `border-left` / `border-right` thicker than `1px` on cards, callouts, or list items.
- Zero Unicode glyphs or emojis standing in for UI icons — use `lucide-react` single-stroke icons consistently.
- Zero login / profile / notification chrome in v1.
- Horizontal scroll-snap (`snap-x snap-mandatory`) + subtle right-edge fade affordance on `<640px` mobile `HybridStageMap`; zero horizontal overflow on `body`.
