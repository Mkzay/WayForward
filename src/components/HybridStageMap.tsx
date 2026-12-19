"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  CircleDot,
  GitBranch,
} from "lucide-react";
import type { OptionalBranch, StageId } from "@/data/types";
import type { StageSummary } from "@/lib/progress";

interface HybridStageMapProps {
  summaries: StageSummary[];
  activeStageId: StageId;
  optionalBranches: OptionalBranch[];
  onSelectStage: (stageId: StageId) => void;
}

export function HybridStageMap({
  summaries,
  activeStageId,
  optionalBranches,
  onSelectStage,
}: HybridStageMapProps) {
  const [openBranchId, setOpenBranchId] = useState<string | null>(null);
  const stageButtonRefs = useRef<
    Partial<Record<StageId, HTMLButtonElement | null>>
  >({});

  useEffect(() => {
    setOpenBranchId(null);
    const activeEl = stageButtonRefs.current[activeStageId];
    if (activeEl && typeof activeEl.scrollIntoView === "function") {
      activeEl.scrollIntoView({
        inline: "nearest",
        block: "nearest",
        behavior: "auto",
      });
    }
  }, [activeStageId]);

  const selectedBranch =
    optionalBranches.find((b) => b.id === openBranchId) ?? null;

  return (
    <section
      aria-label="Roadmap stage overview"
      className="bg-dot-grid relative border-b border-[var(--rule-ink)]"
    >
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-7 sm:px-6 sm:py-9">
        <div className="relative">
          <div className="map-scroll flex snap-x snap-mandatory items-center gap-2 overflow-x-auto pb-2 pr-8 sm:gap-3 sm:pr-0">
            {summaries.map((summary, idx) => {
              const isActive = summary.id === activeStageId;
              const isDone = summary.status === "done";
              const isInProgress = summary.status === "in_progress";
              const stepNumber = String(idx + 1).padStart(2, "0");

              const statusIcon = isActive ? (
                isDone ? (
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[var(--signal-mint)]"
                    aria-hidden="true"
                  />
                ) : isInProgress ? (
                  <CircleDot
                    className="h-4 w-4 shrink-0 text-[var(--signal-amber)]"
                    aria-hidden="true"
                  />
                ) : (
                  <Circle
                    className="h-4 w-4 shrink-0 text-[var(--signal-mint)]"
                    aria-hidden="true"
                  />
                )
              ) : isDone ? (
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[var(--signal-mint-ink)]"
                  aria-hidden="true"
                />
              ) : isInProgress ? (
                <CircleDot
                  className="h-4 w-4 shrink-0 text-[var(--signal-amber-ink)]"
                  aria-hidden="true"
                />
              ) : (
                <Circle
                  className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                  aria-hidden="true"
                />
              );

              const cardStyle = isActive
                ? "border-[var(--bg-obsidian)] bg-[var(--bg-obsidian)] text-[var(--ink-inv)]"
                : isDone
                  ? "border-[var(--signal-mint-ink)] bg-[var(--signal-mint-soft)] text-[var(--ink-primary)] hover:bg-[var(--bg-white)]"
                  : "border-[var(--rule-ink)]/30 bg-[var(--bg-white)] text-[var(--ink-primary)] hover:border-[var(--rule-ink)]";

              return (
                <div
                  key={summary.id}
                  className="flex shrink-0 snap-start items-center gap-2 sm:min-w-0 sm:flex-1 sm:gap-3"
                >
                  <button
                    ref={(el) => {
                      stageButtonRefs.current[summary.id] = el;
                    }}
                    type="button"
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => onSelectStage(summary.id)}
                    className={`press-feedback flex w-[232px] items-start gap-2.5 border px-3.5 py-3 text-left cursor-pointer sm:w-full sm:min-w-0 ${cardStyle}`}
                  >
                    <span className="mt-0.5 shrink-0">{statusIcon}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`truncate text-sm font-bold tracking-[-0.015em] ${
                            isActive
                              ? "text-[var(--ink-inv)]"
                              : "text-[var(--ink-primary)]"
                          }`}
                        >
                          {summary.title}
                        </span>
                        <span
                          className={`font-mono-tech shrink-0 text-[11px] font-semibold ${
                            isActive
                              ? "text-[var(--signal-mint)]"
                              : "text-[var(--ink-muted)]"
                          }`}
                        >
                          {stepNumber}
                        </span>
                      </div>
                      <div className="font-mono-tech mt-1 flex items-center gap-1.5 whitespace-nowrap text-[11px]">
                        <span
                          className={
                            isActive
                              ? "text-[var(--ink-inv-secondary)]"
                              : "text-[var(--ink-muted)]"
                          }
                        >
                          {summary.levelLabel}
                        </span>
                        {isInProgress ? (
                          <span
                            className={`font-semibold ${
                              isActive
                                ? "text-[var(--signal-amber)]"
                                : "text-[var(--signal-amber-ink)]"
                            }`}
                          >
                            · In progress
                          </span>
                        ) : isDone ? (
                          <span
                            className={`font-semibold ${
                              isActive
                                ? "text-[var(--signal-mint)]"
                                : "text-[var(--signal-mint-ink)]"
                            }`}
                          >
                            · Done
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </button>

                  {idx < summaries.length - 1 ? (
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-colors duration-200 ${
                        isDone
                          ? "text-[var(--signal-mint-ink)]"
                          : "text-[var(--ink-muted)]"
                      }`}
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-0 top-0 w-8 bg-gradient-to-l from-[#e7e3da] to-transparent sm:hidden"
          />
        </div>

        {optionalBranches.length > 0 ? (
          <div className="space-y-2.5 border-t border-dashed border-[var(--rule-ink)]/30 pt-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.04em] text-[var(--ink-secondary)]">
                <GitBranch
                  className="h-3.5 w-3.5 text-[var(--signal-mint-ink)]"
                  aria-hidden="true"
                />
                Optional branches:
              </span>
              {optionalBranches.map((branch) => {
                const open = openBranchId === branch.id;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenBranchId(open ? null : branch.id)}
                    className={`press-feedback inline-flex items-center gap-1.5 border px-2.5 py-1 text-xs font-medium cursor-pointer ${
                      open
                        ? "border-[var(--bg-obsidian)] bg-[var(--bg-obsidian)] text-[var(--ink-inv)]"
                        : "border-dashed border-[var(--rule-ink)]/45 bg-[var(--bg-white)] text-[var(--ink-primary)] hover:border-[var(--rule-ink)]"
                    }`}
                  >
                    {open ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 bg-[var(--signal-amber)]"
                      />
                    ) : null}
                    {branch.label}
                  </button>
                );
              })}
            </div>
            {selectedBranch ? (
              <p className="max-w-2xl border border-[var(--rule-ink)] bg-[var(--bg-white)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                <span className="font-semibold text-[var(--ink-primary)]">
                  {selectedBranch.label}:{" "}
                </span>
                {selectedBranch.note}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
