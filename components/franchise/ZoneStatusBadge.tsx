import { CalendarClock, CircleCheck, Lock } from "lucide-react";
import type { AccentColor } from "@/lib/data";
import type { PublicStatus } from "@/lib/zones";
import { cn } from "@/lib/utils";

/**
 * Status meaning is carried by TEXT and an ICON as well as colour:
 * Available = green, Auction scheduled = yellow (home-visit tone), Live = blue
 * (physio tone, pulsing dot), Sold = grey. The pulse is CSS (opacity +
 * transform) and is switched off by prefers-reduced-motion / `motion-safe:`.
 */
const accents: Record<PublicStatus, AccentColor | undefined> = {
  available: "success",
  scheduled: "home-visit",
  live: "physio",
  sold: undefined,
};

export function ZoneStatusBadge({
  status,
  label,
  className,
}: {
  status: PublicStatus;
  /** Visible text, from `zoneStatusContent` in lib/franchise-content.ts. */
  label: string;
  className?: string;
}) {
  const accent = accents[status];

  return (
    <span
      data-accent={accent}
      data-status={status}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        accent
          ? "bg-tone-soft text-tone-ink ring-1 ring-tone/30 ring-inset"
          : "bg-muted text-muted-foreground ring-1 ring-border ring-inset",
        className,
      )}
    >
      {status === "available" && (
        <CircleCheck aria-hidden="true" className="size-3.5" />
      )}
      {status === "scheduled" && (
        <CalendarClock aria-hidden="true" className="size-3.5" />
      )}
      {status === "live" && (
        <span aria-hidden="true" className="relative flex size-2">
          <span className="absolute inline-flex size-full rounded-full bg-tone opacity-60 motion-safe:animate-ping" />
          <span className="relative inline-flex size-2 rounded-full bg-tone" />
        </span>
      )}
      {status === "sold" && <Lock aria-hidden="true" className="size-3.5" />}
      {label}
    </span>
  );
}
