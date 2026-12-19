"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Circle, CircleDot, GitBranch } from "lucide-react";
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
  const stageButtonRefs = useRef<Partial<Record<StageId, HTMLButtonElement | null>>>({});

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
      className="bg-dot-grid relative border-b border-[var(--border-default)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-9 space-y-4">
        <div className="relative">
          <div className="map-scroll flex snap-x snap-mandatory items-center gap-2 overflow-x-auto pb-2 pr-8 sm:gap-3 sm:pr-0">
            {summaries.map((summary, idx) => {
              const isActive = summary.id === activeStageId;
              const isDone = summary.status === "done";
              const isInProgress = summary.status === "in_progress";
              const stepNumber = String(idx + 1).padStart(2, "0");

              const statusIcon = isDone ? (
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[var(--status-done)]"
                  aria-hidden="true"
                />
              ) : isInProgress ? (
                <CircleDot
                  className="h-4 w-4 shrink-0 text-[var(--status-progress-dot)]"
                  aria-hidden="true"
                />
              ) : (
                <Circle
                  className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                  aria-hidden="true"
                />
              );

              const cardStyle = isActive
                ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] ring-1 ring-[var(--accent-primary)]"
                : isDone
                  ? "border-[#BBF7D0] bg-[#F0FDF4] hover:border-[var(--status-done)]"
                  : "border-[var(--border-default)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]";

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
                    className={`press-feedback flex w-[228px] items-start gap-2.5 rounded-xl border px-3.5 py-3 text-left cursor-pointer sm:w-full sm:min-w-0 ${cardStyle}`}
                  >
                    <span className="mt-0.5 shrink-0">{statusIcon}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display truncate text-sm font-semibold text-[var(--ink-primary)]">
                          {summary.title}
                        </span>
                        <span className="font-display shrink-0 text-xs font-semibold text-[var(--ink-muted)] tabular-nums">
                          {stepNumber}
                        </span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-1.5 whitespace-nowrap text-xs tabular-nums">
                        <span className="text-[var(--ink-muted)]">
                          {summary.levelLabel}
                        </span>
                        {isInProgress ? (
                          <span className="font-medium text-[var(--status-progress)]">
                            · In progress
                          </span>
                        ) : isDone ? (
                          <span className="font-medium text-[var(--status-done)]">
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
                          ? "text-[var(--status-done)]"
                          : "text-[var(--border-strong)]"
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
            className="pointer-events-none absolute right-0 top-0 bottom-2 w-8 bg-gradient-to-l from-[#f6f4ee] to-transparent sm:hidden"
          />
        </div>

        {optionalBranches.length > 0 ? (
          <div className="space-y-2 border-t border-dashed border-[var(--border-strong)]/70 pt-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)]">
                <GitBranch className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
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
                    className={`press-feedback rounded-full border border-dashed px-3 py-1 text-xs font-medium cursor-pointer ${
                      open
                        ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {branch.label}
                  </button>
                );
              })}
            </div>
            {selectedBranch ? (
              <p className="max-w-2xl rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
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
