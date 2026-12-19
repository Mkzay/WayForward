"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, CheckCircle2, Sparkles } from "lucide-react";
import {
  INTEREST_LABELS,
  STAGE_LABELS,
  type CareerRoadmap,
  type CourseCareerBridge,
  type InterestId,
} from "@/data/types";
import {
  getAllSkillIdsForRoadmap,
  sanitizeInterestsParam,
  sanitizeStageParam,
} from "@/lib/catalog";
import { MarketBadges } from "./MarketBadges";
import { computeRoadmapProgress } from "@/lib/progress";
import { getBrowserProgressStorage } from "@/lib/storage";

export interface SerializedCareerMatch {
  roadmap: CareerRoadmap;
  bridge: CourseCareerBridge;
}

interface CareerMatchGridProps {
  courseSlug: string;
  matches: SerializedCareerMatch[];
}

const INTEREST_KEYS = Object.keys(INTEREST_LABELS) as InterestId[];

export function CareerMatchGrid({
  courseSlug,
  matches,
}: CareerMatchGridProps) {
  const searchParams = useSearchParams();
  const initialStage = sanitizeStageParam(
    searchParams.get("stage") ?? undefined
  );
  const queryInterestsRaw = searchParams.get("interests") ?? undefined;
  const [selectedInterests, setSelectedInterests] = useState<InterestId[]>(() =>
    sanitizeInterestsParam(queryInterestsRaw)
  );
  const [progressMap, setProgressMap] = useState<
    Record<string, { completed: number; total: number; percent: number }>
  >({});

  useEffect(() => {
    setSelectedInterests(sanitizeInterestsParam(queryInterestsRaw));
  }, [queryInterestsRaw]);

  useEffect(() => {
    const storage = getBrowserProgressStorage();
    const next: Record<
      string,
      { completed: number; total: number; percent: number }
    > = {};
    for (const { roadmap } of matches) {
      const validIds = getAllSkillIdsForRoadmap(roadmap);
      const checked = storage.getCheckedSkillIds(roadmap.id, validIds);
      const summary = computeRoadmapProgress(roadmap, checked);
      next[roadmap.id] = {
        completed: summary.completed,
        total: summary.total,
        percent: summary.percent,
      };
    }
    setProgressMap(next);
  }, [matches]);

  const toggleInterest = (id: InterestId) => {
    const next = selectedInterests.includes(id)
      ? selectedInterests.filter((item) => item !== id)
      : [...selectedInterests, id];
    setSelectedInterests(next);

    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (next.length > 0) url.searchParams.set("interests", next.join(","));
      else url.searchParams.delete("interests");
      window.history.replaceState(null, "", url.toString());
    }
  };

  const rankedMatches = useMemo(() => {
    const interestSet = new Set(selectedInterests);
    return matches
      .map((item) => {
        let matchCount = 0;
        if (interestSet.size > 0) {
          for (const tag of item.bridge.matchInterests) {
            if (interestSet.has(tag)) matchCount += 1;
          }
        }
        return { ...item, matchCount };
      })
      .sort((a, b) => {
        if (b.matchCount !== a.matchCount) return b.matchCount - a.matchCount;
        return a.bridge.displayOrder - b.bridge.displayOrder;
      });
  }, [matches, selectedInterests]);

  const buildRoadmapHref = (roadmapSlug: string) => {
    const params = new URLSearchParams();
    params.set("from", courseSlug);
    if (initialStage) params.set("stage", initialStage);
    return `/roadmaps/${roadmapSlug}?${params.toString()}`;
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium text-[var(--ink-muted)]">
            Filter or rank by interest
          </p>
          {initialStage ? (
            <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-primary)]">
              Starting at {STAGE_LABELS[initialStage]}
            </span>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2">
          {INTEREST_KEYS.map((interestId) => {
            const active = selectedInterests.includes(interestId);
            return (
              <button
                key={interestId}
                type="button"
                aria-pressed={active}
                onClick={() => toggleInterest(interestId)}
                className={`press-feedback inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  active
                    ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                    : "border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {active ? (
                  <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                ) : null}
                {INTEREST_LABELS[interestId]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {rankedMatches.map(({ roadmap, bridge, matchCount }, idx) => {
          const saved = progressMap[roadmap.id];
          const hasProgress = saved && saved.completed > 0;
          const rankLabel = String(idx + 1).padStart(2, "0");
          return (
            <Link
              key={roadmap.id}
              href={buildRoadmapHref(roadmap.slug)}
              className="hover-nudge flex h-full flex-col justify-between rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 transition-colors duration-150 hover:border-[var(--accent-primary)] sm:p-6"
            >
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-sm font-bold text-[var(--accent-primary)] tabular-nums">
                      {rankLabel}
                    </span>
                    <MarketBadges tags={roadmap.marketTags} />
                  </div>
                  {matchCount >= 1 ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-primary)]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Matches your interests
                    </span>
                  ) : null}
                </div>

                <div>
                  <h2 className="font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-[var(--ink-primary)]">
                    {roadmap.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {roadmap.summary}
                  </p>
                </div>

                <div className="rounded-lg bg-[var(--bg-band)]/70 px-3.5 py-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <span className="font-semibold text-[var(--ink-primary)]">
                    Degree bridge:{" "}
                  </span>
                  {bridge.degreeAngle}
                </div>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-[var(--border-default)] pt-3.5">
                {hasProgress ? (
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                    <div
                      className="progress-fill h-full w-full rounded-full bg-[var(--status-done)]"
                      style={{ transform: `scaleX(${saved.percent / 100})` }}
                    />
                  </div>
                ) : null}
                <div className="flex items-center justify-between text-xs">
                  {hasProgress ? (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--status-done)] tabular-nums">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {saved.completed}/{saved.total} skills done ({saved.percent}%)
                    </span>
                  ) : (
                    <span className="text-[var(--ink-muted)] tabular-nums">
                      4 stages · Free resources
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)]">
                    Open roadmap
                    <ArrowRight
                      className="hover-nudge-icon h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
