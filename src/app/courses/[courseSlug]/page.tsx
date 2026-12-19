import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { COURSES } from "@/data/courses/unilag";
import {
  getCareerMatchesForCourse,
  getCourseBySlug,
  getFacultyById,
  getSuggestedRoadmapsForCourse,
} from "@/lib/catalog";
import { SiteHeader } from "@/components/SiteHeader";
import { CareerMatchGrid } from "@/components/CareerMatchGrid";
import { MarketBadges } from "@/components/MarketBadges";

interface CoursePageProps {
  params: Promise<{ courseSlug: string }>;
}

export function generateStaticParams() {
  return COURSES.map((course) => ({ courseSlug: course.slug }));
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { courseSlug } = await params;
  const course = getCourseBySlug(courseSlug);
  if (!course) return { title: "Course not found" };
  return {
    title: `${course.name} Career Paths — UNILAG`,
    description: course.summary,
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { courseSlug } = await params;
  const course = getCourseBySlug(courseSlug);
  if (!course) notFound();

  const faculty = getFacultyById(course.facultyId);

  if (course.status === "coming_soon") {
    const suggested = getSuggestedRoadmapsForCourse(course);
    return (
      <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)]">
        <SiteHeader
          center={
            <span className="truncate text-xs text-[var(--ink-muted)]">
              UNILAG · {course.name}
            </span>
          }
        />
        <div className="border-b border-[var(--border-default)] bg-[var(--bg-band)]">
          <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All UNILAG departments
            </Link>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)]">
              <Clock className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
              Dedicated bridges queued
            </div>
            <h1 className="font-display text-balance text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[34px]">
              {course.name}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              {course.summary} Dedicated UNILAG degree bridges for{" "}
              {course.name} ({faculty?.name ?? "UNILAG"} · {course.degreeLabel}{" "}
              · {course.durationYears} yrs) are queued next. Start with any of
              these closely aligned live roadmaps right away:
            </p>
          </div>
        </div>

        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 sm:py-10 space-y-4">
          <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
            Live roadmaps you can start right now
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {suggested.map((roadmap) => (
              <Link
                key={roadmap.id}
                href={`/roadmaps/${roadmap.slug}`}
                className="hover-nudge flex h-full flex-col justify-between rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 transition-colors duration-150 hover:border-[var(--accent-primary)]"
              >
                <div className="space-y-3">
                  <MarketBadges tags={roadmap.marketTags} />
                  <h3 className="font-display text-base font-semibold leading-snug text-[var(--ink-primary)]">
                    {roadmap.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {roadmap.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)]">
                  Open roadmap
                  <ArrowRight className="hover-nudge-icon h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </main>
      </div>
    );
  }

  const matches = getCareerMatchesForCourse(course.id);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)]">
      <SiteHeader
        center={
          <span className="truncate text-xs text-[var(--ink-muted)]">
            UNILAG · {course.name}
          </span>
        }
      />

      <div className="border-b border-[var(--border-default)] bg-[var(--bg-band)]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All UNILAG departments
          </Link>

          <div className="max-w-3xl space-y-2.5">
            <h1 className="font-display text-balance text-[28px] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[38px]">
              {course.name}
            </h1>
            <p className="text-[15px] leading-relaxed text-[var(--ink-secondary)]">
              {course.summary}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="rounded-full bg-[var(--bg-surface)] px-2.5 py-1 font-medium text-[var(--ink-secondary)]">
                {faculty?.name ?? "UNILAG"}
              </span>
              <span className="rounded-full bg-[var(--bg-surface)] px-2.5 py-1 font-medium text-[var(--ink-secondary)] tabular-nums">
                {course.degreeLabel} · {course.durationYears} yrs UTME
              </span>
              <span className="rounded-full bg-[var(--status-done-soft)] px-2.5 py-1 font-semibold text-[var(--status-done)] tabular-nums">
                {matches.length} career paths
              </span>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <Suspense
          fallback={
            <div className="h-48 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)]" />
          }
        >
          <CareerMatchGrid
            courseSlug={course.slug}
            matches={matches.map(({ roadmap, bridge }) => ({ roadmap, bridge }))}
          />
        </Suspense>
      </main>
    </div>
  );
}
