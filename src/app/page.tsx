import { SiteHeader } from "@/components/SiteHeader";
import { DiscoveryIntake } from "@/components/DiscoveryIntake";
import { BRIDGES } from "@/data/bridges/unilag";
import {
  getCareerMatchesForCourse,
  listFacultiesWithCourses,
} from "@/lib/catalog";

export default function HomePage() {
  const groups = listFacultiesWithCourses();
  const pathCountByCourseId: Record<string, number> = {};
  const careerPreviewByCourseId: Record<string, string[]> = {};

  for (const bridge of BRIDGES) {
    pathCountByCourseId[bridge.courseId] =
      (pathCountByCourseId[bridge.courseId] ?? 0) + 1;
  }

  for (const group of groups) {
    for (const course of group.courses) {
      if (course.status === "live") {
        careerPreviewByCourseId[course.id] = getCareerMatchesForCourse(
          course.id
        ).map((m) => m.roadmap.title);
      }
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-paper)]">
      <SiteHeader />

      <main className="flex-1">
        <DiscoveryIntake
          groups={groups}
          pathCountByCourseId={pathCountByCourseId}
          careerPreviewByCourseId={careerPreviewByCourseId}
        />
      </main>

      <footer className="border-t border-[var(--rule-dark)] bg-[var(--bg-obsidian)] text-[var(--ink-inv-secondary)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-xs">
            WayForward — progress stays saved privately on your device.
          </p>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.04em] text-[var(--ink-inv-muted)]">
            Open-source (MIT) · Built to grow across Nigerian universities
          </p>
        </div>
      </footer>
    </div>
  );
}
