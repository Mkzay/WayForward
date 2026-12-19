import Link from "next/link";
import { GitFork } from "lucide-react";

interface SiteHeaderProps {
  center?: React.ReactNode;
  right?: React.ReactNode;
}

export function SiteHeader({ center, right }: SiteHeaderProps) {
  return (
    <header className="focus-on-dark sticky top-0 z-20 border-b border-[var(--rule-dark)] bg-[var(--bg-obsidian)] text-[var(--ink-inv)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2.5 text-[15px] font-extrabold uppercase tracking-[-0.03em] text-[var(--ink-inv)] transition-opacity hover:opacity-85"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                x="2"
                y="2"
                width="20"
                height="20"
                stroke="#F4F2EC"
                strokeWidth="1.75"
              />
              <path
                d="M7 17L17 7"
                stroke="#3EE88A"
                strokeWidth="2"
                strokeLinecap="square"
              />
              <rect x="14.5" y="4.5" width="5" height="5" fill="#3EE88A" />
              <rect x="5" y="15" width="4" height="4" fill="#F4F2EC" />
            </svg>
            <span>WayForward</span>
          </Link>
          {center ? (
            <div className="hidden min-w-0 items-center border-l border-[var(--rule-dark)] pl-4 md:flex">
              {center}
            </div>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {right ? (
            right
          ) : (
            <div className="flex items-center">
              <span className="font-mono-tech hidden border border-[var(--rule-dark)] bg-[var(--bg-obsidian-elev)] px-2.5 py-1 text-[11px] uppercase tracking-[0.04em] text-[var(--ink-inv-secondary)] sm:inline-flex">
                UNILAG · V1
              </span>
              <span className="font-mono-tech inline-flex items-center gap-1.5 border border-[var(--rule-dark)] bg-[var(--bg-obsidian-elev)] px-2.5 py-1 text-[11px] uppercase tracking-[0.04em] text-[var(--ink-inv)] sm:border-l-0">
                <GitFork
                  className="h-3.5 w-3.5 text-[var(--signal-mint)]"
                  aria-hidden="true"
                />
                MIT · OSS
              </span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
