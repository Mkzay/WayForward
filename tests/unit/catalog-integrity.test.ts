import { describe, expect, it } from "vitest";
import { UNIVERSITIES } from "@/data/universities";
import { FACULTIES } from "@/data/faculties";
import { COURSES } from "@/data/courses/unilag";
import { ROADMAPS } from "@/data/roadmaps";
import { BRIDGES } from "@/data/bridges/unilag";
import type { StageId } from "@/data/types";

const EXPECTED_STAGE_ORDER: StageId[] = [
  "early-undergrad",
  "late-undergrad",
  "siwes-nysc",
  "fresh-grad",
];

const EXPECTED_LIVE_SLUGS = [
  "human-kinetics-health-education",
  "microbiology",
  "systems-engineering",
  "irpm",
  "mass-communication",
];

const EXPECTED_ROADMAP_SLUGS = [
  "sports-coaching-conditioning",
  "corporate-wellness-health-ed",
  "public-health-promotion",
  "health-content-marketing",
  "qa-qc-food-pharma",
  "data-analytics",
  "software-engineering",
  "operations-supply-chain",
  "technical-product-management",
  "people-ops-hr-generalist",
  "talent-acquisition-recruiting",
  "ux-writing-content-design",
  "digital-performance-marketing",
  "pr-brand-strategy",
  "product-marketing-growth",
];

describe("catalog integrity", () => {
  it("contains UNILAG and all 9 faculty groups", () => {
    expect(UNIVERSITIES.some((u) => u.id === "unilag")).toBe(true);
    expect(FACULTIES.length).toBe(9);
    const facultyIds = new Set(FACULTIES.map((f) => f.id));
    expect(facultyIds.size).toBe(9);
  });

  it("contains exactly 26 UNILAG courses (5 live, 21 coming soon) with unique slugs", () => {
    expect(COURSES.length).toBe(26);
    expect(COURSES.every((c) => c.universityId === "unilag")).toBe(true);

    const live = COURSES.filter((c) => c.status === "live");
    const comingSoon = COURSES.filter((c) => c.status === "coming_soon");
    expect(live.length).toBe(5);
    expect(comingSoon.length).toBe(21);
    expect(live.map((c) => c.slug).sort()).toEqual([...EXPECTED_LIVE_SLUGS].sort());

    const slugs = new Set(COURSES.map((c) => c.slug));
    expect(slugs.size).toBe(26);

    const facultyIds = new Set(FACULTIES.map((f) => f.id));
    for (const course of COURSES) {
      expect(facultyIds.has(course.facultyId)).toBe(true);
    }
  });

  it("includes legacy/current UNILAG search aliases for IRPM and Mass Communication", () => {
    const irpm = COURSES.find((c) => c.slug === "irpm");
    const massComm = COURSES.find((c) => c.slug === "mass-communication");
    expect(irpm?.aliases?.some((a) => a.toLowerCase().includes("employment relations"))).toBe(true);
    expect(irpm?.aliases?.some((a) => a.toLowerCase().includes("hrm"))).toBe(true);
    expect(
      massComm?.aliases?.some((a) => a.toLowerCase().includes("mass comm"))
    ).toBe(true);
  });

  it("contains 15 valid shared roadmaps with 4 ordered stages and verified https free resources", () => {
    expect(ROADMAPS.length).toBe(15);
    expect(ROADMAPS.map((r) => r.slug).sort()).toEqual([...EXPECTED_ROADMAP_SLUGS].sort());

    const roadmapIds = new Set<string>();
    for (const roadmap of ROADMAPS) {
      expect(roadmapIds.has(roadmap.id)).toBe(false);
      roadmapIds.add(roadmap.id);
      expect(roadmap.stages.length).toBe(4);
      expect(roadmap.stages.map((s) => s.id)).toEqual(EXPECTED_STAGE_ORDER);

      const skillIds = new Set<string>();
      for (const stage of roadmap.stages) {
        expect(stage.skills.length).toBeGreaterThanOrEqual(2);
        expect(stage.skills.length).toBeLessThanOrEqual(4);
        for (const skill of stage.skills) {
          expect(skillIds.has(skill.id)).toBe(false);
          skillIds.add(skill.id);
        }

        expect(stage.optionalBranches.length).toBeGreaterThanOrEqual(1);
        expect(stage.optionalBranches.length).toBeLessThanOrEqual(3);

        expect(stage.resources.length).toBeGreaterThanOrEqual(1);
        expect(stage.resources.some((r) => r.cost === "free")).toBe(true);
        for (const resource of stage.resources) {
          expect(resource.url.startsWith("https://")).toBe(true);
        }
      }
    }
  });

  it("contains 20 bridges (4 per live course) and valid suggested roadmaps for every coming-soon course", () => {
    expect(BRIDGES.length).toBe(20);
    const courseById = new Map(COURSES.map((c) => [c.id, c]));
    const roadmapIds = new Set(ROADMAPS.map((r) => r.id));

    for (const bridge of BRIDGES) {
      expect(courseById.has(bridge.courseId)).toBe(true);
      expect(roadmapIds.has(bridge.roadmapId)).toBe(true);
    }

    for (const course of COURSES) {
      if (course.status === "live") {
        const linked = BRIDGES.filter((b) => b.courseId === course.id);
        expect(linked.length).toBe(4);
      } else {
        const suggested = course.suggestedRoadmapIds ?? [];
        expect(suggested.length).toBeGreaterThanOrEqual(2);
        expect(suggested.length).toBeLessThanOrEqual(3);
        for (const id of suggested) {
          expect(roadmapIds.has(id)).toBe(true);
        }
      }
    }
  });

  it("preserves verified Nigerian statutory and duration guardrails", () => {
    const sports = ROADMAPS.find((r) => r.slug === "sports-coaching-conditioning");
    const hkBridge = BRIDGES.find(
      (b) => b.courseId === "unilag-human-kinetics" && b.roadmapId === sports?.id
    );
    expect(sports?.summary.toLowerCase()).toContain("non-clinical");
    expect(hkBridge?.degreeAngle.toUpperCase()).toContain("MRTB");

    const sysEng = COURSES.find((c) => c.slug === "systems-engineering");
    expect(sysEng?.durationYears).toBe(5);
    const sysText = BRIDGES.filter((b) => b.courseId === sysEng?.id)
      .map((b) => b.degreeAngle)
      .join(" ");
    expect(sysText).toMatch(/COREN|NSE/);

    const irpmText = BRIDGES.filter((b) => b.courseId === "unilag-irpm")
      .map((b) => b.degreeAngle)
      .join(" ");
    expect(irpmText).toContain("CIPM");

    const massCommText = BRIDGES.filter((b) => b.courseId === "unilag-mass-comm")
      .map((b) => b.degreeAngle)
      .join(" ");
    expect(massCommText).toMatch(/NIPR|ARCON/);

    const microText = BRIDGES.filter((b) => b.courseId === "unilag-microbiology")
      .map((b) => b.degreeAngle)
      .join(" ");
    expect(microText).toMatch(/NAFDAC|GMP|HACCP/);
  });
});
