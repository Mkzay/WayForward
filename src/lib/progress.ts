import type {
  CareerRoadmap,
  CourseCareerBridge,
  RoadmapStage,
  StageId,
  StageStatus,
} from "@/data/types";

export interface StageProgress {
  completed: number;
  total: number;
  status: StageStatus;
}

export interface StageSummary extends StageProgress {
  id: StageId;
  levelLabel: string;
  title: string;
}

export interface RoadmapProgress {
  completed: number;
  total: number;
  percent: number;
  stageSummaries: StageSummary[];
}

export function computeStageProgress(
  stage: RoadmapStage,
  checkedIds: ReadonlySet<string>
): StageProgress {
  const total = stage.skills.length;
  let completed = 0;
  for (const skill of stage.skills) {
    if (checkedIds.has(skill.id)) completed += 1;
  }

  let status: StageStatus = "not_started";
  if (total > 0 && completed === total) {
    status = "done";
  } else if (completed > 0) {
    status = "in_progress";
  }

  return { completed, total, status };
}

export function computeRoadmapProgress(
  roadmap: CareerRoadmap,
  checkedIds: ReadonlySet<string>
): RoadmapProgress {
  let completed = 0;
  let total = 0;
  const stageSummaries: StageSummary[] = [];

  for (const stage of roadmap.stages) {
    const summary = computeStageProgress(stage, checkedIds);
    completed += summary.completed;
    total += summary.total;
    stageSummaries.push({
      id: stage.id,
      levelLabel: stage.levelLabel,
      title: stage.title,
      ...summary,
    });
  }

  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { completed, total, percent, stageSummaries };
}

export function resolveInitialStage(
  roadmap: CareerRoadmap,
  checkedIds: ReadonlySet<string>,
  queryStage?: StageId,
  bridge?: CourseCareerBridge | null
): StageId {
  if (queryStage && roadmap.stages.some((s) => s.id === queryStage)) {
    return queryStage;
  }
  if (
    bridge?.recommendedStartStage &&
    roadmap.stages.some((s) => s.id === bridge.recommendedStartStage)
  ) {
    return bridge.recommendedStartStage;
  }
  for (const stage of roadmap.stages) {
    if (computeStageProgress(stage, checkedIds).status !== "done") {
      return stage.id;
    }
  }
  return "early-undergrad";
}
