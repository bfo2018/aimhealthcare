"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronUp, X } from "lucide-react";
import { groupByCity } from "@/components/franchise/InterestDialog";
import { Button } from "@/components/ui/button";
import { zoneInterestContent } from "@/lib/franchise-content";
import { cn } from "@/lib/utils";
import { fill, zoneTitle } from "@/lib/zone-utils";
import type { Zone } from "@/lib/zones";

const copy = zoneInterestContent.tray;
const EASE = [0.22, 1, 0.36, 1] as const;

export interface SelectionTrayProps {
  zones: Zone[];
  reduceMotion: boolean;
  /** Shown (polite) e.g. when the 20-zone limit is hit. */
  notice: string | null;
  onRemove: (zone: Zone) => void;
  onClear: () => void;
  onContinue: () => void;
}

const countText = (count: number) =>
  count === 1 ? copy.countOne : fill(copy.countMany, { count });
const continueText = (count: number) =>
  count === 1 ? copy.continueOne : fill(copy.continueMany, { count });

function SelectedList({
  zones,
  onRemove,
}: Pick<SelectionTrayProps, "zones" | "onRemove">) {
  return (
    <div className="space-y-3">
      {groupByCity(zones).map((group) => (
        <div key={group.label}>
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            {group.label}
          </p>
          <ul className="mt-1.5 flex flex-wrap gap-2">
            {group.zones.map((zone) => (
              <li
                key={zone.id}
                className="inline-flex items-center gap-1 rounded-full bg-primary-soft py-0.5 pr-0.5 pl-3 text-sm font-semibold text-secondary-foreground"
              >
                {zone.name}
                <button
                  type="button"
                  aria-label={fill(copy.remove, { zone: zoneTitle(zone) })}
                  onClick={() => onRemove(zone)}
                  className="flex size-9 items-center justify-center rounded-full outline-none hover:bg-black/10 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/**
 * Desktop: a sticky side card. Mobile: a sticky bottom bar with a list that
 * can be expanded. Animates opacity + transform only.
 */
export function SelectionTray({
  zones,
  reduceMotion,
  notice,
  onRemove,
  onClear,
  onContinue,
}: SelectionTrayProps) {
  const count = zones.length;
  const listId = useId();
  const [expanded, setExpanded] = useState(false);
  const continueButton = (
    <Button
      type="button"
      disabled={count === 0}
      onClick={onContinue}
      className="h-12 rounded-full bg-brand-gradient px-6 text-sm font-semibold text-primary-foreground shadow-soft hover:brightness-110"
    >
      {continueText(count)}
    </Button>
  );

  return (
    <>
      {/* Desktop side card */}
      <aside
        aria-label={copy.ariaLabel}
        className="hidden rounded-2xl border border-border bg-card p-5 shadow-soft lg:sticky lg:top-24 lg:block"
      >
        <h2 className="text-lg font-bold">{copy.heading}</h2>
        <p role="status" aria-live="polite" className="mt-1 text-sm font-semibold text-primary">
          {count > 0 ? countText(count) : ""}
        </p>
        {count === 0 ? (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {copy.empty}
          </p>
        ) : (
          <div className="mt-4 max-h-[50vh] overflow-y-auto pr-1">
            <SelectedList zones={zones} onRemove={onRemove} />
          </div>
        )}
        {notice && (
          <p role="status" className="mt-3 text-sm text-destructive">
            {notice}
          </p>
        )}
        <div className="mt-5 flex flex-col gap-2">
          {continueButton}
          {count > 0 && (
            <Button
              type="button"
              variant="ghost"
              onClick={onClear}
              className="h-11 rounded-full text-sm font-semibold text-primary"
            >
              {copy.clearAll}
            </Button>
          )}
        </div>
      </aside>

      {/* Mobile bottom bar */}
      <AnimatePresence>
        {count > 0 && (
          <motion.div
            key="tray-mobile"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 48 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : 48 }}
            transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASE }}
            role="region"
            aria-label={copy.ariaLabel}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-lift lg:hidden"
          >
            {expanded && (
              <div id={listId} className="mb-3 max-h-[40vh] overflow-y-auto">
                <SelectedList zones={zones} onRemove={onRemove} />
                <Button
                  type="button"
                  variant="ghost"
                  onClick={onClear}
                  className="mt-2 h-11 rounded-full px-3 text-sm font-semibold text-primary"
                >
                  {copy.clearAll}
                </Button>
              </div>
            )}
            {notice && (
              <p role="status" className="mb-2 text-sm text-destructive">
                {notice}
              </p>
            )}
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={listId}
                aria-label={expanded ? copy.hideList : copy.showList}
                onClick={() => setExpanded((value) => !value)}
                className="flex min-h-11 flex-1 items-center gap-2 rounded-xl text-left text-sm font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <ChevronUp
                  aria-hidden="true"
                  className={cn("size-4 transition-transform motion-reduce:transition-none", expanded && "rotate-180")}
                />
                <span role="status" aria-live="polite">
                  {countText(count)}
                </span>
              </button>
              {continueButton}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
