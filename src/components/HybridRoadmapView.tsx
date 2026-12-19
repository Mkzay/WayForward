"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Check, Share2 } from "lucide-react";
import type {
  CareerRoadmap,
  Course,
  CourseCareerBridge,
  StageId,
} from "@/data/types";
import {
  getAllSkillIdsForRoadmap,
  sanitizeStageParam,
} from "@/lib/catalog";
import {
  computeRoadmapProgress,
  resolveInitialStage,
} from "@/lib/progress";
import { getBrowserProgressStorage } from "@/lib/storage";
import { SiteHeader } from "./SiteHeader";
import { MarketBadges } from "./MarketBadges";
import { HybridStageMap } from "./HybridStageMap";
import { StageChecklistWorkspace } from "./StageChecklistWorkspace";

interface BridgeEntry {
  course: Course;
  bridge: CourseCareerBridge;
}

interface HybridRoadmapViewProps {
  roadmap: CareerRoadmap;
  bridgesByCourseSlug: Record<string, BridgeEntry>;
}

export function HybridRoadmapView({
  roadmap,
  bridgesByCourseSlug,
}: HybridRoadmapViewProps) {
  const searchParams = useSearchParams();
  const fromSlug = searchParams.get("from") ?? undefined;
  const queryStage = sanitizeStageParam(searchParams.get("stage") ?? undefined);

  const matchedEntry = fromSlug ? bridgesByCourseSlug[fromSlug] ?? null : null;
  const bridgeCourse = matchedEntry?.course ?? null;
  const bridge = matchedEntry?.bridge ?? null;

  const validSkillIds = useMemo(
    () => getAllSkillIdsForRoadmap(roadmap),
    [roadmap]
  );

  const [checkedIds, setCheckedIds] = useState<Set<string>>(() => new Set());
  const [activeStageId, setActiveStageId] = useState<StageId>(() =>
    resolveInitialStage(roadmap, new Set(), queryStage, bridge)
  );
  const [copied, setCopied] = useState(false);

  const hydratedRef = useRef(false);
  const internalStageUpdateRef = useRef<StageId | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  // Hydrate persisted progress once per roadmap without re-reading on stage clicks.
  useEffect(() => {
    const storage = getBrowserProgressStorage();
    const saved = storage.getCheckedSkillIds(roadmap.id, validSkillIds);
    hydratedRef.current = true;
    setCheckedIds(saved);
    setActiveStageId(resolveInitialStage(roadmap, saved, queryStage, bridge));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roadmap, validSkillIds]);

  // Sync active stage if queryStage changes externally (e.g., browser back/forward).
  useEffect(() => {
    if (!hydratedRef.current) return;
    if (internalStageUpdateRef.current === queryStage) {
      internalStageUpdateRef.current = null;
      return;
    }
    if (queryStage && roadmap.stages.some((s) => s.id === queryStage)) {
      setActiveStageId(queryStage);
    }
  }, [queryStage, roadmap.stages]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const progress = useMemo(
    () => computeRoadmapProgress(roadmap, checkedIds),
    [roadmap, checkedIds]
  );

  const activeStage =
    roadmap.stages.find((s) => s.id === activeStageId) ?? roadmap.stages[0];
  const activeStageProgress =
    progress.stageSummaries.find((s) => s.id === activeStage.id) ??
    progress.stageSummaries[0];

  const handleSelectStage = (stageId: StageId) => {
    internalStageUpdateRef.current = stageId;
    setActiveStageId(stageId);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("stage", stageId);
      if (bridgeCourse) url.searchParams.set("from", bridgeCourse.slug);
      window.history.replaceState(null, "", url.toString());
    }
  };

  const handleToggleSkill = (skillId: string) => {
    const storage = getBrowserProgressStorage();
    const updated = storage.toggleSkill(roadmap.id, skillId);
    setCheckedIds(new Set(updated));
  };

  const handleResetRoadmap = () => {
    const storage = getBrowserProgressStorage();
    storage.resetRoadmap(roadmap.id);
    setCheckedIds(new Set());
  };

  const handleCopyLink = async () => {
    if (typeof window === "undefined" || !navigator.clipboard?.writeText) {
      return;
    }
    try {
      const shareUrl = new URL(window.location.href);
      shareUrl.searchParams.set("stage", activeStageId);
      if (bridgeCourse) shareUrl.searchParams.set("from", bridgeCourse.slug);
      await navigator.clipboard.writeText(shareUrl.toString());
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 1800);
    } catch {
      setCopied(false);
    }
  };

  const backHref = bridgeCourse
    ? `/courses/${bridgeCourse.slug}?stage=${activeStageId}`
    : "/";
  const backLabel = bridgeCourse ? bridgeCourse.name : "All UNILAG departments";

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-paper)]">
      <SiteHeader
        center={
          <div className="font-mono-tech flex min-w-0 items-center gap-1.5 text-[11px] uppercase tracking-[0.03em] text-[var(--ink-inv-muted)]">
            {bridgeCourse ? (
              <>
                <Link
                  href={backHref}
                  className="truncate hover:text-[var(--signal-mint)]"
                >
                  UNILAG · {bridgeCourse.name}
                </Link>
                <span aria-hidden="true">/</span>
              </>
            ) : null}
            <span className="truncate text-[var(--ink-inv)]">
              {roadmap.title}
            </span>
          </div>
        }
        right={
          <div className="flex items-center gap-2">
            <span className="font-mono-tech bg-[var(--signal-mint)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--bg-obsidian)]">
              {progress.percent}% Done
            </span>
            <button
              type="button"
              onClick={handleCopyLink}
              aria-label={copied ? "Link copied" : "Copy shareable link"}
              className="press-feedback font-mono-tech inline-flex items-center gap-1.5 border border-[var(--rule-dark)] bg-[var(--bg-obsidian-elev)] px-2.5 py-1 text-[11px] uppercase tracking-[0.04em] text-[var(--ink-inv)] hover:border-[var(--signal-mint)] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-[var(--signal-mint)]"
                    aria-hidden="true"
                  />
                  <span className="sr-only sm:not-sr-only">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">Copy link</span>
                </>
              )}
            </button>
          </div>
        }
      />

      <main className="flex-1">
        <div className="focus-on-dark border-b border-[var(--rule-ink)] bg-[var(--bg-obsidian)] text-[var(--ink-inv)]">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-end sm:justify-between sm:px-6">
            <div className="max-w-2xl space-y-3">
              <Link
                href={backHref}
                className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.04em] text-[var(--ink-inv-secondary)] transition-colors hover:text-[var(--signal-mint)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                {backLabel}
              </Link>
              <h1 className="text-balance text-[26px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[var(--ink-inv)] sm:text-[36px]">
                {roadmap.title}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--ink-inv-secondary)]">
                {roadmap.summary}
              </p>
            </div>
            <div className="shrink-0">
              <MarketBadges tags={roadmap.marketTags} variant="dark" />
            </div>
          </div>
        </div>

        <HybridStageMap
          summaries={progress.stageSummaries}
          activeStageId={activeStage.id}
          optionalBranches={activeStage.optionalBranches}
          onSelectStage={handleSelectStage}
        />

        <StageChecklistWorkspace
          key={activeStage.id}
          stage={activeStage}
          stageProgress={activeStageProgress}
          checkedIds={checkedIds}
          bridgeCourse={bridgeCourse}
          bridge={bridge}
          hasAnyRoadmapProgress={progress.completed > 0}
          onToggleSkill={handleToggleSkill}
          onResetRoadmap={handleResetRoadmap}
        />
      </main>
    </div>
  );
}
