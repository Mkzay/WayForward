import { describe, expect, it } from "vitest";
import {
  getCareerMatchesForCourse,
  getCourseBySlug,
  getRoadmapContext,
  listFacultiesWithCourses,
  sanitizeInterestsParam,
  sanitizeStageParam,
} from "@/lib/catalog";

describe("catalogService", () => {
  it("groups all 26 courses by faculty when query is empty", () => {
    const groups = listFacultiesWithCourses();
    expect(groups.length).toBe(9);
    const total = groups.reduce((acc, g) => acc + g.courses.length, 0);
    expect(total).toBe(26);
  });

  it("matches legacy and current UNILAG aliases case-insensitively and omits empty faculties", () => {
    const byAlias = listFacultiesWithCourses("employment relations");
    expect(byAlias.length).toBe(1);
    expect(byAlias[0].courses.some((c) => c.slug === "irpm")).toBe(true);

    const byFaculty = listFacultiesWithCourses("engineering");
    expect(byFaculty.length).toBe(1);
    expect(byFaculty[0].courses.length).toBe(3);
  });

  it("resolves live and coming-soon courses by slug and returns null when unknown", () => {
    expect(getCourseBySlug("human-kinetics-health-education")?.status).toBe("live");
    expect(getCourseBySlug("computer-science")?.status).toBe("coming_soon");
    expect(getCourseBySlug("does-not-exist")).toBeNull();
  });

  it("orders career matches by displayOrder with no interests and by match count descending with interests", () => {
    const defaultOrder = getCareerMatchesForCourse("unilag-human-kinetics");
    expect(defaultOrder.length).toBe(4);
    expect(defaultOrder.map((m) => m.bridge.displayOrder)).toEqual([1, 2, 3, 4]);
    expect(defaultOrder.every((m) => m.matchedInterestCount === 0)).toBe(true);

    const ranked = getCareerMatchesForCourse("unilag-human-kinetics", ["media-story"]);
    expect(ranked.length).toBe(4);
    expect(ranked[0].roadmap.slug).toBe("health-content-marketing");
    expect(ranked[0].matchedInterestCount).toBeGreaterThanOrEqual(1);
  });

  it("resolves roadmap context with valid from course and safely ignores invalid from slug", () => {
    const withBridge = getRoadmapContext(
      "public-health-promotion",
      "human-kinetics-health-education"
    );
    expect(withBridge?.course?.slug).toBe("human-kinetics-health-education");
    expect(withBridge?.bridge?.courseId).toBe("unilag-human-kinetics");

    const invalidFrom = getRoadmapContext("public-health-promotion", "unknown-course");
    expect(invalidFrom?.roadmap.slug).toBe("public-health-promotion");
    expect(invalidFrom?.course).toBeNull();
    expect(invalidFrom?.bridge).toBeNull();

    expect(getRoadmapContext("unknown-roadmap")).toBeNull();
  });

  it("sanitizes stage and interests query params safely", () => {
    expect(sanitizeStageParam("siwes-nysc")).toBe("siwes-nysc");
    expect(sanitizeStageParam("bogus-stage")).toBeUndefined();
    expect(sanitizeStageParam(undefined)).toBeUndefined();

    expect(sanitizeInterestsParam("tech-data,bogus,health-wellness,tech-data")).toEqual([
      "tech-data",
      "health-wellness",
    ]);
    expect(sanitizeInterestsParam(undefined)).toEqual([]);
  });
});
