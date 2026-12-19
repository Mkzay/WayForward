# Stage 3 Stack Decision — Long-Term Multi-University & Open-Source Ready

**Date:** 2026-12-19  
**Project:** Career Roadmap for Students (`Career Path`)  
**Inputs:** [v1 Design Spec](../docs/superpowers/specs/2026-12-19-career-roadmap-v1-design.md) · [01-research.md](./01-research.md) · [02a-action-plan.md](./02a-action-plan.md)

---

## 1. Project Constraints (v1 + Long-Term Horizon)

- **v1 Reality:** Solo developer, `$0` hosting budget, 100% static content graph (26 UNILAG courses, 15 shared career roadmaps, 20 course bridges), zero login/backend/DB/AI in v1, mobile-first Android users on Nigerian mobile data sharing WhatsApp links.
- **Long-Term Horizon (explicitly requested):** Expand across **many Nigerian universities** (UI, OAU, UNN, ABU, LASU, etc. — hundreds of courses and bridges), add optional user accounts/cross-device sync, dynamic campus WhatsApp link previews (`OG` images), and potential database/CMS workflows without rewriting the app.
- **Hosting Portability:** Launch on Vercel (`$0` Hobby tier) with **zero Vercel-proprietary runtime APIs** so moving to **Cloudflare Workers/Pages** later (e.g., via OpenNext or `vinext`) stays low-friction.
- **Open-Source Model:** Public repository where community contributors submit focused PRs improving verified courses, bridges, roadmaps, and free resources under maintainer review.

---

## 2. Layer-by-Layer Evaluation

| Layer | Candidate | Fit vs. Constraints | Honest Tradeoff |
|---|---|---|---|
| **Frontend** | **Next.js (App Router, SSG / Server Components, TS, Tailwind)** *(Chosen)* | Strongest fit for **both** v1 and national scale. Pre-renders static HTML today via `generateStaticParams`; unlocks ISR, auth, Route Handlers/Server Actions, and `next/og` later with zero framework rewrite. Highest contributor familiarity in Nigeria's web ecosystem. | Heavier baseline JS (~85–100KB gzipped) than Astro on cold mobile loads; requires discipline keeping static copy in Server Components. |
| | Astro + React islands | Lighter v1 JS bundle (~15–25KB) for static reading. | Weaker fit once multi-university auth, user dashboards, and stateful cross-page sync arrive; smaller pool of Nigerian fullstack contributors compared to Next.js. |
| | Vite + React SPA | Fast dev loop, zero SSR complexity. | Client-only rendering delays mobile LCP and hurts per-route WhatsApp link metadata. |
| **Backend / API** | **None in v1 — Typed Static TS Modules** *(Chosen)* | Zero cold starts, zero server cost, Git-reviewable open-source data PRs, 100% portable between Vercel and Cloudflare. | Updates go through PR review + redeploy (a *feature* for curated open-source accuracy in v1). |
| | Route Handlers / Headless CMS | Unnecessary while accounts and live submissions are excluded in v1. | Easy additive step in v1.1+ inside the same Next.js app. |
| **Database / State** | **`localStorage` via `ProgressStorage` interface (`LocalStorageAdapter`)** *(Chosen)* | Zero-login instant progress, offline-tolerant, resilient to quota/corrupt JSON/private browsing, swappable without rewriting UI. | Single-device progress until v1.1 cloud accounts. |
| | Postgres (Supabase / Neon) or Cloudflare D1 | Premature before auth exists; adds credentials and migration burden before student validation. | Clean future adapter target behind `ProgressStorage` (or Drizzle/Postgres when multi-university accounts launch). |
| **Hosting** | **Vercel (initial `$0` tier, Cloudflare-portable)** *(Chosen)* | Instant Next.js deploys and aligns with Stage 8 `deploy-to-vercel`; keeping v1 pure standard Web/TS avoids lock-in. | Slightly fewer African edge PoPs than Cloudflare until a future Cloudflare migration if latency warrants it. |
| | Cloudflare Workers / Pages | Unlimited static bandwidth + Lagos PoP for lowest Nigerian latency. | Kept as an intentional future target; avoid Vercel-only APIs (`@vercel/*`) in v1 so migration stays clean. |
| **Testing & Quality** | **Vitest + Playwright + ESLint + strict TypeScript** *(Chosen)* | Vitest validates open-source PRs automatically (no dangling IDs, duplicate slugs, dead `http://` links, missing `free` resources); Playwright verifies full user flows + `360px` mobile layout. | Minor upfront config; massive payoff for safe open-source contributions. |

---

## 3. Recommended Final Stack

- **Frontend:** Next.js (App Router, SSG / Server Components) + React + TypeScript + Tailwind CSS
- **Backend / API (v1):** None — typed static TypeScript modules under `src/data/`
- **State / Storage (v1):** `localStorage` (`careerpath:v1:progress`) behind swappable `ProgressStorage` interface
- **Hosting:** Vercel (`$0` Hobby tier), kept **Cloudflare-portable** (no Vercel-specific runtime dependencies)
- **Testing:** Vitest (unit + catalog integrity gate) + Playwright (UI flows + `360px` mobile check)

**Familiar vs. Best-Fit Transparency:** Next.js happens to be the more familiar React default *and* wins once the **all-Nigeria multi-university + open-source** long-term requirement is weighed. For a purely permanent single-campus static site, Astro would have won on bundle weight alone.

---

## 4. Open-Source & Multi-University Structural Rules

1. **Multi-university data model from day one:** Add a `University` entity and `universityId: "unilag"` on every `Course` (plus `aliases?: string[]` from Stage 2), while keeping `CareerRoadmap` national/university-agnostic. Future contributors from UI, OAU, UNN, ABU, or LASU add courses + `CourseCareerBridge` files without duplicating roadmaps.
2. **PR-friendly modular data layout:** Split `src/data/` into small focused files (one file per roadmap, one folder per university) so every file stays well under `maxFileLines: 400` and parallel community PRs rarely cause merge conflicts.
3. **Repository standards (Stage 6):** Include `LICENSE` (MIT), `CONTRIBUTING.md` (documenting how to propose verified course/bridge/resource PRs without unverified licensure claims), `.github/PULL_REQUEST_TEMPLATE.md`, and CI checks running `npm test`, `npm run lint`, and `npm run build`.
4. **Cloudflare portability guardrail:** Avoid `@vercel/*` runtime packages and Node-only APIs in UI/data code so migrating later to Cloudflare Workers (OpenNext / `vinext`) requires only adapter config, not app rewrites.

---

## 5. Biggest Risk & Mitigation

- **Risk:** Next.js ships ~85–100KB gzipped base client JS compared to Astro's ~15–25KB, which matters on slower Nigerian 3G/4G connections.
- **Mitigation:** Keep all descriptive copy, statutory notes, and resource lists inside Server Components; isolate `'use client'` strictly to `DiscoveryIntake` search/chips, `CareerMatchGrid` progress badges, and the `HybridRoadmap` interactive shell; avoid heavy component/animation packages; self-host fonts via `next/font`; verify mobile bundle size and `360px` load behavior before launch.
