# WayForward — Product Context

## Product Truth
- **Name:** WayForward (`Career Roadmap for Students`)
- **Primary Audience:** Nigerian university undergraduates (100L–500L), SIWES/IT students, NYSC corps members, and fresh graduates — primarily browsing on Android smartphones over mobile data via campus WhatsApp shares.
- **v1 Anchor:** University of Lagos (**UNILAG**) — **5 live starter courses** across 5 faculties (Human Kinetics & Health Education, Microbiology, Systems Engineering, Industrial Relations & Personnel Management / Employment Relations & HRM, Mass Communication) plus **21 queued (`coming_soon`) courses** across the remaining faculties.
- **Long-Term Horizon:** Open-source, community-improved national platform spanning many Nigerian universities, where university-agnostic career roadmaps are reused via lightweight `CourseCareerBridge` mappings (`universityId`).

## Core Mechanism
1. **Zero-Login Discovery (`/`):** Instant course search (matching current names, legacy aliases, and faculties) plus optional academic stage and multi-select interest chips.
2. **Grounded Career Matches (`/courses/[courseSlug]`):** 3–4 realistic Nigeria Local and Remote Ready career paths ranked by interest match, showing a course-specific degree bridge and honest statutory guardrails (MRTB non-clinical boundary, CIPM exemptions, COREN/NSE 4-year + NYSC path, NIPR/ARCON, NAFDAC GMP/HACCP).
3. **Option 3 Hybrid Roadmap (`/roadmaps/[roadmapSlug]`):** Compact horizontal 4-stage visual path strip (`Foundations → Core Skills → Practical Proof → Market Entry`) with dashed optional branch pills under the active stage, paired with a focused skill checklist, Nigeria & Remote context card, and verified `Free` / `Low-cost` resources. Progress persists locally via a swappable `ProgressStorage` interface.

## Explicit v1 Boundaries
- No user accounts, login, sign-up, or profile icons.
- No backend database, server API, CMS, or runtime AI generation.
- No `@vercel/*` runtime APIs (Cloudflare-portable Next.js App Router).
- No volatile hardcoded Naira/USD fee figures; always distinguish `Free` vs `Low-cost`.

## Visual Direction (Iteration 02 — Architectural Atlas)
- **Mode:** Operate / Read (Studio-Editorial Architectural, mobile-data light).
- **World:** Warm architectural paper (`#EFECE5`) alternating with full-bleed obsidian dark bands (`#111312`), sharp `0px` edges, contiguous `1px` hairline grids, signal mint (`#3EE88A` on dark / `#0B6B3A` on light), signal amber (`#F59E0B` on dark / `#B45309` on light), and dot-grid surface strictly inside the top horizontal stage map strip. See [`DESIGN.md`](./DESIGN.md).
- **Typography:** `Schibsted Grotesk` (`400–800`) paired with `Azeret Mono` (`400–600`, tabular numerals for counts, indices, and completion percentages), self-hosted via `next/font/google`.
- **Iconography:** `lucide-react` single-stroke icons; no emoji or Unicode stand-ins.
