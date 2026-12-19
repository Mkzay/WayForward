# CareerPath Nigeria

Open-source career roadmaps for Nigerian university students — connecting **what you study**, **your current level**, and **your interests** to realistic **Nigeria Local** and **Remote Ready** career paths with verified statutory guidance and free skill roadmaps. No login required.

## What's Inside (v1 — UNILAG Anchor)

- **Zero-login discovery (`/`):** Instant course search (matching current names, legacy aliases like `IRPM` / `Employment Relations & HRM`, and faculty names), plus optional stage and interest ranking chips.
- **26 UNILAG courses across 9 faculties:**
  - **5 live starter courses:** Human Kinetics & Health Education, Microbiology, Systems Engineering, Industrial Relations & Personnel Management, and Mass Communication.
  - **21 queued (`coming_soon`) courses** that suggest 2–3 relevant live shared roadmaps so no student hits a dead end.
- **15 university-agnostic shared roadmaps** & **20 degree bridges** (`src/data/roadmaps/`, `src/data/bridges/unilag.ts`) built to expand across UI, OAU, UNN, ABU, LASU, and other Nigerian universities without duplicating roadmaps.
- **Option 3 Hybrid Roadmap view (`/roadmaps/[roadmapSlug]`):** Horizontal 4-stage visual map (`Foundations → Core Skills → Practical Proof → Market Entry`) with dashed optional branch pills, paired with a focused skill checklist, `Nigeria & Remote Context`, and verified `Free` / `Low-cost` resources. Progress saves locally on-device behind a swappable `ProgressStorage` interface.
- **Statutory accuracy guardrails:** Explicitly cites official Nigerian bodies (including MRTB's non-clinical physiotherapy boundary for Human Kinetics, UNILAG's 5-year Systems Engineering duration + NSE/COREN 4-year pathway, CIPM exemptions for IRPM, NIPR/ARCON, NAFDAC GMP/HACCP, ITF SIWES, and NYSC).

## Tech Stack

- **Next.js 15 (App Router, 100% static SSG)** + **React 19** + **TypeScript**
- **Tailwind CSS 4** + **`lucide-react`** + self-hosted **`Manrope`** (`next/font/google`)
- **State:** Browser `localStorage` (`careerpath:v1:progress`) behind `ProgressStorage` — zero backend or database required in v1
- **Testing & CI:** Vitest (unit + catalog integrity gate), ESLint, strict TypeScript, GitHub Actions
- **Portable hosting:** Built with zero `@vercel/*` runtime APIs so it deploys cleanly on Vercel or Cloudflare Workers/Pages

## Quickstart

```bash
npm install
npm run dev
```

Verify locally before opening a PR:

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

## Contributing

Contributions improving verified courses, statutory notes, degree bridges, shared roadmaps, and free `https://` learning resources are welcome. See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines and automatic catalog checks.

## License

[MIT](./LICENSE)
