import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-paper)]">
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="w-full max-w-md border border-[var(--rule-ink)] bg-[var(--bg-white)] p-8 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center border border-[var(--rule-ink)] bg-[var(--bg-obsidian)] text-[var(--signal-mint)]">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold tracking-[-0.03em] text-[var(--ink-primary)]">
            We couldn&apos;t find that page
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            The course or roadmap link may have moved or been mistyped. Head
            back to the UNILAG directory to pick a live path.
          </p>
          <Link
            href="/"
            className="press-feedback font-mono-tech mt-6 inline-flex items-center gap-2 border border-[var(--bg-obsidian)] bg-[var(--bg-obsidian)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.04em] text-[var(--ink-inv)] hover:bg-[var(--bg-obsidian-elev)] hover:text-[var(--signal-mint)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to directory
          </Link>
        </div>
      </main>
    </div>
  );
}
