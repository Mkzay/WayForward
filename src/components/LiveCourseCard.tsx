import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Course, Faculty } from "@/data/types";

interface LiveCourseCardProps {
  course: Course;
  faculty: Faculty;
  href: string;
  pathCount: number;
  careerPreviews: string[];
  index?: number;
  featured?: boolean;
}

export function LiveCourseCard({
  course,
  faculty,
  href,
  pathCount,
  careerPreviews,
  index,
}: LiveCourseCardProps) {
  const shownPreviews = careerPreviews.slice(0, 3);
  const remaining = Math.max(0, careerPreviews.length - shownPreviews.length);
  const indexLabel =
    typeof index === "number" ? String(index).padStart(2, "0") : null;

  return (
    <Link
      href={href}
      className="group hover-nudge focus-on-dark block border-t border-[var(--rule-dark)] bg-[var(--bg-obsidian)] transition-colors duration-150 hover:bg-[var(--bg-obsidian-elev)]"
    >
      <div className="grid grid-cols-1 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-6 lg:py-7">
        {/* Index + live indicator */}
        <div className="flex items-center gap-3 lg:col-span-1 lg:flex-col lg:items-start lg:gap-1.5">
          {indexLabel ? (
            <span className="font-mono-tech text-xs font-semibold text-[var(--ink-inv-muted)]">
              {indexLabel}
            </span>
          ) : null}
          <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.05em] text-[var(--signal-mint)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 bg-[var(--signal-mint)]"
            />
            Live
          </span>
        </div>

        {/* Title + spec */}
        <div className="min-w-0 space-y-1.5 lg:col-span-4">
          <h3 className="text-[22px] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--ink-inv)] transition-colors duration-150 group-hover:text-[var(--signal-mint)] sm:text-[24px]">
            {course.name}
          </h3>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.03em] text-[var(--ink-inv-muted)]">
            {faculty.name} · {course.degreeLabel} · {course.durationYears} yrs
          </p>
        </div>

        {/* Summary + path previews */}
        <div className="min-w-0 space-y-3 lg:col-span-5">
          <p className="text-sm leading-relaxed text-[var(--ink-inv-secondary)]">
            {course.summary}
          </p>
          {shownPreviews.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {shownPreviews.map((title) => (
                <span
                  key={title}
                  className="border border-[var(--rule-dark)] bg-[#141716] px-2.5 py-1 text-xs text-[var(--ink-inv)]"
                >
                  {title}
                </span>
              ))}
              {remaining > 0 ? (
                <span className="font-mono-tech border border-[var(--rule-dark)] bg-[var(--bg-obsidian)] px-2 py-1 text-[11px] text-[var(--ink-inv-muted)]">
                  +{remaining} more
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Split action */}
        <div className="flex items-center lg:col-span-2 lg:justify-end">
          <span className="inline-flex items-stretch">
            <span className="font-mono-tech inline-flex items-center border border-[var(--rule-dark)] bg-[var(--bg-obsidian)] px-3 py-2 text-[11px] uppercase tracking-[0.04em] text-[var(--ink-inv)] transition-colors duration-150 group-hover:border-[var(--signal-mint)]">
              {pathCount} {pathCount === 1 ? "path" : "paths"}
            </span>
            <span className="inline-flex h-9 w-9 items-center justify-center border border-l-0 border-[var(--rule-dark)] bg-[var(--bg-obsidian-elev)] text-[var(--ink-inv)] transition-colors duration-150 group-hover:border-[var(--signal-mint)] group-hover:bg-[var(--signal-mint)] group-hover:text-[var(--bg-obsidian)]">
              <ArrowRight
                className="hover-nudge-icon h-4 w-4"
                aria-hidden="true"
              />
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
