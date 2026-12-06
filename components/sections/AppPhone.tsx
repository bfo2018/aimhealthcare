"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { Icon } from "@/components/Icon";
import { PhoneFrame } from "@/components/sections/PhoneFrame";
import {
  screenshotCaption,
  type AppInfo,
} from "@/lib/data";

/**
 * Phone showing one home screen for the active app, or a CSS placeholder when
 * no real screen is set. Inherits tone from the nearest `data-accent` ancestor.
 * Tab changes keep a crossfade via the keyed image (and AppsTabs panel motion).
 */
export function AppPhone({ app }: { app: AppInfo }) {
  const { screenshot } = app;
  const screens = screenshot.screens;
  const reduceMotion = useReducedMotion();
  const active = screens[0] ?? null;

  if (!active) {
    return (
      <PhoneFrame
        role="img"
        aria-label={screenshot.alt}
        notch="punch"
        aspectClassName="aspect-[720/1256]"
        className="animate-float-slow motion-reduce:animate-none"
      >
        <div aria-hidden="true" className="flex flex-1 flex-col pt-5">
          <div className="bg-tone-solid px-4 pt-4 pb-5 text-tone-on">
            <span className="flex size-10 items-center justify-center rounded-xl bg-white/20">
              <Icon name={app.icon} className="size-5" />
            </span>
            <p className="mt-3 text-sm font-bold">{app.name}</p>
            <p className="text-[10px]">{app.audience}</p>
          </div>
          <div className="flex flex-1 flex-col gap-2.5 p-3.5">
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className="flex items-center gap-2.5 rounded-xl bg-white p-2.5 shadow-soft"
              >
                <span className="size-8 shrink-0 rounded-lg bg-tone-soft" />
                <span className="flex flex-1 flex-col gap-1.5">
                  <span className="h-2 w-3/4 rounded-full bg-muted" />
                  <span className="h-2 w-1/2 rounded-full bg-muted" />
                </span>
              </div>
            ))}
            <div className="mt-auto rounded-xl border border-dashed border-tone/40 bg-tone-soft px-3 py-3 text-center text-[10px] font-semibold text-tone-ink">
              {screenshot.placeholderLabel}
            </div>
          </div>
        </div>
      </PhoneFrame>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <PhoneFrame
        className="animate-float-slow motion-reduce:animate-none"
        screenClassName="relative"
        notch="punch"
        aspectClassName="aspect-[720/1256]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.src}
            initial={{ opacity: reduceMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: reduceMotion ? 1 : 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              sizes="(min-width: 640px) 272px, 248px"
              className="size-full object-cover object-top"
              loading="lazy"
            />
          </motion.div>
        </AnimatePresence>
      </PhoneFrame>

      <p className="max-w-[17rem] text-center text-[11px] text-muted-foreground">
        {screenshotCaption}
      </p>
    </div>
  );
}
