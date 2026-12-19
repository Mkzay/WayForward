import { BRIDGES } from "@/data/bridges/unilag";
import { COURSES } from "@/data/courses/unilag";
import { FACULTIES } from "@/data/faculties";
import { ROADMAPS } from "@/data/roadmaps";
import {
  INTEREST_LABELS,
  STAGE_LABELS,
  type CareerRoadmap,
  type Course,
  type CourseCareerBridge,
  type Faculty,
  type InterestId,
  type StageId,
} from "@/data/types";

const VALID_STAGES = new Set<StageId>(Object.keys(STAGE_LABELS) as StageId[]);
const VALID_INTERESTS = new Set<InterestId>(
  Object.keys(INTEREST_LABELS) as InterestId[]
);

const facultyById = new Map<string, Faculty>(FACULTIES.map((f) => [f.id, f]));
const courseById = new Map<string, Course>(COURSES.map((c) => [c.id, c]));
const courseBySlug = new Map<string, Course>(COURSES.map((c) => [c.slug, c]));
const roadmapById = new Map<string, CareerRoadmap>(
  ROADMAPS.map((r) => [r.id, r])
);
const roadmapBySlug = new Map<string, CareerRoadmap>(
  ROADMAPS.map((r) => [r.slug, r])
);

export interface FacultyWithCourses {
  faculty: Faculty;
  courses: Course[];
}

export interface CareerMatch {
  roadmap: CareerRoadmap;
  bridge: CourseCareerBridge;
  matchedInterestCount: number;
}

export interface RoadmapContext {
  roadmap: CareerRoadmap;
  course: Course | null;
  bridge: CourseCareerBridge | null;
  faculty: Faculty | null;
}

export function listFacultiesWithCourses(query?: string): FacultyWithCourses[] {
  const normalized = query?.trim().toLowerCase() ?? "";

  const grouped: FacultyWithCourses[] = [];
  for (const faculty of FACULTIES) {
    const facultyMatches =
      normalized.length > 0 && faculty.name.toLowerCase().includes(normalized);

    const courses = COURSES.filter((course) => {
      if (course.facultyId !== faculty.id) return false;
      if (!normalized || facultyMatches) return true;
      if (course.name.toLowerCase().includes(normalized)) return true;
      if (course.slug.toLowerCase().includes(normalized)) return true;
      return (course.aliases ?? []).some((alias) =>
        alias.toLowerCase().includes(normalized)
      );
    });

    if (courses.length > 0) {
      grouped.push({ faculty, courses });
    }
  }

  return grouped;
}

export function getFacultyById(facultyId: string): Faculty | null {
  return facultyById.get(facultyId) ?? null;
}

export function getCourseBySlug(slug: string): Course | null {
  return courseBySlug.get(slug) ?? null;
}

export function getCourseById(id: string): Course | null {
  return courseById.get(id) ?? null;
}

export function getRoadmapById(id: string): CareerRoadmap | null {
  return roadmapById.get(id) ?? null;
}

export function getSuggestedRoadmapsForCourse(course: Course): CareerRoadmap[] {
  const ids = course.suggestedRoadmapIds ?? [];
  const results: CareerRoadmap[] = [];
  for (const id of ids) {
    const roadmap = roadmapById.get(id);
    if (roadmap) results.push(roadmap);
  }
  return results;
}

export function getCareerMatchesForCourse(
  courseId: string,
  selectedInterests: InterestId[] = []
): CareerMatch[] {
  const interestSet = new Set<InterestId>(selectedInterests);
  const matches: CareerMatch[] = [];

  for (const bridge of BRIDGES) {
    if (bridge.courseId !== courseId) continue;
    const roadmap = roadmapById.get(bridge.roadmapId);
    if (!roadmap) continue;

    let matchedInterestCount = 0;
    if (interestSet.size > 0) {
      for (const interest of bridge.matchInterests) {
        if (interestSet.has(interest)) matchedInterestCount += 1;
      }
    }

    matches.push({ roadmap, bridge, matchedInterestCount });
  }

  matches.sort((a, b) => {
    if (b.matchedInterestCount !== a.matchedInterestCount) {
      return b.matchedInterestCount - a.matchedInterestCount;
    }
    return a.bridge.displayOrder - b.bridge.displayOrder;
  });

  return matches;
}

export function getRoadmapContext(
  roadmapSlug: string,
  fromCourseSlug?: string
): RoadmapContext | null {
  const roadmap = roadmapBySlug.get(roadmapSlug);
  if (!roadmap) return null;

  if (!fromCourseSlug) {
    return { roadmap, course: null, bridge: null, faculty: null };
  }

  const course = courseBySlug.get(fromCourseSlug);
  if (!course) {
    return { roadmap, course: null, bridge: null, faculty: null };
  }

  const bridge =
    BRIDGES.find(
      (b) => b.courseId === course.id && b.roadmapId === roadmap.id
    ) ?? null;

  if (!bridge) {
    return { roadmap, course: null, bridge: null, faculty: null };
  }

  return {
    roadmap,
    course,
    bridge,
    faculty: facultyById.get(course.facultyId) ?? null,
  };
}

export function sanitizeStageParam(raw?: string | string[]): StageId | undefined {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) return undefined;
  return VALID_STAGES.has(value as StageId) ? (value as StageId) : undefined;
}

export function sanitizeInterestsParam(
  raw?: string | string[]
): InterestId[] {
  const joined = Array.isArray(raw) ? raw.join(",") : raw ?? "";
  if (!joined.trim()) return [];

  const seen = new Set<InterestId>();
  for (const token of joined.split(",")) {
    const cleaned = token.trim() as InterestId;
    if (VALID_INTERESTS.has(cleaned)) {
      seen.add(cleaned);
    }
  }
  return Array.from(seen);
}

export function getAllSkillIdsForRoadmap(roadmap: CareerRoadmap): Set<string> {
  const ids = new Set<string>();
  for (const stage of roadmap.stages) {
    for (const skill of stage.skills) {
      ids.add(skill.id);
    }
  }
  return ids;
}
