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
      <div className="flex min-h-screen flex-col bg-[var(--bg-paper)]">
        <SiteHeader
          center={
            <span className="truncate font-mono-tech text-[11px] uppercase tracking-[0.04em] text-[var(--ink-inv-secondary)]">
              UNILAG · {course.name}
            </span>
          }
        />
        <div className="focus-on-dark border-b border-[var(--rule-ink)] bg-[var(--bg-obsidian)] text-[var(--ink-inv)]">
          <div className="mx-auto max-w-6xl space-y-5 px-4 py-10 sm:px-6 sm:py-12">
            <Link
              href="/"
              className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.04em] text-[var(--ink-inv-secondary)] transition-colors hover:text-[var(--signal-mint)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All UNILAG departments
            </Link>

            <h1 className="text-balance text-[30px] font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--ink-inv)] sm:text-[44px]">
              {course.name}
            </h1>
            <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--ink-inv-secondary)]">
              {course.summary} Dedicated UNILAG degree bridges for{" "}
              {course.name} are queued next. Start with any of these closely
              aligned live roadmaps right away.
            </p>

            <div className="font-mono-tech flex flex-wrap divide-y divide-[var(--rule-dark)] border border-[var(--rule-dark)] bg-[var(--bg-obsidian-elev)] text-[11px] uppercase tracking-[0.04em] sm:inline-flex sm:divide-x sm:divide-y-0">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[var(--signal-amber)]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Dedicated bridges queued
              </span>
              <span className="px-3.5 py-2 text-[var(--ink-inv-secondary)]">
                {faculty?.name ?? "UNILAG"}
              </span>
              <span className="px-3.5 py-2 text-[var(--ink-inv-secondary)]">
                {course.degreeLabel} · {course.durationYears} yrs
              </span>
            </div>
          </div>
        </div>

        <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-10 sm:px-6 sm:py-12">
          <h2 className="text-xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-2xl">
            Live roadmaps you can start right now
          </h2>
          <div className="grid border-l border-t border-[var(--rule-ink)]/25 sm:grid-cols-2 lg:grid-cols-3">
            {suggested.map((roadmap) => (
              <Link
                key={roadmap.id}
                href={`/roadmaps/${roadmap.slug}`}
                className="group hover-nudge flex h-full flex-col justify-between border-b border-r border-[var(--rule-ink)]/25 bg-[var(--bg-surface)] p-6 transition-colors duration-150 hover:bg-[var(--bg-white)]"
              >
                <div className="space-y-3.5">
                  <MarketBadges tags={roadmap.marketTags} variant="light" />
                  <h3 className="text-lg font-bold leading-snug tracking-[-0.02em] text-[var(--ink-primary)] group-hover:text-[var(--signal-mint-ink)]">
                    {roadmap.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {roadmap.summary}
                  </p>
                </div>
                <span className="font-mono-tech mt-6 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--ink-primary)] group-hover:text-[var(--signal-mint-ink)]">
                  Open roadmap
                  <ArrowRight
                    className="hover-nudge-icon h-3.5 w-3.5"
                    aria-hidden="true"
                  />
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
    <div className="flex min-h-screen flex-col bg-[var(--bg-paper)]">
      <SiteHeader
        center={
          <span className="truncate font-mono-tech text-[11px] uppercase tracking-[0.04em] text-[var(--ink-inv-secondary)]">
            UNILAG · {course.name}
          </span>
        }
      />

      <div className="focus-on-dark border-b border-[var(--rule-ink)] bg-[var(--bg-obsidian)] text-[var(--ink-inv)]">
        <div className="mx-auto max-w-6xl space-y-5 px-4 py-10 sm:px-6 sm:py-12">
          <Link
            href="/"
            className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.04em] text-[var(--ink-inv-secondary)] transition-colors hover:text-[var(--signal-mint)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All UNILAG departments
          </Link>

          <div className="max-w-3xl space-y-3">
            <h1 className="text-balance text-[30px] font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--ink-inv)] sm:text-[44px]">
              {course.name}
            </h1>
            <p className="text-[15px] leading-relaxed text-[var(--ink-inv-secondary)]">
              {course.summary}
            </p>
          </div>

          <div className="font-mono-tech flex flex-wrap divide-y divide-[var(--rule-dark)] border border-[var(--rule-dark)] bg-[var(--bg-obsidian-elev)] text-[11px] uppercase tracking-[0.04em] sm:inline-flex sm:divide-x sm:divide-y-0">
            <span className="px-3.5 py-2 text-[var(--ink-inv-secondary)]">
              Faculty: {faculty?.name ?? "UNILAG"}
            </span>
            <span className="px-3.5 py-2 text-[var(--ink-inv-secondary)]">
              {course.degreeLabel} · {course.durationYears} yrs UTME
            </span>
            <span className="px-3.5 py-2 font-semibold text-[var(--signal-mint)]">
              {matches.length} career paths
            </span>
          </div>
        </div>
      </div>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
        <Suspense
          fallback={
            <div className="h-48 border border-[var(--rule-ink)]/25 bg-[var(--bg-surface)]" />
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
