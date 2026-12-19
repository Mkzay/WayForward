import { SiteHeader } from "@/components/SiteHeader";
import { DiscoveryIntake } from "@/components/DiscoveryIntake";
import { BRIDGES } from "@/data/bridges/unilag";
import { listFacultiesWithCourses } from "@/lib/catalog";

export default function HomePage() {
  const groups = listFacultiesWithCourses();
  const pathCountByCourseId: Record<string, number> = {};
  for (const bridge of BRIDGES) {
    pathCountByCourseId[bridge.courseId] =
      (pathCountByCourseId[bridge.courseId] ?? 0) + 1;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <div className="max-w-2xl mb-8">
          <h1 className="text-balance text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[36px]">
            Turn your university degree into a clear career path
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            Built for Nigerian university students, starting with UNILAG. Pick
            your course to explore realistic local and remote career tracks,
            statutory rules, and free skill roadmaps — no account required.
          </p>
        </div>

        <DiscoveryIntake
          groups={groups}
          pathCountByCourseId={pathCountByCourseId}
        />
      </main>

      <footer className="border-t border-[var(--border-default)] bg-[var(--bg-surface)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            CareerPath Nigeria — progress stays saved privately on your device.
          </p>
          <p>
            Open-source (MIT) · Built to grow across Nigerian universities.
          </p>
        </div>
      </footer>
    </div>
  );
}
