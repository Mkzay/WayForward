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
      className="border-t border-[var(--border-default)] bg-[var(--bg-band)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 space-y-7">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)]">
              Full UNILAG catalog
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Queued departments already suggest relevant live shared roadmaps
              while dedicated degree bridges are contributed.
            </p>
          </div>
          <span className="text-xs font-medium text-[var(--ink-muted)] tabular-nums">
            {allCoursesCount} departments across {groups.length} faculties
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map(({ faculty, courses }) => (
            <div
              key={faculty.id}
              className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 space-y-2.5"
            >
              <h3 className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                {faculty.name}
              </h3>
              <ul className="divide-y divide-[var(--border-default)]">
                {courses.map((course) => {
                  const isLive = course.status === "live";
                  return (
                    <li key={course.id}>
                      <Link
                        href={buildCourseHref(course.slug)}
                        className="hover-nudge flex items-center justify-between gap-2 py-2 text-xs transition-colors duration-150 hover:text-[var(--accent-primary)]"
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
                            <span className="rounded-full bg-[var(--status-done-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--status-done)]">
                              Live
                            </span>
                          ) : (
                            <span className="text-xs text-[var(--ink-muted)]">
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
