import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Course, Faculty } from "@/data/types";

interface FacultyGroup {
  faculty: Faculty;
  courses: Course[];
}

interface CatalogDirectoryProps {
  groups: FacultyGroup[];
  allCoursesCount: number;
  buildCourseHref: (slug: string) => string;
}

export function CatalogDirectory({
  groups,
  allCoursesCount,
  buildCourseHref,
}: CatalogDirectoryProps) {
  return (
    <section
      aria-label="Full UNILAG department catalog"
      className="bg-[var(--bg-paper)]"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[32px]">
              Full UNILAG catalog
            </h2>
            <p className="mt-1 max-w-xl text-sm text-[var(--ink-secondary)]">
              Queued departments already suggest relevant live shared roadmaps
              while dedicated degree bridges are contributed.
            </p>
          </div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.04em] text-[var(--ink-muted)]">
            {allCoursesCount} depts · {groups.length} faculties
          </span>
        </div>

        <div className="grid border-l border-t border-[var(--rule-ink)]/25 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map(({ faculty, courses }) => (
            <div
              key={faculty.id}
              className="space-y-3 border-b border-r border-[var(--rule-ink)]/25 bg-[var(--bg-surface)] p-5"
            >
              <div className="flex items-baseline justify-between gap-2 border-b border-[var(--rule-ink)]/15 pb-2">
                <h3 className="text-sm font-bold tracking-[-0.015em] text-[var(--ink-primary)]">
                  {faculty.name}
                </h3>
                <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  {String(courses.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="divide-y divide-[var(--rule-light)]">
                {courses.map((course) => {
                  const isLive = course.status === "live";
                  return (
                    <li key={course.id}>
                      <Link
                        href={buildCourseHref(course.slug)}
                        className="hover-nudge flex items-center justify-between gap-2 py-2.5 text-xs transition-colors duration-150 hover:text-[var(--signal-mint-ink)]"
                      >
                        <span
                          className={`min-w-0 truncate ${
                            isLive
                              ? "font-semibold text-[var(--ink-primary)]"
                              : "text-[var(--ink-secondary)]"
                          }`}
                        >
                          {course.name}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1.5">
                          {isLive ? (
                            <span className="font-mono-tech inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.04em] text-[var(--signal-mint-ink)]">
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 bg-[var(--signal-mint-ink)]"
                              />
                              Live
                            </span>
                          ) : (
                            <span className="font-mono-tech text-[10px] uppercase tracking-[0.04em] text-[var(--ink-muted)]">
                              Queued
                            </span>
                          )}
                          <ArrowRight
                            className="hover-nudge-icon h-3 w-3 text-[var(--ink-muted)]"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
