"use client";

import { useState } from "react";
import {
  Award,
  BookOpen,
  Check,
  Compass,
  ExternalLink,
  GraduationCap,
  RotateCcw,
  Users,
} from "lucide-react";
import type {
  Course,
  CourseCareerBridge,
  ResourceLink,
  RoadmapStage,
} from "@/data/types";
import type { StageProgress } from "@/lib/progress";

interface StageChecklistWorkspaceProps {
  stage: RoadmapStage;
  stageProgress: StageProgress;
  checkedIds: ReadonlySet<string>;
  bridgeCourse: Course | null;
  bridge: CourseCareerBridge | null;
  hasAnyRoadmapProgress: boolean;
  onToggleSkill: (skillId: string) => void;
  onResetRoadmap: () => void;
}

function ResourceIcon({ type }: { type: ResourceLink["type"] }) {
  if (type === "course") {
    return (
      <GraduationCap
        className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
        aria-hidden="true"
      />
    );
  }
  if (type === "cert") {
    return (
      <Award
        className="h-4 w-4 shrink-0 text-[var(--status-progress)]"
        aria-hidden="true"
      />
    );
  }
  if (type === "community") {
    return (
      <Users
        className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
        aria-hidden="true"
      />
    );
  }
  return (
    <BookOpen
      className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
      aria-hidden="true"
    />
  );
}

export function StageChecklistWorkspace({
  stage,
  stageProgress,
  checkedIds,
  bridgeCourse,
  bridge,
  hasAnyRoadmapProgress,
  onToggleSkill,
  onResetRoadmap,
}: StageChecklistWorkspaceProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);

  const stagePercent =
    stageProgress.total > 0
      ? Math.round((stageProgress.completed / stageProgress.total) * 100)
      : 0;

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-12">
      {/* Left column: Active Stage Checklist */}
      <section
        aria-label={`${stage.title} checklist`}
        className="overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] lg:col-span-7"
      >
        <div className="border-b border-[var(--border-default)] px-5 py-4 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
              {stage.title}
              <span className="ml-2 font-sans text-sm font-normal text-[var(--ink-muted)]">
                {stage.levelLabel}
              </span>
            </h2>
            <span className="text-xs font-medium text-[var(--ink-secondary)] tabular-nums">
              {stageProgress.completed} of {stageProgress.total} skills completed
            </span>
          </div>

          <div
            role="progressbar"
            aria-valuenow={stagePercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${stage.title} completion`}
            className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]"
          >
            <div
              className="progress-fill h-full w-full rounded-full bg-[var(--accent-primary)]"
              style={{ transform: `scaleX(${stagePercent / 100})` }}
            />
          </div>
        </div>

        <ul className="divide-y divide-[var(--border-default)]">
          {stage.skills.map((skill) => {
            const checked = checkedIds.has(skill.id);
            const noteId = `skill-note-${skill.id}`;
            return (
              <li key={skill.id}>
                <label
                  className={`flex cursor-pointer items-start gap-3.5 px-5 py-4 transition-colors duration-150 ${
                    checked
                      ? "bg-[var(--bg-checked-row)]"
                      : "hover:bg-[var(--bg-canvas)]"
                  }`}
                >
                  <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                    <input
                      type="checkbox"
                      checked={checked}
                      aria-describedby={noteId}
                      onChange={() => onToggleSkill(skill.id)}
                      className="peer sr-only"
                    />
                    <span
                      className={`press-feedback flex h-5 w-5 items-center justify-center rounded-md border peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--accent-primary)] ${
                        checked
                          ? "border-[var(--status-done)] bg-[var(--status-done)] text-white"
                          : "border-[var(--border-strong)] bg-[var(--bg-surface)]"
                      }`}
                    >
                      {checked ? (
                        <Check className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden="true" />
                      ) : null}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div
                      className={`text-sm font-medium leading-snug ${
                        checked
                          ? "text-[var(--ink-muted)] line-through"
                          : "text-[var(--ink-primary)]"
                      }`}
                    >
                      {skill.label}
                    </div>
                    <p
                      id={noteId}
                      className="text-xs leading-relaxed text-[var(--ink-secondary)]"
                    >
                      {skill.note}
                    </p>
                  </div>
                </label>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-default)] bg-[var(--bg-canvas)]/60 px-5 py-3 text-xs text-[var(--ink-muted)]">
          <span>Saved automatically on this device</span>
          {hasAnyRoadmapProgress ? (
            confirmingReset ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetRoadmap();
                    setConfirmingReset(false);
                  }}
                  className="font-semibold text-[var(--status-progress)] hover:underline cursor-pointer"
                >
                  Confirm reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(false)}
                  className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset progress
              </button>
            )
          ) : null}
        </div>
      </section>

      {/* Right column: Nigeria & Remote Context + Free Resources */}
      <aside className="space-y-4 lg:col-span-5">
        <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 space-y-3.5">
          <h3 className="font-display text-base font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
            Nigeria &amp; Remote Context
          </h3>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
            {stage.nigeriaRemoteNote}
          </p>

          {bridgeCourse && bridge ? (
            <div className="flex items-start gap-2.5 rounded-lg bg-[var(--accent-soft)] px-3.5 py-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
              <Compass
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <div>
                <span className="font-semibold text-[var(--accent-primary)]">
                  From {bridgeCourse.name}:{" "}
                </span>
                {bridge.degreeAngle}
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap gap-1.5 pt-1">
            {stage.marketHighlights.map((highlight) => (
              <span
                key={highlight}
                className="rounded-full bg-[var(--bg-band)] px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)]"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 space-y-3">
          <h3 className="font-display text-base font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
            Free Resources
          </h3>
          <ul className="divide-y divide-[var(--border-default)]">
            {stage.resources.map((resource) => (
              <li key={`${resource.url}-${resource.title}`}>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 py-3 text-sm transition-colors duration-150 hover:text-[var(--accent-primary)]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <ResourceIcon type={resource.type} />
                    <div className="min-w-0">
                      <div className="break-words font-medium leading-snug text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)]">
                        {resource.title}
                      </div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-xs">
                        <span className="capitalize text-[var(--ink-muted)]">
                          {resource.type}
                        </span>
                        <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>
                        <span
                          className={
                            resource.cost === "free"
                              ? "font-semibold text-[var(--status-done)]"
                              : "font-semibold text-[var(--status-progress)]"
                          }
                        >
                          {resource.cost === "free" ? "Free" : "Low-cost"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
