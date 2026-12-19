# Iteration 02 — Studio-Editorial Architectural UI Redesign

**Date:** 2026-12-19  
**Trigger:** User rejected Iteration 01 UI polish as still too generic/SaaS (`"No. Take inspiration from here."`) and supplied 7 reference sites.  
**Scope:** Visual-world replacement only. v1 catalog remains **100% frozen** (26 UNILAG courses: 5 live, 21 queued; 15 shared roadmaps; 20 bridges; zero backend/auth/AI; zero `@vercel/*` imports).

---

## 1. Host-Verified Reference Synthesis
Inspected live at `1280×800` via `browser` subagent (`83e669fa-3400-4a92-a74e-0f12ba3127bc`):
- `contentarchitecture.dev` — Warm stone paper + dark polarity flip, concentric kinetic mono rings, ticket/split action chrome.
- `fineacts.co` — Stark `0px` Swiss geometry, high-contrast black/white bands, monumental grotesk typography.
- `ethiack.com` — Obsidian hero + electric mint signals, split `[+][CTA]` controls, technical mono tags.
- `continuance.ai` — Precision dotted reticles, coordinate micro-telemetry, sharp HUD framing.
- `monument.tv` — Heavy condensed editorial impact paired with warm paper/sand surfaces and sharp `1px` rules.
- `kissbranding.co.uk` — *Partial (preloader error on origin)*: bold atmospheric condensed display scale with zero chrome.
- `no.merci-michel.com` — Continuous viewport HUD framing, crisp energy, strong focal composition.

## 2. Committed Replacement Direction: Architectural Atlas
- **Palette:** Warm paper (`#EFECE5`) + elevated surface (`#F8F6F1`) + crisp white (`#FFFFFF`) flipping into full-bleed obsidian (`#111312` / `#181C1A`) with electric signal mint (`#3EE88A` dark / `#0B6B3A` light) and signal amber (`#F59E0B` dark / `#B45309` light).
- **Typography:** `Schibsted Grotesk` (`400–800`) + `Azeret Mono` (`400–600`, `.font-mono-tech`).
- **Geometry:** Strict `0px` sharp edges, contiguous `1px` hairline matrices, split `[count][→]` action cells, zero rounded SaaS card shells, zero eyebrow labels above headings.
- **Kinetic Detail:** Pure SVG/CSS `AtlasCompass` beside the Home H1 with slow orbital dashed ring and counter-rotating dotted reticle (disabled under `prefers-reduced-motion`).

## 3. Files Created / Modified
- **Created:** `src/components/AtlasCompass.tsx`, `DESIGN.md`, `.pipeline/09-iterations/2026-12-19-ui-redesign.md`
- **Updated:**
  - `src/app/layout.tsx`, `src/app/globals.css`, `src/app/not-found.tsx`, `src/app/page.tsx`
  - `src/app/courses/[courseSlug]/page.tsx`
  - `src/components/SiteHeader.tsx`, `src/components/MarketBadges.tsx`
  - `src/components/LiveCourseCard.tsx`, `src/components/DiscoveryIntake.tsx`, `src/components/CatalogDirectory.tsx`
  - `src/components/CareerMatchGrid.tsx`
  - `src/components/HybridRoadmapView.tsx`, `src/components/HybridStageMap.tsx`, `src/components/StageChecklistWorkspace.tsx`
  - `.pipeline/05-design-system.md`, `PRODUCT.md`
- **Untouched:** `src/data/**`, `src/lib/**`, `tests/**`

## 4. Verification
- **Line-count gate:** Every `.ts`, `.tsx`, and `.css` file under `src/` is `<= 355` lines (max: `src/data/courses/unilag.ts` at 355, `DiscoveryIntake.tsx` at 341).
- **Automated checks:**
  - `npm test` → **4/4 test files, 22/22 tests passed**
  - `npm run typecheck` → exit `0`
  - `npm run lint` → exit `0`
  - `npm run build` → **45/45 static SSG routes** (`/` 112 kB First Load JS; variable fonts `Schibsted Grotesk` & `Azeret Mono` compiled cleanly)
- **Live Browser QA (`Redesign QA Inspector`, `e5f95ef5-3428-4fdb-9857-1753a948fde9`):**
  - `0` console errors, `0` failed network requests.
  - Desktop `1280×800`: Home hero + `AtlasCompass` + command rail + obsidian 5-track ledger + 26-dept catalog + obsidian colophon verified; `"IRPM"` alias search matched `Industrial Relations & Personnel Management`; `/courses/human-kinetics-health-education` MRTB disclaimer & interest ranking verified; `/roadmaps/sports-coaching-conditioning` branch toggle, skill check persistence across reload, and reset verified; `/courses/computer-science` queued bridges verified.
  - Mobile `390×844`: `0` horizontal overflow on `/` and roadmap (`375.2px <= 390px`), sticky obsidian header clean with zero overlaps, stage card sub-row single-line (`height: 16.5px`).
  - Minor polish fix applied post-QA: added `items-start` on `StageChecklistWorkspace` 12-column grid so the checklist card hugs its content cleanly on desktop instead of stretching to match the right column.
