import { Globe, MapPin } from "lucide-react";
import type { MarketTag } from "@/data/types";

interface MarketBadgesProps {
  tags: MarketTag[];
}

export function MarketBadges({ tags }: MarketBadgesProps) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {tags.includes("nigeria_local") ? (
        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink-secondary)]">
          <MapPin className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
          Nigeria Local
        </span>
      ) : null}
      {tags.includes("remote_ready") ? (
        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink-secondary)]">
          <Globe className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
          Remote Ready
        </span>
      ) : null}
    </div>
  );
}
