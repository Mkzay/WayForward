import Link from "next/link";
import { GitFork } from "lucide-react";

interface SiteHeaderProps {
  center?: React.ReactNode;
  right?: React.ReactNode;
}

export function SiteHeader({ center, right }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border-default)] bg-[var(--bg-surface)]/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <Link
            href="/"
            className="font-display inline-flex shrink-0 items-center gap-2 text-[17px] font-bold tracking-[-0.025em] text-[var(--ink-primary)] transition-opacity hover:opacity-85"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <circle cx="6" cy="18" r="2.75" stroke="#0F766E" strokeWidth="2.1" />
              <circle cx="18" cy="6" r="2.75" fill="#0F766E" />
              <path
                d="M8.5 16.5C11.5 14 11.5 10 15.25 7.5"
                stroke="#0F766E"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
            <span>WayForward</span>
          </Link>
          {center ? (
            <div className="hidden min-w-0 items-center border-l border-[var(--border-default)] pl-4 md:flex">
              {center}
            </div>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {right ? (
            right
          ) : (
            <>
              <span className="hidden rounded-full border border-[var(--border-default)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)] sm:inline-flex">
                UNILAG · v1
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)]">
                <GitFork className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                Open Source
              </span>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
