import { Globe, MapPin } from "lucide-react";
import type { MarketTag } from "@/data/types";

interface MarketBadgesProps {
  tags: MarketTag[];
  variant?: "light" | "dark";
}

export function MarketBadges({ tags, variant = "light" }: MarketBadgesProps) {
  const badgeClasses =
    variant === "dark"
      ? "border-[var(--rule-dark)] bg-[var(--bg-obsidian-elev)] text-[var(--ink-inv)]"
      : "border-[var(--rule-ink)]/25 bg-[var(--bg-white)] text-[var(--ink-primary)]";
  const iconClasses =
    variant === "dark"
      ? "h-3 w-3 text-[var(--signal-mint)]"
      : "h-3 w-3 text-[var(--signal-mint-ink)]";

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {tags.includes("nigeria_local") ? (
        <span
          className={`font-mono-tech inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] uppercase tracking-[0.04em] ${badgeClasses}`}
        >
          <MapPin className={iconClasses} aria-hidden="true" />
          Nigeria Local
        </span>
      ) : null}
      {tags.includes("remote_ready") ? (
        <span
          className={`font-mono-tech inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] uppercase tracking-[0.04em] ${badgeClasses}`}
        >
          <Globe className={iconClasses} aria-hidden="true" />
          Remote Ready
        </span>
      ) : null}
    </div>
  );
}
