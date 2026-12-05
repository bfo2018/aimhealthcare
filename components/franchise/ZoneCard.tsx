"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { RegisterToBidLink } from "@/components/franchise/RegisterToBidLink";
import { ZoneStatusBadge } from "@/components/franchise/ZoneStatusBadge";
import type { BiddingLink } from "@/lib/bidding-url";
import {
  biddingPlatform,
  zoneInterestContent,
  type ZonesPageContent,
  type ZoneStatusContent,
} from "@/lib/franchise-content";
import { fill, zoneTitle } from "@/lib/zone-utils";
import type { PublicStatus, Zone } from "@/lib/zones";
import { cn } from "@/lib/utils";

const MAX_AREAS = 3;
const EASE = [0.22, 1, 0.36, 1] as const;

export interface ZoneCardProps {
  zone: Zone;
  /** Position inside its city group: drives the stagger delay. */
  index: number;
  reduceMotion: boolean;
  content: ZonesPageContent["card"];
  statusContent: Record<PublicStatus, ZoneStatusContent>;
  bidLink: BiddingLink;
  /** True when the interest flow is on: available zones get a Select toggle. */
  selectable?: boolean;
  selected?: boolean;
  onToggleSelect?: (zone: Zone) => void;
}

/**
 * One zone. Animates opacity + transform only (entrance, exit, layout and a
 * gentle hover lift). The title link covers the whole card; the "Register to
 * bid" button sits above it so both stay clickable and keyboard reachable.
 * Sold zones have no call to action and never show an owner.
 */
export function ZoneCard({
  zone,
  index,
  reduceMotion,
  content,
  statusContent,
  bidLink,
  selectable = false,
  selected = false,
  onToggleSelect,
}: ZoneCardProps) {
  const selectCopy = zoneInterestContent.select;
  const title = zoneTitle(zone);
  const shownAreas = zone.areas.slice(0, MAX_AREAS);
  const hiddenCount = zone.areas.length - shownAreas.length;

  return (
    <motion.li
      layout={reduceMotion ? false : "position"}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }}
      whileHover={
        reduceMotion
          ? undefined
          : { y: -4, transition: { duration: 0.2, ease: "easeOut" } }
      }
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: 0.35, ease: EASE, delay: Math.min(index, 8) * 0.05 }
      }
      className="h-full"
    >
      <article
        data-status={zone.publicStatus}
        data-selected={selected || undefined}
        className={cn(
          "relative flex h-full flex-col rounded-2xl border bg-card p-5 shadow-soft transition-shadow focus-within:ring-3 focus-within:ring-ring/40 hover:shadow-lift",
          selected ? "border-primary ring-2 ring-primary/40" : "border-border",
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <h4 className="text-lg leading-snug font-bold">
            <Link
              href={`/franchise/zones/${zone.id}`}
              className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-2xl"
            >
              {title}
            </Link>
          </h4>
          <ZoneStatusBadge
            status={zone.publicStatus}
            label={statusContent[zone.publicStatus].label}
          />
        </div>

        {zone.areaType && (
          <p className="mt-3">
            <span className="inline-flex rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
              {zone.areaType}
            </span>
          </p>
        )}

        <dl className="mt-4 space-y-3 text-sm">
          <div>
            <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {zone.pincodes.length === 1
                ? content.pincodeLabel
                : content.pincodesLabel}
            </dt>
            <dd className="mt-1 font-semibold tabular-nums">
              {zone.pincodes.join(", ")}
            </dd>
          </div>
          {zone.areas.length > 0 && (
          <div>
            <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {content.areasLabel}
            </dt>
            <dd className="mt-1 leading-relaxed text-foreground/85">
              {shownAreas.join(", ")}
              {hiddenCount > 0 && (
                <span className="font-semibold text-primary">
                  {" "}
                  {fill(content.moreAreas, { count: hiddenCount })}
                </span>
              )}
            </dd>
          </div>
          )}
        </dl>

        {zone.publicStatus === "available" && selectable && (
          <div className="relative z-10 mt-auto pt-5">
            <button
              type="button"
              aria-pressed={selected}
              aria-label={fill(
                selected ? selectCopy.ariaDeselect : selectCopy.ariaSelect,
                { zone: title },
              )}
              onClick={() => onToggleSelect?.(zone)}
              className={cn(
                "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border px-5 text-sm font-semibold outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-primary/40 bg-background text-primary hover:bg-primary-soft",
              )}
            >
              {selected ? (
                <Check aria-hidden="true" className="size-4" />
              ) : (
                <Plus aria-hidden="true" className="size-4" />
              )}
              {selected ? selectCopy.selectedLabel : selectCopy.label}
            </button>
          </div>
        )}

        {zone.publicStatus === "available" && !selectable && (
          <div className="relative z-10 mt-auto pt-5">
            <RegisterToBidLink
              link={bidLink}
              label={content.registerLabel}
              newTabLabel={biddingPlatform.newTabLabel}
            />
          </div>
        )}
      </article>
    </motion.li>
  );
}
