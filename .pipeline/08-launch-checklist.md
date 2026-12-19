# Stage 8 Launch Checklist & Rollback Plan — WayForward

**Date:** 2026-12-19  
**Project:** WayForward (`Career Roadmap for Students`, UNILAG v1 Anchor)  
**GitHub Repository (Public):** https://github.com/Mkzay/WayForward (`main`)  
**Production URL (Primary Alias):** https://wayforward-gold.vercel.app  
**Team Alias:** https://wayforward-mkzays-projects.vercel.app  
**Initial Deployment:** `dpl_2A3qA3EnM2BKh5aqNP718AhFs9QQ` (`mkzays-projects/wayforward`, `READY`)

---

## 1. Pre-Launch Checklist (`shipping-and-launch`)

### Code Quality
- [x] Unit & catalog-integrity tests pass (`npm test` → `4/4` files, `22/22` tests passing).
- [x] Production build succeeds cleanly (`npm run build` → `45/45` static SSG pages).
- [x] TypeScript (`tsc --noEmit`) and ESLint (`eslint`) exit `0` with zero errors.
- [x] Independent read-only code review completed (`0` Critical; all `6` Important findings resolved with TDD regression tests).
- [x] Zero `TODO`/`TBD` placeholders or debug `console.log` statements in `src/`.

### Security
- [x] Zero secrets, API keys, or `.env.local` files committed to Git (verified via `git status`; `.vercel` and `.env*.local` ignored).
- [x] Portable security headers configured in `next.config.ts`: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`.
- [x] No server endpoints, databases, or authentication surfaces in v1 (eliminates API injection/CORS/rate-limit exposure).
- [x] **Known dependency advisory documented:** `npm audit --omit=dev` flags a build-time-only PostCSS advisory nested inside `next@15.5.31` (fix requires breaking upgrade to `next@16.5.3`). Tracked for a dedicated Next.js 16 upgrade PR post-launch; low runtime impact since v1 serves pre-rendered static HTML with zero user-supplied CSS.

### Performance & Accessibility
- [x] 100% static SSG output (`/`: `3.27 kB` route JS / `109 kB` first load; `/courses/[courseSlug]`: `1.99 kB` / `133 kB`; `/roadmaps/[roadmapSlug]`: `4.95 kB` / `136 kB`).
- [x] Self-hosted `Manrope` via `next/font/google`, zero heavy UI/animation libraries, GPU-composited `.progress-fill` (`scaleX`), and `prefers-reduced-motion` support.
- [x] Live desktop (`1280×800`) and mobile (`360×780`) QA verified zero horizontal overflow, keyboard focus rings, `aria-label` on icon-only mobile Share button, and `aria-describedby` on skill checklists.

### Infrastructure & Docs
- [x] Public GitHub repo connected to Vercel project `wayforward` (`mkzays-projects`) for automatic Git-push deploys.
- [x] GitHub Actions CI workflow (`.github/workflows/ci.yml`) runs `npm ci`, `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build`.
- [x] Cloudflare-portable architecture preserved (zero `@vercel/*` runtime packages).
- [x] Open-source `README.md`, `CONTRIBUTING.md`, `LICENSE` (MIT), and `PRODUCT.md` updated to **WayForward**.
- [x] Note on Vercel `deploymentProtection`: verify public access settings on `wayforward-gold.vercel.app` in the Vercel project dashboard before sharing widely on campus WhatsApp groups.

---

## 2. First-Hour Post-Launch Verification & Monitoring

1. Open https://wayforward-gold.vercel.app in a clean incognito window (desktop + phone) to confirm public access without a Vercel sign-in wall.
2. Walk the core flow once: search `"Employment Relations"` → pick `Human Kinetics & Health Education` → open `Strength, Conditioning & Sports Coaching` → toggle 1 skill → reload → reset.
3. Monitor Vercel Deployment Logs & Analytics for any 4xx/5xx spikes or build regressions on subsequent PRs.

---

## 3. Rollback Plan

- **Trigger conditions:** Broken static route, unexpected 4xx/5xx spike, rendering regression, or inaccurate statutory guidance.
- **Fast rollback (`< 2 minutes`):** Run `npx vercel rollback --scope mkzays-projects` or promote the previous healthy deployment in the Vercel dashboard (`mkzays-projects/wayforward`).
- **Git rollback (`< 5 minutes`):** `git revert <bad-commit> && git push origin main` (triggers clean automatic Vercel rebuild through CI).
- **Database considerations:** None in v1 (`wayforward:v1:progress` lives locally on each device with schema version checks).
