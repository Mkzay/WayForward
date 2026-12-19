# Stage 4 User Flow Diagram — Screen Paths, Decisions & Edge Cases

**Date:** 2026-12-19  
**Project:** Career Roadmap for Students (`Career Path`, UNILAG v1 Anchor)  
**Inputs:** [v1 Design Spec](../docs/superpowers/specs/2026-12-19-career-roadmap-v1-design.md) · [02a-action-plan.md](./02a-action-plan.md) · [03-stack-decision.md](./03-stack-decision.md)

---

## 1. Flow 1 — Discovery to Career Matches to Hybrid Roadmap Entry

**Goal:** Get a Nigerian university student from landing (WhatsApp link or direct route) to a relevant, actionable Option 3 Hybrid Roadmap with zero login friction and zero dead ends.

```mermaid
flowchart TD
    E1(["Entry: WhatsApp or Direct Link (/)"]) --> H["Home / Discovery Intake"]
    E2(["Entry: Shared Course Link (/courses/slug)"]) --> CV{"Course slug valid?"}
    E3(["Entry: Shared Roadmap Link (/roadmaps/slug)"]) --> RV(["Proceed to Flow 2"])

    H --> S["Search by name, alias, or faculty + optional Stage & Interests"]
    S --> M{"Matching courses?"}
    M -- "No matches" --> EM["Empty state: suggest clearing search or browsing faculties"]
    EM --> S
    M -- "User picks course" --> CV

    CV -- "No" --> NF["Not Found view with button back to UNILAG directory"]
    NF --> H

    CV -- "Yes" --> CS{"course.status == live?"}
    CS -- "No (coming_soon)" --> Q["Queued Course view: status note + 2-3 suggested live roadmaps"]
    Q -- "Taps suggested roadmap" --> RV
    Q -- "Back to directory" --> H

    CS -- "Yes (live)" --> QP["System: sanitize stage & interests params (ignore invalid values)"]
    QP --> CM["Career Matches (/courses/slug): ranked by interest match then displayOrder"]
    CM --> PR["System: hydrate local saved progress pills per career card"]
    PR -- "Adjusts interest chips" --> CM
    PR -- "Taps career card" --> RV
```

---

## 2. Flow 2 — Option 3 Hybrid Roadmap, Local Progress & Sharing

**Goal:** Let the student inspect the 4-stage journey starting at their current academic level, track skills locally, verify Nigerian statutory & free-resource context, and share a context-preserving link.

```mermaid
flowchart TD
    R0(["Entry: /roadmaps/roadmapSlug"]) --> V{"roadmapSlug valid?"}
    V -- "No" --> RNF["Not Found view with link back to Home"]
    RNF --> HOME(["Return to /"])

    V -- "Yes" --> BR{"from query param matches valid CourseCareerBridge?"}
    BR -- "Yes" --> B1["System: inject Degree Bridge + UNILAG breadcrumb"]
    BR -- "No / omitted" --> B2["System: clean standalone roadmap breadcrumb"]

    B1 --> ST{"localStorage readable & valid v1 JSON?"}
    B2 --> ST
    ST -- "Yes" --> L1["System: load careerpath:v1:progress & strip stale skillIds"]
    ST -- "No / corrupt / blocked" --> L2["System: fallback to empty in-memory session state"]

    L1 --> INIT["System: resolveInitialStage (queryStage -> recommendedStartStage -> first incomplete -> early-undergrad)"]
    L2 --> INIT

    INIT --> VIEW["Hybrid Roadmap View (top 4-stage map + lower 2-col workspace)"]

    VIEW -- "Taps or swipes stage node" --> VIEW
    VIEW -- "Taps optional branch pill" --> BN["Toggle inline 1-line branch explanation"]
    BN --> VIEW

    VIEW -- "Toggles skill checkbox" --> UP["Recalculate stage bar, map status glyph & overall % Done"]
    UP --> SV["Persist via ProgressStorage (Saved on this device cue)"]
    SV --> VIEW

    VIEW -- "Taps Free or Low-cost resource" --> EX(["Open verified https:// link in new tab"])
    VIEW -- "Taps Copy Share Link" --> SH(["Copy URL preserving ?from= & ?stage="])

    VIEW -- "Taps Reset Progress" --> RC{"Confirm reset?"}
    RC -- "Cancel" --> VIEW
    RC -- "Confirm" --> RS["Clear roadmap progress in ProgressStorage"]
    RS --> VIEW
```

---

## 3. Screen & Edge-Case Annotation Matrix

| Route / Screen | Core Content | Query Params | Edge Case / Fallback | Mobile (`360px`) Behavior |
|---|---|---|---|---|
| `/` (`DiscoveryIntake`) | Search input (matches `name`, `aliases`, faculty), optional Stage & Interest chips, faculty-grouped course list (`Live` vs. `Coming Soon`) | None required | Zero-match search shows clear-filter action; zero login gate | Single column, wrapped thumb-friendly filter chips, full-width course cards |
| `/courses/[courseSlug]` (`CareerMatchGrid`) | 3–4 career path cards with `Nigeria Local` / `Remote Ready` tags, `Degree Bridge`, `Matches your interests` badge, saved progress pill | `stage`, `interests` (optional) | Invalid `stage`/`interests` ignored safely; `coming_soon` renders 2–3 clickable `suggestedRoadmapIds`; invalid slug renders recovery view | Stacked single-column cards; horizontally scrollable interest bar if needed |
| `/roadmaps/[roadmapSlug]` (`HybridStageMap` + `StageChecklistWorkspace`) | Top 4-node horizontal map with optional branch pills; lower checklist + `Nigeria & Remote Context` (statutory notes + degree bridge) + `Free Resources` | `from`, `stage` (optional) | Missing/invalid `from` omits Degree Bridge cleanly; blocked/corrupt `localStorage` falls back to in-memory map; stale `skillId`s filtered out | Top 4-stage strip scrolls horizontally with scroll-snap + subtle edge fade; lower workspace stacks checklist above context & resources |

---

## 4. Background System Actions Summary

- **No backend or network calls in v1:** All catalog lookups and rankings run deterministically against pre-rendered static TypeScript modules.
- **Persistence boundary:** All reads/writes go strictly through `ProgressStorage` (`LocalStorageAdapter` in v1) under versioned key `careerpath:v1:progress`, wrapped in `try/catch`.
- **URL sharing contract:** Selecting a stage node updates the shareable URL query (`?from=[courseSlug]&stage=[stageId]`) via shallow replace so copying the browser address bar preserves exact campus context without adding history clutter.
