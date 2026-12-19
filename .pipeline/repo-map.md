# Repository Map (Built — Stage 6)

- **Entrypoints (Next.js 15 App Router, 100% SSG — 45 static pages):**
  - `src/app/layout.tsx`, `src/app/globals.css`, `src/app/not-found.tsx`
  - `src/app/page.tsx` (`/`)
  - `src/app/courses/[courseSlug]/page.tsx` (26 UNILAG courses pre-rendered)
  - `src/app/roadmaps/[roadmapSlug]/page.tsx` (15 shared roadmaps pre-rendered)
- **Open-source data modules (`<400` lines each):**
  - `src/data/types.ts` — shared TypeScript types (`University`, `Faculty`, `Course`, `CareerRoadmap`, `CourseCareerBridge`)
  - `src/data/universities.ts` & `src/data/faculties.ts`
  - `src/data/courses/unilag.ts` — 5 live + 21 `coming_soon` UNILAG courses (357 lines)
  - `src/data/roadmaps/*.ts` + `src/data/roadmaps/index.ts` — 15 university-agnostic roadmaps
  - `src/data/bridges/unilag.ts` — 20 `CourseCareerBridge` records with statutory guardrails
- **Pure domain & storage layer:** `src/lib/catalog.ts`, `src/lib/progress.ts`, `src/lib/storage.ts` (`careerpath:v1:progress`)
- **UI components (`src/components/`):** `SiteHeader.tsx`, `MarketBadges.tsx`, `DiscoveryIntake.tsx`, `CareerMatchGrid.tsx`, `HybridRoadmapView.tsx`, `HybridStageMap.tsx`, `StageChecklistWorkspace.tsx`
- **Tests:** `tests/unit/catalog-integrity.test.ts`, `tests/unit/catalog.test.ts`, `tests/unit/progress.test.ts`, `tests/unit/storage.test.ts` (20 tests passing)
- **Verified commands:** `npm test` · `npm run typecheck` · `npm run lint` · `npm run build`
- **OSS & docs:** `LICENSE` (MIT), `CONTRIBUTING.md`, `PRODUCT.md`, `docs/superpowers/specs/2026-12-19-career-roadmap-v1-design.md`, `.pipeline/*`
