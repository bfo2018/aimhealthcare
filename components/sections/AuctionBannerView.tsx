"use client";

import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarClock } from "lucide-react";
import type { AuctionBannerContent } from "@/lib/franchise-content";
import { fill } from "@/lib/zone-utils";

/** One auction (or several that start together), ready to display. */
export interface AuctionGroup {
  id: string;
  title: string;
  startsAtIso: string;
  /** Epoch milliseconds. */
  startsAt: number;
  endsAt: number;
  /** Start time formatted in India time, e.g. "10 Dec 2026, 10:00 am IST". */
  startText: string;
  zones: { id: string; label: string }[];
}

const MAX_ZONE_CHIPS = 6;
const EASE = [0.22, 1, 0.36, 1] as const;

/* A shared "current second". Null on the server and during hydration, so the
   server HTML never contains a time that would differ on the client. */
const readSecond = () => Math.floor(Date.now() / 1000) * 1000;
function subscribeToClock(onTick: () => void) {
  const timer = window.setInterval(onTick, 250);
  return () => window.clearInterval(timer);
}
const readServerClock = () => null;

const pad = (value: number) => String(value).padStart(2, "0");

function splitDuration(ms: number) {
  const total = Math.floor(ms / 1000);
  return {
    days: Math.floor(total / 86_400),
    hours: Math.floor((total % 86_400) / 3_600),
    minutes: Math.floor((total % 3_600) / 60),
    seconds: total % 60,
  };
}

/**
 * Premium "upcoming auction" banner with a live countdown.
 *
 * It decides what to show from the visitor's clock:
 *  - before the start: a countdown (days, hours, minutes, seconds);
 *  - at the start time it flips to "live";
 *  - after the end time that auction disappears (the next one, if any, shows;
 *    otherwise the banner renders nothing).
 *
 * Only opacity and transform are animated; reduced motion gets no movement.
 * The digits are not announced every second (`role="timer"` is not live), but
 * the flip to "live" is announced politely.
 */
export function AuctionBannerView({
  groups,
  content,
  cta,
}: {
  groups: AuctionGroup[];
  content: AuctionBannerContent;
  /** The "Register on the bidding platform" button, built on the server. */
  cta: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  const now = useSyncExternalStore<number | null>(
    subscribeToClock,
    readSecond,
    readServerClock,
  );

  const group =
    now === null ? groups[0] : groups.find((item) => item.endsAt > now);
  if (!group) return null;

  const live = now !== null && now >= group.startsAt;
  const time = now === null ? null : splitDuration(group.startsAt - now);
  const units = [
    { label: content.units.days, value: time?.days },
    { label: content.units.hours, value: time?.hours },
    { label: content.units.minutes, value: time?.minutes },
    { label: content.units.seconds, value: time?.seconds },
  ];

  const shownZones = group.zones.slice(0, MAX_ZONE_CHIPS);
  const hiddenZones = group.zones.length - shownZones.length;

  const fade = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduceMotion ? 0 : -6 },
    transition: { duration: reduceMotion ? 0 : 0.3, ease: EASE },
  };

  return (
    <section
      aria-label={content.ariaLabel}
      className="layout-container py-6 sm:py-8"
    >
      <div className="relative isolate overflow-hidden rounded-3xl bg-brand-gradient p-6 text-white shadow-lift sm:p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -top-24 -right-16 size-72 rounded-full bg-white/10" />
          <div className="absolute -bottom-32 -left-12 size-80 rounded-full bg-black/10" />
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-semibold">
              <CalendarClock aria-hidden="true" className="size-3.5" />
              {content.eyebrow}
            </span>

            <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
              {group.title}
            </h2>

            <div className="mt-5">
              <p className="text-xs font-semibold tracking-wide text-white/80 uppercase">
                {content.zonesLabel}
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {shownZones.map((zone) => (
                  <li key={zone.id}>
                    <Link
                      href={`/franchise/zones/${zone.id}`}
                      className="inline-flex rounded-full bg-white/15 px-3 py-1.5 text-sm font-semibold ring-1 ring-white/25 outline-none transition-colors ring-inset hover:bg-white/25 focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {zone.label}
                    </Link>
                  </li>
                ))}
                {hiddenZones > 0 && (
                  <li className="inline-flex items-center px-1 text-sm font-semibold text-white/90">
                    {fill(content.moreZones, { count: hiddenZones })}
                  </li>
                )}
              </ul>
            </div>

            <p className="mt-5 text-sm text-white/90">
              <span className="font-semibold">{content.startLabel}:</span>{" "}
              <time dateTime={group.startsAtIso}>{group.startText}</time>
            </p>
          </div>

          <div aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {live ? (
                <motion.div
                  key="live"
                  {...fade}
                  className="rounded-2xl bg-white/12 p-6 text-center ring-1 ring-white/20 ring-inset backdrop-blur sm:p-8"
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-primary">
                    <span aria-hidden="true" className="relative flex size-2">
                      <span className="absolute inline-flex size-full rounded-full bg-primary opacity-60 motion-safe:animate-ping" />
                      <span className="relative inline-flex size-2 rounded-full bg-primary" />
                    </span>
                    {content.live.badge}
                  </span>
                  <p className="mt-4 text-xl font-extrabold">
                    {content.live.title}
                  </p>
                  <p className="mt-1 text-sm text-white/90">
                    {content.live.text}
                  </p>
                  <div className="mt-5 flex justify-center">{cta}</div>
                </motion.div>
              ) : (
                <motion.div key="countdown" {...fade}>
                  <p className="text-center text-xs font-semibold tracking-wide text-white/80 uppercase lg:text-left">
                    {content.startsInLabel}
                  </p>
                  <div
                    role="timer"
                    aria-label={content.countdownLabel}
                    className="mt-3 grid grid-cols-4 gap-2 sm:gap-3"
                  >
                    {units.map((unit) => (
                      <div
                        key={unit.label}
                        className="rounded-2xl bg-white/12 px-1 py-3 text-center ring-1 ring-white/20 ring-inset backdrop-blur sm:py-4"
                      >
                        <div className="text-2xl leading-none font-extrabold tabular-nums sm:text-4xl">
                          {unit.value === undefined ? "--" : pad(unit.value)}
                        </div>
                        <div className="mt-2 text-[0.65rem] font-semibold tracking-wide text-white/85 uppercase sm:text-xs">
                          {unit.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex justify-center lg:justify-start">
                    {cta}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
