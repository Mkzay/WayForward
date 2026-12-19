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
    <div className="space-y-8">
      <div className="space-y-2.5 border border-[var(--rule-ink)]/25 bg-[var(--bg-surface)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.04em] text-[var(--ink-muted)]">
            Filter or rank by interest
          </p>
          {initialStage ? (
            <span className="font-mono-tech border border-[var(--bg-obsidian)] bg-[var(--bg-obsidian)] px-2.5 py-0.5 text-[11px] uppercase tracking-[0.04em] text-[var(--signal-mint)]">
              Starting at {STAGE_LABELS[initialStage]}
            </span>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {INTEREST_KEYS.map((interestId) => {
            const active = selectedInterests.includes(interestId);
            return (
              <button
                key={interestId}
                type="button"
                aria-pressed={active}
                onClick={() => toggleInterest(interestId)}
                className={`press-feedback inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                  active
                    ? "border-[var(--bg-obsidian)] bg-[var(--bg-obsidian)] text-[var(--ink-inv)]"
                    : "border-[var(--rule-light)] bg-[var(--bg-white)] text-[var(--ink-secondary)] hover:border-[var(--rule-ink)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {active ? (
                  <span className="inline-flex h-3 w-3 items-center justify-center bg-[var(--signal-amber)] text-[var(--bg-obsidian)]">
                    <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                ) : null}
                {INTEREST_LABELS[interestId]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid border-l border-t border-[var(--rule-ink)] md:grid-cols-2">
        {rankedMatches.map(({ roadmap, bridge, matchCount }, idx) => {
          const saved = progressMap[roadmap.id];
          const hasProgress = saved && saved.completed > 0;
          const rankLabel = String(idx + 1).padStart(2, "0");
          return (
            <Link
              key={roadmap.id}
              href={buildRoadmapHref(roadmap.slug)}
              className="group hover-nudge flex h-full flex-col justify-between border-b border-r border-[var(--rule-ink)] bg-[var(--bg-white)] p-6 transition-colors duration-150 hover:bg-[var(--bg-surface)]"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tech text-sm font-semibold text-[var(--ink-primary)]">
                      {rankLabel}
                    </span>
                    <MarketBadges tags={roadmap.marketTags} variant="light" />
                  </div>
                  {matchCount >= 1 ? (
                    <span className="font-mono-tech inline-flex items-center gap-1 border border-[var(--bg-obsidian)] bg-[var(--bg-obsidian)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.04em] text-[var(--signal-mint)]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Matches interests
                    </span>
                  ) : null}
                </div>

                <div>
                  <h2 className="text-[22px] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--ink-primary)] group-hover:text-[var(--signal-mint-ink)]">
                    {roadmap.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {roadmap.summary}
                  </p>
                </div>

                <div className="border border-[var(--rule-light)] bg-[var(--bg-paper)]/75 px-4 py-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--ink-primary)]">
                    Degree bridge:{" "}
                  </span>
                  {bridge.degreeAngle}
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-[var(--rule-light)] pt-4">
                {hasProgress ? (
                  <div className="h-[3px] w-full overflow-hidden bg-[var(--bg-paper)]">
                    <div
                      className="progress-fill h-full w-full bg-[var(--signal-mint-ink)]"
                      style={{ transform: `scaleX(${saved.percent / 100})` }}
                    />
                  </div>
                ) : null}
                <div className="flex items-center justify-between gap-2 text-xs">
                  {hasProgress ? (
                    <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.03em] text-[var(--signal-mint-ink)]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {saved.completed}/{saved.total} done ({saved.percent}%)
                    </span>
                  ) : (
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.03em] text-[var(--ink-muted)]">
                      4 stages · Free resources
                    </span>
                  )}
                  <span className="inline-flex items-stretch">
                    <span className="font-mono-tech border border-[var(--rule-ink)]/25 bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--ink-primary)] transition-colors duration-150 group-hover:border-[var(--bg-obsidian)] group-hover:bg-[var(--bg-obsidian)] group-hover:text-[var(--ink-inv)]">
                      Open roadmap
                    </span>
                    <span className="inline-flex items-center justify-center border border-l-0 border-[var(--rule-ink)]/25 bg-[var(--bg-paper)] px-2 text-[var(--ink-primary)] transition-colors duration-150 group-hover:border-[var(--bg-obsidian)] group-hover:bg-[var(--signal-mint)] group-hover:text-[var(--bg-obsidian)]">
                      <ArrowRight
                        className="hover-nudge-icon h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </span>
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
