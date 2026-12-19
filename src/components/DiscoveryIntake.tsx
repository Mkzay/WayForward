"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import {
  INTEREST_LABELS,
  STAGE_LABELS,
  type Course,
  type Faculty,
  type InterestId,
  type StageId,
} from "@/data/types";

interface FacultyGroup {
  faculty: Faculty;
  courses: Course[];
}

interface DiscoveryIntakeProps {
  groups: FacultyGroup[];
  pathCountByCourseId: Record<string, number>;
}

const STAGE_KEYS = Object.keys(STAGE_LABELS) as StageId[];
const INTEREST_KEYS = Object.keys(INTEREST_LABELS) as InterestId[];

export function DiscoveryIntake({
  groups,
  pathCountByCourseId,
}: DiscoveryIntakeProps) {
  const [query, setQuery] = useState("");
  const [selectedStage, setSelectedStage] = useState<StageId | undefined>(
    undefined
  );
  const [selectedInterests, setSelectedInterests] = useState<InterestId[]>([]);

  const toggleInterest = (id: InterestId) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return groups;
    const out: FacultyGroup[] = [];
    for (const group of groups) {
      const facultyMatches = group.faculty.name.toLowerCase().includes(q);
      const courses = group.courses.filter((course) => {
        if (facultyMatches) return true;
        if (course.name.toLowerCase().includes(q)) return true;
        if (course.slug.toLowerCase().includes(q)) return true;
        return (course.aliases ?? []).some((alias) =>
          alias.toLowerCase().includes(q)
        );
      });
      if (courses.length > 0) {
        out.push({ faculty: group.faculty, courses });
      }
    }
    return out;
  }, [groups, query]);

  const buildCourseHref = (slug: string) => {
    const params = new URLSearchParams();
    if (selectedStage) params.set("stage", selectedStage);
    if (selectedInterests.length > 0) {
      params.set("interests", selectedInterests.join(","));
    }
    const qs = params.toString();
    return qs ? `/courses/${slug}?${qs}` : `/courses/${slug}`;
  };

  const totalMatches = filteredGroups.reduce(
    (sum, g) => sum + g.courses.length,
    0
  );
  const allCoursesCount = groups.reduce((sum, g) => sum + g.courses.length, 0);
  const liveCount = groups.reduce(
    (sum, g) => sum + g.courses.filter((c) => c.status === "live").length,
    0
  );
  const queuedCount = allCoursesCount - liveCount;

  return (
    <div className="space-y-10">
      {/* Intake Controls Card */}
      <section
        aria-label="Find your course and preferences"
        className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5"
      >
        <div>
          <label
            htmlFor="course-search"
            className="block text-sm font-medium text-[var(--ink-primary)] mb-2"
          >
            Search your UNILAG department or faculty
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
              aria-hidden="true"
            />
            <input
              id="course-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try Human Kinetics, IRPM, Employment Relations, or Science..."
              className="w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] py-2.5 pl-10 pr-10 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        <div className="grid gap-5 border-t border-[var(--border-default)] pt-5 md:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-[var(--ink-muted)] mb-2">
              Current stage (optional)
            </p>
            <div className="flex flex-wrap gap-2">
              {STAGE_KEYS.map((stageId) => {
                const active = selectedStage === stageId;
                return (
                  <button
                    key={stageId}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      setSelectedStage(active ? undefined : stageId)
                    }
                    className={`press-feedback rounded-full border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      active
                        ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                        : "border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {STAGE_LABELS[stageId]}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-[var(--ink-muted)] mb-2">
              Interests to rank paths (optional)
            </p>
            <div className="flex flex-wrap gap-2">
              {INTEREST_KEYS.map((interestId) => {
                const active = selectedInterests.includes(interestId);
                return (
                  <button
                    key={interestId}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleInterest(interestId)}
                    className={`press-feedback rounded-full border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      active
                        ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                        : "border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {INTEREST_LABELS[interestId]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Directory */}
      <section aria-label="UNILAG course directory" className="space-y-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
            Browse by faculty
          </h2>
          <p className="text-xs text-[var(--ink-muted)] tabular-nums">
            Showing {totalMatches}{" "}
            {totalMatches === 1 ? "department" : "departments"} · {liveCount}{" "}
            live tracks, {queuedCount} queued
          </p>
        </div>

        {filteredGroups.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-8 text-center">
            <p className="text-sm font-medium text-[var(--ink-primary)]">
              No departments matched &ldquo;{query.trim()}&rdquo;
            </p>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Try a faculty name like Science or Education, or clear your search
              to view all {allCoursesCount} UNILAG courses.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredGroups.map(({ faculty, courses }) => (
              <div key={faculty.id} className="space-y-3">
                <h3 className="text-sm font-semibold text-[var(--ink-secondary)]">
                  {faculty.name}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {courses.map((course) => {
                    const isLive = course.status === "live";
                    return (
                      <Link
                        key={course.id}
                        href={buildCourseHref(course.slug)}
                        className={`hover-nudge flex h-full flex-col justify-between rounded-xl border p-4 transition-colors duration-150 ${
                          isLive
                            ? "border-[var(--border-default)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)]"
                            : "border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--ink-muted)] hover:bg-[var(--bg-surface)]"
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-semibold leading-snug text-[var(--ink-primary)]">
                              {course.name}
                            </span>
                            {isLive ? (
                              <span className="shrink-0 rounded-full bg-[var(--status-done-soft)] px-2 py-0.5 text-xs font-medium text-[var(--status-done)]">
                                Live
                              </span>
                            ) : (
                              <span className="shrink-0 rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-xs font-medium text-[var(--ink-muted)]">
                                Coming soon
                              </span>
                            )}
                          </div>
                          <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {course.summary}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[var(--border-default)] pt-3 text-xs">
                          <span className="text-[var(--ink-muted)] tabular-nums">
                            {course.degreeLabel} · {course.durationYears} yrs
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 font-medium ${
                              isLive
                                ? "text-[var(--accent-primary)]"
                                : "text-[var(--ink-secondary)]"
                            }`}
                          >
                            {isLive
                              ? `${pathCountByCourseId[course.id] ?? 0} paths`
                              : "Preview paths"}
                            <ArrowRight
                              className="hover-nudge-icon h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
