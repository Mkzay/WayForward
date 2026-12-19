import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BRIDGES } from "@/data/bridges/unilag";
import { ROADMAPS } from "@/data/roadmaps";
import type { Course, CourseCareerBridge } from "@/data/types";
import { getCourseById } from "@/lib/catalog";
import { HybridRoadmapView } from "@/components/HybridRoadmapView";

interface RoadmapPageProps {
  params: Promise<{ roadmapSlug: string }>;
}

export function generateStaticParams() {
  return ROADMAPS.map((roadmap) => ({ roadmapSlug: roadmap.slug }));
}

export async function generateMetadata({
  params,
}: RoadmapPageProps): Promise<Metadata> {
  const { roadmapSlug } = await params;
  const roadmap = ROADMAPS.find((r) => r.slug === roadmapSlug);
  if (!roadmap) return { title: "Roadmap not found" };
  return {
    title: roadmap.title,
    description: roadmap.summary,
  };
}

export default async function RoadmapPage({ params }: RoadmapPageProps) {
  const { roadmapSlug } = await params;
  const roadmap = ROADMAPS.find((r) => r.slug === roadmapSlug);
  if (!roadmap) notFound();

  const bridgesByCourseSlug: Record<
    string,
    { course: Course; bridge: CourseCareerBridge }
  > = {};

  for (const bridge of BRIDGES) {
    if (bridge.roadmapId !== roadmap.id) continue;
    const course = getCourseById(bridge.courseId);
    if (course) {
      bridgesByCourseSlug[course.slug] = { course, bridge };
    }
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[var(--bg-canvas)]" />
      }
    >
      <HybridRoadmapView
        roadmap={roadmap}
        bridgesByCourseSlug={bridgesByCourseSlug}
      />
    </Suspense>
  );
}
