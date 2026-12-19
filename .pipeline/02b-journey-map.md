# Customer Journey Map: First-Time Career Discovery to First Skill Checked

**Actor:** Tunde — 300L UNILAG student studying *Human Kinetics & Health Education*, opening a link shared in his departmental WhatsApp group on an Android phone over mobile data.  
**Scenario:** First-time use — landing from WhatsApp with no account, discovering realistic Nigerian and remote career paths tied to his degree, opening an Option 3 Hybrid Roadmap, checking off a first skill, and sharing the site with a coursemate.  
**Goal:** Find a realistic, lawful career direction for his degree and start tracking concrete skills before graduation and NYSC without signup friction or paywalls.  
**Date:** 2026-12-19  
**Source Artifacts:** [v1 Design Spec](../docs/superpowers/specs/2026-12-19-career-roadmap-v1-design.md) · [Stage 1 Research](./01-research.md)

---

## Journey Phases

1. Land & Orient → 2. Discover Paths → 3. Open Hybrid Map → 4. Take First Action → 5. Return & Share

---

## Full Journey Map

### Phase 1: Land & Orient (`WhatsApp → /`)

**Actions:**
- Taps the shared URL inside a UNILAG departmental WhatsApp group on Android mobile data.
- Searches for his department name or browses courses grouped by faculty.
- Scans optional `Current Stage` (`300L–400L/500L`) and `Interests` filter chips.

**Thoughts:**
- *"Do they actually have my course, or is this just another Computer Science site?"*
- *"Good, it didn't force me to sign up first."*

**Emotions:**
- Skeptical 😕
- Relieved (zero login gate) 🙂

**Pain Points:**
- Signup friction causes immediate bounce on mobile data.
- UNILAG department renames (e.g., *IRPM* vs. *Employment Relations & HRM*, *Mass Communication* under *Communication & Media Studies*) cause search misses if only one label is indexed.

---

### Phase 2: Discover Paths (`/courses/[courseSlug]`)

**Actions:**
- Reviews 4 career cards linked to his degree.
- Taps 1–2 interest chips to rank the best-fitting options.
- Scans `Nigeria Local` / `Remote Ready` badges and reads the 1–2 sentence `Degree Bridge` explaining why his course fits.

**Thoughts:**
- *"I didn't know Corporate Wellness actually connected to my degree."*
- *"Wait—why isn't clinical Physiotherapy listed here? Oh, I need MRTB/B.PT for that."*

**Emotions:**
- Curious 🤔
- Hopeful 😊

**Pain Points:**
- Licensure misconceptions (Human Kinetics graduates assuming they can practice clinical physiotherapy without MRTB/B.PT licensure; IRPM/Systems Engineering/Mass Comm students unsure what CIPM, COREN, NIPR, or ARCON actually require).
- Vague career titles without honest local vs. global/remote framing.
- Friends in queued `coming_soon` courses hit a dead end if no adjacent live paths are offered.

---

### Phase 3: Open Hybrid Map (`/roadmaps/[roadmapSlug]`)

**Actions:**
- Opens his chosen career path on the Option 3 Hybrid View.
- Sees the 4-stage horizontal visual strip (`Foundations → Core Skills → Practical Proof → Market Entry`) auto-focused on `300L–400L`.
- Swipes along the strip on his phone and taps an optional branch pill underneath the active stage.

**Thoughts:**
- *"Nice, it starts right where I actually am instead of telling me to restart from 100L."*
- *"What am I supposed to do during Teaching Practice / SIWES and NYSC?"*

**Emotions:**
- Grounded 🙂
- Mildly overwhelmed on narrow screen 😐

**Pain Points:**
- Horizontal 4-stage maps feel cramped or cut off on `360px` phones without scroll-snap and clear swipe cues.
- Students often don't know how to turn SIWES / Teaching Practice / NYSC PPA & CDS into portfolio proof.

---

### Phase 4: Take First Action (Checklist & Resources)

**Actions:**
- Checks off 1 skill he already covered in coursework.
- Watches the stage progress bar, top map node status glyph, and overall `% Done` pill update immediately.
- Reads the `Nigeria & Remote Context` card and taps a verified `Free` resource link.

**Thoughts:**
- *"I'm already 12% done from what I learned in class."*
- *"Finally, a free course that doesn't ask for a USD card."*

**Emotions:**
- Empowered 😊 *(Aha moment)*
- Suspicious if a link hits a paywall 😞

**Pain Points:**
- Paywalled USD resources break momentum and trust for Nigerian students.
- Without an account, users may wonder whether their checked skills stay saved when they close the tab.

---

### Phase 5: Return & Share (Next week / WhatsApp)

**Actions:**
- Reopens the roadmap on the same phone later in the week to continue his checklist.
- Copies the URL and shares it with a friend in another UNILAG faculty.

**Thoughts:**
- *"Will my progress still be here tomorrow?"*
- *"If I send this link to my friend, will they still see why this path connects to their course?"*

**Emotions:**
- Confident when progress persists 😊
- Friction if shared links lose course context 😕

**Pain Points:**
- Shared roadmap URLs drop the originating course bridge if `?from=[courseSlug]&stage=[stageId]` isn't preserved.
- Coursemates in one of the 21 `coming_soon` UNILAG departments need a clear recovery path rather than a blank placeholder.

---

## Opportunities (Prioritized)

### Opportunity 1: Alias-Aware, Zero-Login Course Search (HIGH IMPACT)
- **Phase:** Phase 1 (Land & Orient)
- **Pain Point:** Students bounce if forced to create an account or if searching legacy/updated UNILAG department names returns zero matches.
- **Evidence:** Stage 1 verified UNILAG naming updates (`IRPM` ↔ `Employment Relations & HRM`; `Mass Communication` under `Faculty of Communication & Media Studies`) via `unilag.edu.ng`.
- **Proposed Solution:** Add `aliases: string[]` to `Course` so instant search on `/` matches legacy names, current names, acronyms, and faculty names with zero login gate.
- **Impact:** HIGH — directly determines whether students reach Phase 2.

### Opportunity 2: Honest Nigerian Licensure & Statutory Guardrails (HIGH IMPACT)
- **Phase:** Phase 2 (Discover Paths) & Phase 3 (Open Hybrid Map)
- **Pain Point:** Students risk pursuing misleading or unlawful tracks when degrees don't match statutory licensure rules or overlook student/exemption pathways.
- **Evidence:** Stage 1 primary-source verification from `mrtb.gov.ng`, `cipmnigeria.org`, `coren.gov.ng`, `nse.org.ng`, `niprng.org.ng`, `advertcouncil.gov.ng`, `nafdac.gov.ng`, `itf.gov.ng`, and `nysc.gov.ng`.
- **Proposed Solution:** Embed factual statutory notes inside `CourseCareerBridge` and Stage 3 (`SIWES / NYSC`) `Nigeria & Remote Context` cards—including an explicit non-clinical/non-MRTB disclaimer for Human Kinetics.
- **Impact:** HIGH — builds real trust and prevents costly career missteps.

### Opportunity 3: Verified "Free / No-USD-Card" Resource Tagging (HIGH IMPACT)
- **Phase:** Phase 4 (Take First Action)
- **Pain Point:** Students hit paywalls or USD payment barriers on recommended courses and abandon the roadmap.
- **Evidence:** Stage 1 curated and verified 30+ free or low-cost `https://` resources (`OpenWHO`, `OpenStax`, `Physiopedia`, `freeCodeCamp`, `Microsoft Learn`, `Kaggle Learn`, `Coursera Financial Aid`, `HubSpot Academy`, `Google Skillshop`, `NN/g`).
- **Proposed Solution:** Enforce a catalog validation rule requiring at least 1 `free` resource per stage, display clear `Free` vs. `Low-cost` badges on every link, and avoid volatile hardcoded Naira/USD fees.
- **Impact:** HIGH — removes the #1 barrier to immediate skill action.

### Opportunity 4: Auto-Focused Stage Entry & Mobile Map Affordance (HIGH IMPACT)
- **Phase:** Phase 3 (Open Hybrid Map)
- **Pain Point:** Starting a 4-stage roadmap mid-degree on a `360px` phone feels cramped and forces students to hunt for what applies to their current level.
- **Evidence:** Stage 1 verified UNILAG 4-year vs. 5-year degree durations, ITF SIWES (3–6 months), and 12-month NYSC timeline; mobile viewport ergonomics are a UX inference to validate after launch.
- **Proposed Solution:** Auto-focus `resolveInitialStage()` on the student's chosen stage, apply horizontal scroll-snap with subtle edge affordance on `<640px` viewports, and stack the active checklist directly below.
- **Impact:** HIGH — drives the Phase 4 "Aha moment" on mobile.

### Opportunity 5: No Dead Ends on Coming-Soon Courses (MEDIUM IMPACT)
- **Phase:** Phase 2 (Discover Paths) & Phase 5 (Return & Share)
- **Pain Point:** Students from queued UNILAG departments hit a blank placeholder and leave immediately.
- **Evidence:** Stage 0 scope includes 21 `coming_soon` courses alongside 5 live starter courses; Stage 1 validated 4 multi-course shared roadmaps useful across faculties.
- **Proposed Solution:** Populate 2–3 relevant `suggestedRoadmapIds` on every `coming_soon` course so students immediately land on live, applicable roadmaps.
- **Impact:** MEDIUM — protects viral WhatsApp sharing across non-starter faculties.

### Opportunity 6: Transparent Local-Save Cue & Context-Preserving Share URLs (MEDIUM IMPACT)
- **Phase:** Phase 4 (Take First Action) & Phase 5 (Return & Share)
- **Pain Point:** Students doubt whether progress persists without an account, and shared links risk dropping course-bridge context.
- **Evidence:** UX retention inference (account auth intentionally deferred in Stage 0 spec).
- **Proposed Solution:** Display a subtle *"Saved on this device"* indicator with a reset option, and preserve `?from=[courseSlug]&stage=[stageId]` in every roadmap URL. Defer cloud sync and custom OG cards to v1.1.
- **Impact:** MEDIUM — improves repeat visits and referral clarity without adding backend complexity.

---

## Next Steps

1. Convert Opportunities 1–6 into a prioritized **Now / Next / Later** action plan in [02a-action-plan.md](./02a-action-plan.md).
2. Proceed to **Stage 3 (`stack-selector`)** to evaluate framework, testing, styling, and static hosting choices.
