"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Check, Search, X } from "lucide-react";
import {
  INTEREST_LABELS,
  STAGE_LABELS,
  type Course,
  type Faculty,
  type InterestId,
  type StageId,
} from "@/data/types";
import { CatalogDirectory } from "./CatalogDirectory";
import { LiveCourseCard } from "./LiveCourseCard";

interface FacultyGroup {
  faculty: Faculty;
  courses: Course[];
}

interface DiscoveryIntakeProps {
  groups: FacultyGroup[];
  pathCountByCourseId: Record<string, number>;
  careerPreviewByCourseId: Record<string, string[]>;
}

const STAGE_KEYS = Object.keys(STAGE_LABELS) as StageId[];
const INTEREST_KEYS = Object.keys(INTEREST_LABELS) as InterestId[];

export function DiscoveryIntake({
  groups,
  pathCountByCourseId,
  careerPreviewByCourseId,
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

  const trimmedQuery = query.trim();

  const filteredGroups = useMemo(() => {
    const q = trimmedQuery.toLowerCase();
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
      if (courses.length > 0) out.push({ faculty: group.faculty, courses });
    }
    return out;
  }, [groups, trimmedQuery]);

  const liveCourses = useMemo(() => {
    const items: Array<{ course: Course; faculty: Faculty }> = [];
    for (const group of groups) {
      for (const course of group.courses) {
        if (course.status === "live") items.push({ course, faculty: group.faculty });
      }
    }
    return items;
  }, [groups]);

  const allCoursesCount = groups.reduce((sum, g) => sum + g.courses.length, 0);
  const liveCount = liveCourses.length;
  const queuedCount = allCoursesCount - liveCount;
  const totalMatches = filteredGroups.reduce(
    (sum, g) => sum + g.courses.length,
    0
  );

  const buildCourseHref = (slug: string) => {
    const params = new URLSearchParams();
    if (selectedStage) params.set("stage", selectedStage);
    if (selectedInterests.length > 0) {
      params.set("interests", selectedInterests.join(","));
    }
    const qs = params.toString();
    return qs ? `/courses/${slug}?${qs}` : `/courses/${slug}`;
  };

  return (
    <div>
      {/* Deep forest-emerald hero band with anchored search & filters */}
      <section className="hero-surface text-[var(--ink-on-hero)]">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pb-12 sm:pt-14">
          <div className="max-w-2xl space-y-3">
            <h1 className="font-display text-balance text-[30px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[42px]">
              Turn your university degree into a clear career path
            </h1>
            <p className="text-[15px] leading-relaxed text-[var(--ink-on-hero-muted)] sm:text-base">
              Built for Nigerian students, starting with UNILAG. Explore
              realistic local and remote roles, statutory rules, and free skill
              roadmaps — no account required.
            </p>
          </div>

          <div className="mt-7 rounded-xl border border-[#0b664f]/30 bg-[var(--bg-surface)] p-4 text-[var(--ink-primary)] sm:mt-8 sm:p-5 space-y-4">
            <div>
              <label
                htmlFor="course-search"
                className="mb-1.5 block text-xs font-semibold text-[var(--ink-secondary)]"
              >
                Find your UNILAG department or faculty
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
                  className="w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] py-2.5 pl-10 pr-10 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors duration-150 focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus:outline-none"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="press-feedback absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>

            <div className="grid gap-4 border-t border-[var(--border-default)] pt-4 md:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-medium text-[var(--ink-muted)]">
                  Current stage (optional)
                </p>
                <div className="flex flex-wrap gap-1.5">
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
                        className={`press-feedback inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                          active
                            ? "border-[var(--bg-hero)] bg-[var(--bg-hero)] text-white"
                            : "border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                        }`}
                      >
                        {active ? (
                          <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                        ) : null}
                        {STAGE_LABELS[stageId]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-medium text-[var(--ink-muted)]">
                  Interests to rank paths (optional)
                </p>
                <div className="flex flex-wrap gap-1.5">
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
            </div>
          </div>

          <p className="mt-4 text-xs text-[var(--ink-on-hero-muted)] tabular-nums">
            Showing {totalMatches}{" "}
            {totalMatches === 1 ? "department" : "departments"} · {liveCount}{" "}
            live tracks, {queuedCount} queued · Progress saved on your device
          </p>
        </div>
      </section>

      {trimmedQuery ? (
        <section
          aria-label="Search results"
          className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 space-y-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
              Results for &ldquo;{trimmedQuery}&rdquo;
            </h2>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs font-medium text-[var(--accent-primary)] hover:underline cursor-pointer"
            >
              Clear search
            </button>
          </div>

          {filteredGroups.length === 0 ? (
            <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-8 text-center">
              <p className="text-sm font-medium text-[var(--ink-primary)]">
                No departments matched &ldquo;{trimmedQuery}&rdquo;
              </p>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                Try a faculty name like Science or Education, or clear your
                search to view all {allCoursesCount} UNILAG courses.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredGroups.map(({ faculty, courses }) => (
                <div key={faculty.id} className="space-y-3">
                  <h3 className="text-sm font-semibold text-[var(--ink-secondary)]">
                    {faculty.name}
                  </h3>
                  <div className="grid gap-3 md:grid-cols-6">
                    {courses.map((course) =>
                      course.status === "live" ? (
                        <LiveCourseCard
                          key={course.id}
                          course={course}
                          faculty={faculty}
                          href={buildCourseHref(course.slug)}
                          pathCount={pathCountByCourseId[course.id] ?? 0}
                          careerPreviews={careerPreviewByCourseId[course.id] ?? []}
                          featured
                        />
                      ) : (
                        <Link
                          key={course.id}
                          href={buildCourseHref(course.slug)}
                          className="hover-nudge flex items-center justify-between gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-3.5 transition-colors duration-150 hover:border-[var(--accent-primary)] md:col-span-3"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[var(--ink-primary)]">
                              {course.name}
                            </div>
                            <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
                              {course.degreeLabel} · {course.durationYears} yrs ·
                              Queued
                            </div>
                          </div>
                          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--ink-secondary)]">
                            Preview
                            <ArrowRight className="hover-nudge-icon h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </Link>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          <section
            aria-label="Live UNILAG career tracks"
            className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 space-y-6"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)]">
                  Ready to explore now
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  Five complete UNILAG tracks with verified Nigerian market
                  notes, statutory rules, and free skill roadmaps.
                </p>
              </div>
              <span className="text-xs font-medium text-[var(--ink-muted)] tabular-nums">
                {liveCount} live departments
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-6">
              {liveCourses.map(({ course, faculty }, idx) => (
                <LiveCourseCard
                  key={course.id}
                  course={course}
                  faculty={faculty}
                  href={buildCourseHref(course.slug)}
                  pathCount={pathCountByCourseId[course.id] ?? 0}
                  careerPreviews={careerPreviewByCourseId[course.id] ?? []}
                  featured={idx < 2}
                />
              ))}
            </div>
          </section>

          <CatalogDirectory
            groups={groups}
            allCoursesCount={allCoursesCount}
            buildCourseHref={buildCourseHref}
          />
        </>
      )}
    </div>
  );
}
