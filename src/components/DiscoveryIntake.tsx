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
import { AtlasCompass } from "./AtlasCompass";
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
        if (course.status === "live") {
          items.push({ course, faculty: group.faculty });
        }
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
      {/* Warm paper editorial stage + architectural command rail */}
      <section className="border-b border-[var(--rule-ink)] bg-[var(--bg-paper)]">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pb-12 sm:pt-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 space-y-5 lg:col-span-8">
              <h1 className="text-balance text-[36px] font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--ink-primary)] sm:text-[52px] lg:text-[62px]">
                Turn your university degree into a clear career path.
              </h1>
              <p className="max-w-xl text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                Built for Nigerian students, starting with UNILAG. Explore
                realistic local and remote roles, statutory rules, and free
                skill roadmaps — saved privately on your device.
              </p>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.04em] text-[var(--ink-muted)]">
                UNILAG V1 // {liveCount} Live Tracks · {queuedCount} Queued ·
                Zero Login
              </p>
            </div>
            <div className="lg:col-span-4">
              <AtlasCompass />
            </div>
          </div>

          {/* Sharp architectural command rail */}
          <div className="mt-8 border border-[var(--rule-ink)] bg-[var(--bg-white)] sm:mt-10">
            <div className="relative border-b border-[var(--rule-ink)]/20">
              <label htmlFor="course-search" className="sr-only">
                Find your UNILAG department or faculty
              </label>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
                aria-hidden="true"
              />
              <input
                id="course-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search department or faculty (e.g. Human Kinetics, IRPM, Science)..."
                className="w-full bg-transparent py-4 pl-11 pr-28 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none sm:text-[15px]"
              />
              <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-2">
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="press-feedback inline-flex h-7 w-7 items-center justify-center border border-[var(--rule-light)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--rule-ink)] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : null}
                <span className="font-mono-tech border border-[var(--rule-light)] bg-[var(--bg-paper)] px-2 py-1 text-[11px] uppercase tracking-[0.04em] text-[var(--ink-primary)]">
                  {totalMatches} {totalMatches === 1 ? "dept" : "depts"}
                </span>
              </div>
            </div>

            <div className="grid divide-y divide-[var(--rule-light)] bg-[var(--bg-surface)] md:grid-cols-2 md:divide-x md:divide-y-0">
              <div className="p-4">
                <p className="font-mono-tech mb-2.5 text-[11px] uppercase tracking-[0.04em] text-[var(--ink-muted)]">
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
                        className={`press-feedback inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                          active
                            ? "border-[var(--bg-obsidian)] bg-[var(--bg-obsidian)] text-[var(--ink-inv)]"
                            : "border-[var(--rule-light)] bg-[var(--bg-white)] text-[var(--ink-secondary)] hover:border-[var(--rule-ink)] hover:text-[var(--ink-primary)]"
                        }`}
                      >
                        {active ? (
                          <span className="inline-flex h-3 w-3 items-center justify-center bg-[var(--signal-mint)] text-[var(--bg-obsidian)]">
                            <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                          </span>
                        ) : null}
                        {STAGE_LABELS[stageId]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-4">
                <p className="font-mono-tech mb-2.5 text-[11px] uppercase tracking-[0.04em] text-[var(--ink-muted)]">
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
            </div>
          </div>
        </div>
      </section>

      {trimmedQuery ? (
        <section
          aria-label="Search results"
          className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6 sm:py-12"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--rule-ink)] pb-3">
            <h2 className="text-xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-2xl">
              Results for &ldquo;{trimmedQuery}&rdquo;
            </h2>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="font-mono-tech text-[11px] uppercase tracking-[0.04em] text-[var(--signal-mint-ink)] hover:underline cursor-pointer"
            >
              Clear search
            </button>
          </div>

          {filteredGroups.length === 0 ? (
            <div className="border border-[var(--rule-ink)] bg-[var(--bg-surface)] p-8 text-center">
              <p className="text-sm font-semibold text-[var(--ink-primary)]">
                No departments matched &ldquo;{trimmedQuery}&rdquo;
              </p>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                Try a faculty name like Science or Education, or clear your
                search to view all {allCoursesCount} UNILAG courses.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {filteredGroups.map(({ faculty, courses }) => (
                <div key={faculty.id} className="space-y-2.5">
                  <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.05em] text-[var(--ink-secondary)]">
                    {faculty.name}
                  </h3>
                  <div className="space-y-2">
                    {courses.map((course) =>
                      course.status === "live" ? (
                        <div
                          key={course.id}
                          className="border border-[var(--rule-ink)] bg-[var(--bg-obsidian)]"
                        >
                          <LiveCourseCard
                            course={course}
                            faculty={faculty}
                            href={buildCourseHref(course.slug)}
                            pathCount={pathCountByCourseId[course.id] ?? 0}
                            careerPreviews={
                              careerPreviewByCourseId[course.id] ?? []
                            }
                          />
                        </div>
                      ) : (
                        <Link
                          key={course.id}
                          href={buildCourseHref(course.slug)}
                          className="hover-nudge flex items-center justify-between gap-3 border border-[var(--rule-ink)]/25 bg-[var(--bg-surface)] px-4 py-3.5 transition-colors duration-150 hover:border-[var(--rule-ink)] hover:bg-[var(--bg-white)]"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[var(--ink-primary)]">
                              {course.name}
                            </div>
                            <div className="font-mono-tech mt-0.5 text-[11px] uppercase tracking-[0.03em] text-[var(--ink-muted)]">
                              {course.degreeLabel} · {course.durationYears} yrs
                              · Queued
                            </div>
                          </div>
                          <span className="font-mono-tech inline-flex shrink-0 items-center gap-1.5 text-[11px] uppercase tracking-[0.04em] text-[var(--ink-primary)]">
                            Preview
                            <ArrowRight
                              className="hover-nudge-icon h-3.5 w-3.5"
                              aria-hidden="true"
                            />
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
          {/* Polarity flip: obsidian full-bleed track ledger */}
          <section
            aria-label="Live UNILAG career tracks"
            className="focus-on-dark border-b border-[var(--rule-ink)] bg-[var(--bg-obsidian)] text-[var(--ink-inv)]"
          >
            <div className="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-14">
              <div className="flex flex-col gap-2 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold tracking-[-0.03em] text-[var(--ink-inv)] sm:text-[32px]">
                    Ready to explore now
                  </h2>
                  <p className="mt-1 max-w-xl text-sm text-[var(--ink-inv-secondary)]">
                    Five complete UNILAG tracks with verified Nigerian market
                    notes, statutory rules, and free skill roadmaps.
                  </p>
                </div>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.05em] text-[var(--signal-mint)]">
                  {String(liveCount).padStart(2, "0")} Live Departments
                </span>
              </div>

              <div className="border-b border-[var(--rule-dark)]">
                {liveCourses.map(({ course, faculty }, idx) => (
                  <LiveCourseCard
                    key={course.id}
                    course={course}
                    faculty={faculty}
                    href={buildCourseHref(course.slug)}
                    pathCount={pathCountByCourseId[course.id] ?? 0}
                    careerPreviews={careerPreviewByCourseId[course.id] ?? []}
                    index={idx + 1}
                  />
                ))}
              </div>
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
