# Career Roadmap for Students (Nigeria / UNILAG) — v1 Design Spec

**Date:** 2026-12-19  
**Project:** Career Roadmap for Students (`Career Path`)  
**Status:** Draft for Intake Sign-Off (Stage 0)  
**ShipYard Project ID:** `40b3c98f-20b5-4fe7-a288-d8c9c754fecd`

---

## 1. Problem Statement & Goal

Many Nigerian university students enroll in and complete degree programs (such as Human Kinetics & Health Education, Microbiology, or Sociology) without a clear map of what careers exist for their degree—either locally in Nigeria or remotely/globally—or what concrete skills to build at each stage of school.

**v1 Goal:** Give Nigerian university students (anchored on the University of Lagos catalog) a fast, zero-login web experience that connects **what they study + their current stage + their interests** to **realistic Nigerian and remote career paths**, and opens a clear, actionable **Hybrid View roadmap** (`roadmap.sh`-inspired visual stage map + structured skill checklist) they can track locally.

---

## 2. Target Audience & Scope

### 2.1 Target Users
- Nigerian undergraduate students (100L–500L), SIWES/IT students, NYSC corps members, and fresh graduates.
- Mobile-first reality: many students browse on smartphones over mobile data, so payloads must be lightweight and interactions thumb-friendly while remaining spacious on desktop.

### 2.2 UNILAG Anchor Catalog (26 Courses Total)
v1 ships with **5 fully authored starter courses** across 5 UNILAG faculties and **21 queued (`coming_soon`) courses** across the remaining faculties so the university structure is complete from day one and scales smoothly without schema changes.

**Live Starter Courses (5):**
1. **Human Kinetics & Health Education** (`human-kinetics-health-education`) — *Faculty of Education*
2. **Microbiology** (`microbiology`) — *Faculty of Science*
3. **Systems Engineering** (`systems-engineering`) — *Faculty of Engineering*
4. **Industrial Relations & Personnel Management (IRPM)** (`irpm`) — *Faculty of Management Sciences*
5. **Mass Communication** (`mass-communication`) — *Faculty of Communication & Media Studies*

**Queued Coming-Soon Courses (21):**
- *Faculty of Education:* Business Education, Educational Administration (2)
- *Faculty of Science:* Computer Science, Biochemistry (2)
- *Faculty of Engineering:* Mechanical Engineering, Electrical & Electronics Engineering (2)
- *Faculty of Management Sciences:* Accounting, Business Administration (2)
- *Faculty of Social Sciences:* Economics, Psychology, Sociology (3)
- *Faculty of Arts:* English, Creative Arts, History & Strategic Studies (3)
- *Faculty of Environmental Sciences:* Architecture, Estate Management, Quantity Surveying (3)
- *College of Medicine / Health:* Physiology, Pharmacology, Nursing Science (3)
- *Faculty of Law:* Law (1)

### 2.3 Explicit v1 Non-Goals (YAGNI)
- No user accounts, login, sign-up, or cloud sync (local persistence only, behind a swappable storage interface).
- No backend database, server API, or admin CMS.
- No runtime AI/LLM career generation.
- No live job board scraping or runtime third-party API calls.
- Tech stack choices are intentionally excluded here and decided in **Stage 3 (`stack-selector`)**. Deep Nigerian market, certification, and free-resource verification for the 5 starter courses happens in **Stage 1 (`research`)**.

---

## 3. Core User Journey & UI Layout (Option 3: Hybrid View)

### 3.1 Three-Screen Flow

1. **Home / Discovery Intake (`/`)**
   - Student selects their **UNILAG Course** via instant search or faculty-grouped browser (live courses clearly distinguished from `Coming Soon` courses).
   - Optional quick selectors (never mandatory gates):
     - **Current Stage:** `100L–200L` (`early-undergrad`), `300L–400L/500L` (`late-undergrad`), `SIWES / NYSC` (`siwes-nysc`), `Fresh Grad` (`fresh-grad`).
     - **Interests (multi-select):** `Health & Wellness` (`health-wellness`), `People & Organizations` (`people-org`), `Tech & Data` (`tech-data`), `Media & Storytelling` (`media-story`), `Business & Operations` (`business-ops`), `Systems & Building` (`systems-building`).
   - Selecting any live course navigates directly to its Career Matches page with any selected stage/interests preserved in the URL.

2. **Course → Career Matches (`/courses/[courseSlug]?stage=...&interests=...`)**
   - Shows **3–4 realistic career paths** connected to that course via `CourseCareerBridge`.
   - **Ranking rule:** If no interests are selected, order by curated `displayOrder` ascending. If 1+ interests are selected, sort descending by count of matching interest tags, breaking ties by `displayOrder` ascending. All paths for the course remain visible; cards with `>= 1` matching interest show a `Matches your interests` badge.
   - Each career card displays:
     - Path title + concise summary
     - Market tags (`Nigeria Local`, `Remote Ready`)
     - **Degree Bridge** (1–2 sentences explaining why this specific UNILAG course translates into this career)
     - Saved local progress indicator (e.g., `3/9 skills done` if already started)
   - **Coming-Soon Course State:** Navigating to a `coming_soon` course renders a clear status panel explaining the course is queued for authoring, alongside 2–3 clickable `suggestedRoadmapIds` from the live library so the student leaves with immediate value.

3. **Hybrid Career Roadmap View (`/roadmaps/[roadmapSlug]?from=[courseSlug]&stage=[stageId]`)**
   - **Top Bar:** `CareerPath` wordmark, breadcrumb (`UNILAG · [Course] → [Career Path]` when `from` is valid, or `Roadmaps → [Career Path]` when opened standalone), `Nigeria Local` / `Remote Ready` tags, and overall completion badge (`X% Done`).
   - **Upper Visual Path Strip (~35% height on desktop, subtle dot-grid surface):**
     - Compact horizontal 4-node connected map (`Foundations` → `Core Skills` → `Practical Proof` → `Market Entry`), showing live status glyph per stage (`○ Not Started`, `● In Progress`, `✓ Done`).
     - Clicking any stage node selects it and updates the lower workspace immediately.
     - Directly beneath the active stage node, render **1–3 dashed Optional Branch pills** representing adjacent specialization skills for that stage (clicking a pill displays its 1-line explanation inline).
     - On mobile (`<640px`), the 4-node strip scrolls horizontally with scroll-snap while keeping the active node visible.
   - **Lower Workspace (~65% height on desktop; stacked single column on mobile):**
     - **Left column (~60%):** Active stage header, stage progress bar (`X of Y skills completed`), and interactive skill checklist rows. Each row supports checking/unchecking (immediately updating stage progress, top map status glyph, and overall `% Done`) plus a brief `note` explaining what good looks like.
     - **Right column (~40%):** Two stacked cards:
       1. **`Nigeria & Remote Context`** — surfaces the stage's local + global reality note, market highlight chips (e.g., Lagos clinics/HMOs, remote freelance/roles, NYSC/SIWES leverage), and—when opened via `?from=[courseSlug]`—the specific `CourseCareerBridge.degreeAngle` callout.
       2. **`Free Resources`** — 1–4 verified free or low-cost links opening in a new tab with explicit cost badge (`Free` / `Low-cost`).
   - **Initial Active Stage Selection Rule:**
     1. Valid `stage` URL query param, if provided;
     2. Else `bridge.recommendedStartStage` when navigated with a valid `from` course + matching stage;
     3. Else first non-completed stage (or `early-undergrad` if none started or all complete).

### 3.2 Visual Design Direction (Approved in Option 3 Mockup)
- Editorial-clean light UI: warm off-white page canvas (`#FAF9F6`), crisp white cards (`#FFFFFF`), subtle borders (`#E5E7EB`), deep slate text (`#0F172A`), muted slate secondary text (`#64748B`), forest-emerald primary accent (`#0F766E` / `#15803D`), warm amber (`#D97706`) for in-progress states, and a subtle dot-grid surface behind the top horizontal stage map.
- Clean geometric sans-serif typography, generous whitespace, high contrast, and zero account/login clutter in v1.

---

## 4. Architecture & Data Model (Approach A: Shared Roadmap Library)

### 4.1 Typed Content Graph

```ts
type StageId = "early-undergrad" | "late-undergrad" | "siwes-nysc" | "fresh-grad";
type InterestId =
  | "health-wellness"
  | "people-org"
  | "tech-data"
  | "media-story"
  | "business-ops"
  | "systems-building";
type MarketTag = "nigeria_local" | "remote_ready";
type StageStatus = "not_started" | "in_progress" | "done";

interface Faculty {
  id: string;
  name: string;
}

interface Course {
  id: string;
  slug: string;
  name: string;
  facultyId: string;
  status: "live" | "coming_soon";
  summary: string;
  suggestedRoadmapIds?: string[]; // used by coming_soon courses
}

interface OptionalBranch {
  id: string;
  label: string;
  note: string;
}

interface SkillItem {
  id: string; // globally unique within roadmap
  label: string;
  note: string;
}

interface ResourceLink {
  title: string;
  url: string; // must start with https://
  cost: "free" | "low_cost";
  type: "guide" | "course" | "community" | "cert";
}

interface RoadmapStage {
  id: StageId;
  levelLabel: string; // e.g., "100L–200L", "300L–400L", "SIWES / NYSC", "Grad"
  title: string; // Foundations | Core Skills | Practical Proof | Market Entry
  skills: SkillItem[]; // 2–4 items per stage
  optionalBranches: OptionalBranch[]; // 1–3 items per stage
  nigeriaRemoteNote: string;
  marketHighlights: string[]; // 2–3 concise pills
  resources: ResourceLink[]; // 1–4 verified links
}

interface CareerRoadmap {
  id: string;
  slug: string;
  title: string;
  summary: string;
  marketTags: MarketTag[];
  interestTags: InterestId[];
  stages: [RoadmapStage, RoadmapStage, RoadmapStage, RoadmapStage];
}

interface CourseCareerBridge {
  courseId: string;
  roadmapId: string;
  displayOrder: number;
  degreeAngle: string; // why this course leads to this career
  matchInterests: InterestId[];
  recommendedStartStage: StageId;
}
```

**Why Shared Roadmaps + Bridges:** Our 5 starter courses map to roughly **14–16 shared `CareerRoadmap` definitions** (each course exposes 3–4 bridges; overlapping paths like Data Analytics, People Ops, or Public Health are authored once and contextualized per degree). Adding the remaining 21 UNILAG courses later requires mostly new `CourseCareerBridge` records plus only genuinely distinct new roadmaps.

### 4.2 Pure Domain Services & Storage Boundary

Each module has a single responsibility and zero framework coupling so it can be unit-tested in isolation:

1. **`catalogService`**
   - `listFacultiesWithCourses(query?: string)` — groups courses by faculty and supports case-insensitive substring search by course name or faculty name.
   - `getCourseBySlug(slug: string)` — resolves a course or returns `null`.
   - `getCareerMatchesForCourse(courseId: string, selectedInterests?: InterestId[])` — joins `CourseCareerBridge` + `CareerRoadmap` and applies the deterministic interest-match + `displayOrder` ranking.
   - `getRoadmapContext(roadmapSlug: string, fromCourseSlug?: string)` — returns the roadmap plus optional matching `Course` and `CourseCareerBridge` (safely ignoring invalid `fromCourseSlug`).
2. **`progressService`**
   - `computeStageProgress(stage: RoadmapStage, checkedIds: ReadonlySet<string>)` → `{ completed, total, status: StageStatus }`.
   - `computeRoadmapProgress(roadmap: CareerRoadmap, checkedIds: ReadonlySet<string>)` → `{ completed, total, percent, stageSummaries }`.
   - `resolveInitialStage(roadmap, checkedIds, queryStage?, bridge?)` → `StageId`.
3. **`ProgressStorage` interface & `LocalStorageAdapter`**
   - Interface: `getCheckedSkillIds(roadmapId)`, `toggleSkill(roadmapId, skillId)`, `resetRoadmap(roadmapId)`, `getAllProgress()`.
   - Storage key: `careerpath:v1:progress` with versioned payload `{ version: 1, checkedByRoadmap: Record<string, string[]>, updatedAt: string }`.
   - Decoupled from UI so a future cloud/auth adapter can replace `LocalStorageAdapter` without rewriting screens.

### 4.3 UI Module Boundaries
- `DiscoveryIntake` — search input, faculty-grouped course selector, optional stage & interest chips.
- `CareerMatchGrid` — ranked career cards showing market badges, degree bridge, interest match badge, and saved progress pill.
- `HybridStageMap` — top horizontal 4-stage visual strip + active stage's dashed optional branch pills.
- `StageChecklistWorkspace` — active stage progress bar, skill checkboxes, `Nigeria & Remote Context` card, and `Free Resources` card.

---

## 5. Error Handling & Edge Cases

- **Catalog schema integrity (build/test gate):** Automated validation checks that every `Course.facultyId`, `Course.suggestedRoadmapIds`, `CourseCareerBridge.courseId`, and `CourseCareerBridge.roadmapId` resolves; all slugs are unique; all live courses have 3–4 bridges; every roadmap has exactly 4 stages with `>= 2` skills each and `https://` resource URLs.
- **Storage resilience:** `LocalStorageAdapter` wraps all `window.localStorage` reads/writes in `try/catch`, rejects malformed JSON or mismatched `version` payloads cleanly by resetting to empty state, filters out stale `skillId`s that no longer exist in the roadmap, and falls back to an in-memory map when private browsing blocks storage.
- **Query parameter & route safety:** Unknown `stage` or `interests` query params are ignored gracefully; unknown `courseSlug` or `roadmapSlug` routes display a clean not-found view with a direct link back to `/`.
- **Standalone roadmap sharing:** Opening `/roadmaps/[roadmapSlug]` without `?from=...` omits the course-specific bridge banner cleanly without breaking layout or navigation.

---

## 6. Verification Plan

1. **Catalog Integrity Tests:** Assert 5 live courses, 21 coming-soon courses, zero dangling foreign keys, unique slugs, valid `https://` links, and 4 populated stages per roadmap.
2. **Domain & Persistence Unit Tests (TDD):**
   - `catalogService`: search filtering, interest-match ranking, tie-breaking by `displayOrder`, invalid slug/query fallback.
   - `progressService`: stage status transitions (`not_started` → `in_progress` → `done`), percentage rounding, and initial stage resolution priority.
   - `LocalStorageAdapter`: toggle persistence, reset, corrupted JSON recovery, stale skill ID filtering, and blocked-storage fallback.
3. **End-to-End UI Flow Tests:**
   - Discovery intake (course + stage + interests) → Career matches ranking → Hybrid View opening on the expected stage.
   - Clicking top map stages switches checklist + optional branches; toggling checkboxes updates top map glyph, stage bar, overall `% Done`, and persists across page reload.
   - Coming-soon course displays queued notice and working suggested roadmap links.
   - Responsive check at `360px` mobile width (no horizontal overflow on body; swipeable top map strip; stacked lower workspace).

---

## 7. Next Pipeline Stages

Once this spec is approved:
1. Advance `.pipeline/state.json` from `intake` → `research` (Stage 1: verify Nigerian market realities, SIWES/NYSC paths, realistic roles, and free resources for the 5 UNILAG starter courses from primary sources).
2. Stage 2: Journey mapping (`customer-journey-mapping-workshop`) & prioritized pain-point action plan (`pain-point-action-plan`).
3. Stage 3: Tech stack selection (`stack-selector`).
4. Stage 4: Screen-level user flow diagram (`user-flow-diagram`).
5. Stage 5–6: UI design (`impeccable`) + TDD implementation.
