export type StageId =
  | "early-undergrad"
  | "late-undergrad"
  | "siwes-nysc"
  | "fresh-grad";

export type InterestId =
  | "health-wellness"
  | "people-org"
  | "tech-data"
  | "media-story"
  | "business-ops"
  | "systems-building";

export type MarketTag = "nigeria_local" | "remote_ready";
export type StageStatus = "not_started" | "in_progress" | "done";

export interface University {
  id: string;
  name: string;
  shortName: string;
  location: string;
}

export interface Faculty {
  id: string;
  name: string;
}

export interface Course {
  id: string;
  slug: string;
  name: string;
  universityId: string;
  facultyId: string;
  degreeLabel: string;
  durationYears: number;
  status: "live" | "coming_soon";
  summary: string;
  aliases?: string[];
  suggestedRoadmapIds?: string[];
}

export interface OptionalBranch {
  id: string;
  label: string;
  note: string;
}

export interface SkillItem {
  id: string;
  label: string;
  note: string;
}

export interface ResourceLink {
  title: string;
  url: string;
  cost: "free" | "low_cost";
  type: "guide" | "course" | "community" | "cert";
}

export interface RoadmapStage {
  id: StageId;
  levelLabel: string;
  title: string;
  skills: SkillItem[];
  optionalBranches: OptionalBranch[];
  nigeriaRemoteNote: string;
  marketHighlights: string[];
  resources: ResourceLink[];
}

export interface CareerRoadmap {
  id: string;
  slug: string;
  title: string;
  summary: string;
  marketTags: MarketTag[];
  interestTags: InterestId[];
  stages: [RoadmapStage, RoadmapStage, RoadmapStage, RoadmapStage];
}

export interface CourseCareerBridge {
  courseId: string;
  roadmapId: string;
  displayOrder: number;
  degreeAngle: string;
  matchInterests: InterestId[];
  recommendedStartStage: StageId;
}

export const STAGE_LABELS: Record<StageId, string> = {
  "early-undergrad": "100L–200L",
  "late-undergrad": "300L–400L/500L",
  "siwes-nysc": "SIWES / NYSC",
  "fresh-grad": "Fresh Grad",
};

export const INTEREST_LABELS: Record<InterestId, string> = {
  "health-wellness": "Health & Wellness",
  "people-org": "People & Organizations",
  "tech-data": "Tech & Data",
  "media-story": "Media & Storytelling",
  "business-ops": "Business & Operations",
  "systems-building": "Systems & Building",
};
