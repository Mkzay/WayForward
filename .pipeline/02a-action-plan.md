# Stage 2 Pain Point → Action Plan

**Date:** 2026-12-19  
**Project:** Career Roadmap for Students (`Career Path`, UNILAG v1 Anchor)  
**Inputs:** [02b-journey-map.md](./02b-journey-map.md) (Opportunities 1–6) · [01-research.md](./01-research.md) (Primary-Source Evidence)

---

## Prioritized Action Plan

| Pain Point | Evidence | Priority | Action |
|---|---|---|---|
| I don't know if my degree legally qualifies me for a career (or what Nigerian statutory steps/exemptions actually apply). | **Research-verified** in [01-research.md](./01-research.md): MRTB bars Human Kinetics grads from clinical physiotherapy without B.MR/B.PT (`mrtb.gov.ng`); CIPM grants IRPM transcript exemptions up to Intermediate II (`cipmnigeria.org`); COREN requires 4 yrs + NYSC + CPD (`coren.gov.ng`); NIPR/ARCON govern PR/ads (`niprng.org.ng`, `advertcouncil.gov.ng`); NAFDAC enforces GMP/HACCP (`nafdac.gov.ng`). | **Now** | Embed verified statutory & licensure notes inside every `CourseCareerBridge` and Stage 3 (`SIWES / NYSC`) `Nigeria & Remote Context` card; label Human Kinetics' track *Strength, Conditioning & Sports Coaching* with an explicit non-clinical / non-MRTB disclaimer. |
| I can't find my UNILAG department because its name changed—or I bounce when asked to create an account just to browse. | **Research-verified** in [01-research.md](./01-research.md): UNILAG now lists IRPM as *Employment Relations & HRM* and places Mass Communication under *Faculty of Communication & Media Studies* (`unilag.edu.ng`). Signup friction is a standard mobile UX inference aligned with Stage 0 zero-login scope. | **Now** | Add `aliases: string[]` to the `Course` schema and index course name, acronym, aliases, and faculty name in `catalogService.listFacultiesWithCourses()`, keeping `/` completely login-free with clear `Live` vs. `Coming Soon` badges. |
| I tap a recommended course link only to hit a USD paywall I can't pay for right now. | **Research-supported** in [01-research.md](./01-research.md): Stage 1 verified 30+ accessible `free` and `low_cost` primary-source links (`OpenWHO`, `OpenStax`, `Physiopedia`, `freeCodeCamp`, `Microsoft Learn`, `Kaggle Learn`, `Coursera Financial Aid`, `HubSpot Academy`, `Google Skillshop`, `NN/g`). | **Now** | Add a catalog validation test requiring `>= 1` `free` resource per roadmap stage, display explicit `Free` vs. `Low-cost` badges on every resource link, and omit volatile hardcoded Naira/USD fee numbers. |
| Opening a 4-stage roadmap mid-degree (`300L–400L` or `SIWES / NYSC`) on a narrow `360px` phone feels cramped and forces me to hunt for what matters now. | **Partially research-backed** in [01-research.md](./01-research.md) (Systems Engineering = 5 yrs vs. 4 yrs for other 4 starter courses; ITF SIWES = 3–6 mos; NYSC = 12 mos). Mobile swipe friction is a UX inference to validate with real students post-launch. | **Now** | Implement `resolveInitialStage()` to auto-open the student's chosen stage on `/roadmaps/[slug]`, add horizontal scroll-snap + subtle edge scroll affordance on the `<640px` `HybridStageMap` strip, and stack the active stage checklist immediately beneath it. |
| My friend in another UNILAG department taps my WhatsApp link, sees `Coming Soon`, and hits a dead end with nothing to explore. | **Structural scope constraint** from Stage 0 spec (5 live starter courses + 21 queued courses), mitigated by Stage 1's 4 multi-course shared roadmaps (*Public Health*, *Health Content Marketing*, *Data Analytics*, *Product Management*). | **Next** | Populate `suggestedRoadmapIds` (2–3 live shared roadmaps) on all 21 `coming_soon` courses and render clickable detour cards on `/courses/[comingSoonSlug]` plus a clear note that full degree bridges are queued next. |
| I'm unsure if my checklist progress stays saved without signing in, and shared links look bare or drop my department context. | **UX inference** (no post-launch usage data yet; user accounts intentionally excluded from v1 in Stage 0 spec). | **Later** | Ship the minimal baseline in v1: a subtle *"Saved on this device"* cue, a `"Reset progress"` control, and `?from=[courseSlug]&stage=[stageId]` query preservation. Defer cloud account sync and dynamic Open Graph share-preview cards to v1.1 after student validation. |

---

## Scope Delta Note

This action plan introduces one tiny additive field to the Stage 0 data model:
- Add `aliases?: string[]` to `Course` so `catalogService` matches legacy and updated UNILAG names (e.g., `["IRPM", "Industrial Relations and Personnel Management", "HRM"]`). All other requirements already fit inside the approved Stage 0 spec.
