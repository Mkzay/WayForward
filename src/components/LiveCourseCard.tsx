import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Course, Faculty } from "@/data/types";

interface LiveCourseCardProps {
  course: Course;
  faculty: Faculty;
  href: string;
  pathCount: number;
  careerPreviews: string[];
  featured?: boolean;
}

export function LiveCourseCard({
  course,
  faculty,
  href,
  pathCount,
  careerPreviews,
  featured = false,
}: LiveCourseCardProps) {
  const shownPreviews = careerPreviews.slice(0, featured ? 3 : 2);
  const remaining = Math.max(0, careerPreviews.length - shownPreviews.length);

  return (
    <Link
      href={href}
      className={`hover-nudge flex h-full flex-col justify-between rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 transition-colors duration-150 hover:border-[var(--accent-primary)] sm:p-6 ${
        featured ? "md:col-span-3" : "md:col-span-2"
      }`}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[19px]">
            {course.name}
          </h3>
          <span className="shrink-0 rounded-full bg-[var(--status-done-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--status-done)]">
            Live
          </span>
        </div>

        <p className="text-xs font-medium text-[var(--ink-muted)] tabular-nums">
          {faculty.name} · {course.degreeLabel} ({course.durationYears} yrs)
        </p>

        <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
          {course.summary}
        </p>

        {shownPreviews.length > 0 ? (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {shownPreviews.map((title) => (
              <span
                key={title}
                className="rounded-full bg-[var(--bg-band)] px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)]"
              >
                {title}
              </span>
            ))}
            {remaining > 0 ? (
              <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--ink-muted)] tabular-nums">
                +{remaining} more
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[var(--border-default)] pt-3.5 text-xs">
        <span className="font-medium text-[var(--ink-muted)] tabular-nums">
          {pathCount} career {pathCount === 1 ? "path" : "paths"} · Free resources
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)]">
          Explore paths
          <ArrowRight
            className="hover-nudge-icon h-3.5 w-3.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
