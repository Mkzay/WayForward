import { describe, expect, it } from "vitest";
import {
  computeRoadmapProgress,
  computeStageProgress,
  resolveInitialStage,
} from "@/lib/progress";
import { ROADMAPS } from "@/data/roadmaps";
import { BRIDGES } from "@/data/bridges/unilag";

const sampleRoadmap = ROADMAPS.find((r) => r.slug === "data-analytics")!;

describe("progressService", () => {
  it("computes stage status transitions from not_started to in_progress to done", () => {
    const stage = sampleRoadmap.stages[0];
    expect(computeStageProgress(stage, new Set())).toEqual({
      completed: 0,
      total: stage.skills.length,
      status: "not_started",
    });

    const partial = new Set([stage.skills[0].id]);
    expect(computeStageProgress(stage, partial).status).toBe("in_progress");

    const all = new Set(stage.skills.map((s) => s.id));
    expect(computeStageProgress(stage, all)).toEqual({
      completed: stage.skills.length,
      total: stage.skills.length,
      status: "done",
    });
  });

  it("computes rounded overall roadmap percentage and stage summaries", () => {
    const totalSkills = sampleRoadmap.stages.reduce((acc, s) => acc + s.skills.length, 0);
    const checked = new Set([sampleRoadmap.stages[0].skills[0].id]);
    const progress = computeRoadmapProgress(sampleRoadmap, checked);
    expect(progress.completed).toBe(1);
    expect(progress.total).toBe(totalSkills);
    expect(progress.percent).toBe(Math.round((1 / totalSkills) * 100));
    expect(progress.stageSummaries.length).toBe(4);
  });

  it("resolves initial stage using priority: queryStage -> bridge -> first incomplete -> early-undergrad", () => {
    const bridge = BRIDGES.find((b) => b.roadmapId === sampleRoadmap.id)!;

    expect(
      resolveInitialStage(sampleRoadmap, new Set(), "fresh-grad", bridge)
    ).toBe("fresh-grad");

    expect(
      resolveInitialStage(sampleRoadmap, new Set(), undefined, bridge)
    ).toBe(bridge.recommendedStartStage);

    const firstDone = new Set(sampleRoadmap.stages[0].skills.map((s) => s.id));
    expect(
      resolveInitialStage(sampleRoadmap, firstDone, undefined, undefined)
    ).toBe("late-undergrad");

    const allDone = new Set(
      sampleRoadmap.stages.flatMap((s) => s.skills.map((sk) => sk.id))
    );
    expect(
      resolveInitialStage(sampleRoadmap, allDone, undefined, undefined)
    ).toBe("early-undergrad");
  });
});
