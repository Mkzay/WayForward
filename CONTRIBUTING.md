# Contributing to CareerPath Nigeria

Thank you for helping Nigerian university students discover realistic, grounded career paths.

## Guiding Principles
1. **Verify statutory & licensure facts first.** Never imply a degree grants a regulated license it does not (for example, Human Kinetics & Health Education does **not** grant MRTB clinical physiotherapy licensure). Cite official Nigerian bodies (`unilag.edu.ng`, `itf.gov.ng`, `nysc.gov.ng`, `mrtb.gov.ng`, `coren.gov.ng`, `cipmnigeria.org`, `niprng.org.ng`, `advertcouncil.gov.ng`, `nafdac.gov.ng`).
2. **Reuse shared roadmaps.** Keep `src/data/roadmaps/*.ts` university-agnostic. When adding courses from a new university (e.g., UI, OAU, UNN, ABU, LASU), add courses under `src/data/courses/<universityId>.ts` and link them via `src/data/bridges/<universityId>.ts`.
3. **Include free, accessible resources.** Every roadmap stage must contain at least one verified `https://` link with `cost: "free"`. Do not hardcode volatile Naira or USD fee figures.
4. **Keep files small and focused.** One file per roadmap under `src/data/roadmaps/` so pull requests stay easy to review and merge cleanly.

## How to Add or Improve Content
- **Add a university:** Add an entry to `src/data/universities.ts`.
- **Add or update courses:** Edit `src/data/courses/<universityId>.ts` and include legacy/common `aliases` so search finds renamed departments.
- **Add a career roadmap:** Create `src/data/roadmaps/<slug>.ts`, register it in `src/data/roadmaps/index.ts`, and link it from `src/data/bridges/<universityId>.ts`.
- **Keep hosting portable:** Do not introduce `@vercel/*` runtime packages or server-only database dependencies in static catalog modules.

## Verification Before Opening a Pull Request
```bash
npm test
npm run typecheck
npm run lint
npm run build
```

All catalog integrity checks (unique slugs, valid foreign keys, 4 stages per roadmap, `>= 1` free `https://` resource per stage, and statutory disclaimers) run automatically under `npm test`.
