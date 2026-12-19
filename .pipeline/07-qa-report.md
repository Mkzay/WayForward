# Stage 7 QA Report — Browser Verification, Design Critique & Code Review

**Date:** 2026-12-19  
**Project:** CareerPath Nigeria v1 (UNILAG Anchor)  
**Target Server:** `http://localhost:3000` (`next start -p 3000`, stopped cleanly after QA)

---

## 1. Live Browser QA Matrix (Desktop `1280×800` & Mobile `360×780`)

| Check | Viewport | Result | Observed Evidence |
|---|---|---|---|
| Home (`/`) heading, search & 26 departments | `1280×800` | **PASS** | Heading, search input, and 26 UNILAG courses across 9 faculties rendered cleanly; `"Employment Relations"` matched IRPM. |
| Course Matches (`/courses/human-kinetics-health-education`) | `1280×800` | **PASS** | 4 career cards, `Starting at 300L–400L/500L` chip, `Matches your interests` badges, and MRTB non-clinical disclaimer all verified. |
| Hybrid Roadmap (`/roadmaps/sports-coaching-conditioning?...`) | `1280×800` | **PASS** | Opened directly on `Core Skills 300L–400L`; toggling first skill updated `1 of 3 skills completed`, `In progress`, and `0% Done` → `11% Done`; optional branch inline note appeared; `localStorage` persisted; `Reset progress` → `Confirm reset` restored `0% Done`. |
| Mobile Home (`/`) overflow check | `360×780` | **PASS** | `body` width `344.8px`, max child right `328.8px` — zero horizontal page overflow. |
| Mobile Hybrid Roadmap horizontal map + stacked workspace | `360×780` | **PASS** | Top 4-stage strip scrolled inside its own container without overflowing `html`/`body`; checklist stacked cleanly above `Nigeria & Remote Context`. |
| Queued course (`/courses/sociology`) | `1280×800` | **PASS** | Rendered `Dedicated bridges queued` notice + 3 clickable live shared roadmap cards. |
| Unknown route (`/courses/does-not-exist`) | `1280×800` | **PASS** | HTTP 404 with clean Not Found card and `Back to directory` link to `/` (host-verified screenshot inspected: `final_step_57.png`). |
| Console / uncaught errors | Both | **PASS** | Zero JS console errors and zero uncaught page errors across all steps. |

---

## 2. `emil-design-eng` Design & Motion Critique

| Before | After | Why |
| --- | --- | --- |
| `transition-all duration-300 ease-out` animating `width` on progress bar (`StageChecklistWorkspace.tsx`) | `.progress-fill` using `transform: scaleX(...)` with `transform-origin: left center` and `200ms cubic-bezier(0.23, 1, 0.32, 1)` | Animating `width` triggers layout every frame; `scaleX` runs on the GPU compositor and feels crisp under mobile load. |
| No `:active` press feedback on chips, stage nodes, branch pills, or Share button | `.press-feedback` with `transform: scale(0.97)` on `:active` and `150ms cubic-bezier(0.23, 1, 0.32, 1)` | Pressable controls need immediate physical feedback confirming input was registered. |
| `group-hover:translate-x-0.5` applied unconditionally on touch devices (`DiscoveryIntake.tsx`, `CareerMatchGrid.tsx`) | `.hover-nudge` gated behind `@media (hover: hover) and (pointer: fine)` | Touch screens trigger false hover states on tap; gating keeps mobile taps clean. |
| No `prefers-reduced-motion` override in `globals.css` | `@media (prefers-reduced-motion: reduce)` shortening transitions and disabling active scale transform | Respects user motion sensitivity without stripping color/opacity cues. |
| Default `transition-colors` timing without explicit property curve | Explicit `150ms` transitions across interactive rows and cards | Keeps interactive UI consistently snappy under 200ms. |

---

## 3. Independent Code Review Findings & Resolutions

*(0 Critical · 6 Important · 9 Minor — all evaluated under `receiving-code-review`)*

| Severity | Finding | Status & Resolution |
| --- | --- | --- |
| **Important #1** | Partial `QuotaExceededError` overwrote in-memory toggles with stale `localStorage` (`src/lib/storage.ts`). | **Fixed + TDD test:** Added `writeFailed` flag locking reads to `memoryFallback` when `setItem` throws; added regression test in `tests/unit/storage.test.ts`. |
| **Important #2** | `HybridRoadmapView` `useEffect` re-read `localStorage` on every stage click via `replaceState`. | **Fixed:** Split one-time hydration (`[roadmap, validSkillIds]`) from external URL `queryStage` sync using `hydratedRef` and `internalStageUpdateRef`. |
| **Important #3** | Mobile `HybridStageMap` didn't scroll the active stage node into view on load (`?stage=siwes-nysc` / `fresh-grad`). | **Fixed:** Added `stageButtonRefs` + `scrollIntoView({ inline: "nearest", block: "nearest" })` on `activeStageId` change. |
| **Important #4** | Mobile Share / Copy link button had zero accessible name below `sm`. | **Fixed:** Added `aria-label={copied ? "Link copied" : "Copy shareable link"}` and `sr-only sm:not-sr-only`. |
| **Important #5** | Degree-specific wording leaked into shared roadmaps (`software-engineering`, `operations-supply-chain`, `people-ops-hr-generalist`, `talent-acquisition-recruiting`, `ux-writing-content-design`, `product-marketing-growth`, `data-analytics`, `public-health-promotion`, `technical-product-management`). | **Fixed:** Generalized shared roadmap notes while keeping all course-specific ties in `src/data/bridges/unilag.ts` and preserving all statutory rules (MRTB, COREN/NSE, CIPM, NIPR/ARCON, NAFDAC GMP/HACCP). |
| **Important #6** | Stale `confirmingReset` across stage switches and stale `selectedInterests` on URL changes. | **Fixed:** Keyed `<StageChecklistWorkspace key={activeStage.id} />`; synced `selectedInterests` when `queryInterestsRaw` changes. |
| **Minor (Resolved)** | Copy link omitted resolved `?stage=` & timer cleanup; hardcoded counts in `DiscoveryIntake`; duplicated `getAllSkillIdsForRoadmap` & `getCourseById`; truncated resource titles on mobile; checkbox `aria-describedby`; defensive array copies in `getAllProgress()`; inconsistent ARCON resource titles. | **Fixed** in the same batch across `HybridRoadmapView.tsx`, `DiscoveryIntake.tsx`, `src/app/page.tsx`, `CareerMatchGrid.tsx`, `src/app/roadmaps/[roadmapSlug]/page.tsx`, `StageChecklistWorkspace.tsx`, `storage.ts`, and ARCON entries. |
| **Minor (Deferred)** | Exact-count assertions in `tests/unit/catalog-integrity.test.ts` (`toBe(26)` etc.) and adding RTL component tests. | **Noted for post-launch OSS PR hardening** — keeping exact v1 counts right now safely verifies our approved Stage 0/1 UNILAG anchor inventory. |

---

## 4. Fresh Post-Fix Verification Evidence

All commands run sequentially after the final edit batch (exit code `0`):
- **`npm test` (Vitest):** `4/4` test files passed, **`22/22` tests passed**.
- **`npm run typecheck` (`tsc --noEmit`):** Exit `0`, zero errors.
- **`npm run lint` (`eslint`):** Exit `0`, zero errors.
- **`npm run build` (`next build`):** Exit `0`, **45/45 routes pre-rendered as static SSG** (`/`: `3.27 kB` / `109 kB`, `/courses/[courseSlug]`: `1.99 kB` / `133 kB`, `/roadmaps/[roadmapSlug]`: `4.95 kB` / `136 kB`).
