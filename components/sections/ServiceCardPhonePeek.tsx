"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import type { ServiceCardScreen } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Phone for home service cards. Shows the full original screenshot with
 * object-fit: contain (no crop). Parent supplies a consistent-height well;
 * the frame matches the screenshot aspect ratio and stays centered.
 * Fine-pointer hover / keyboard focus of the parent `.group` lifts the phone;
 * touch and prefers-reduced-motion stay static.
 */
export function ServiceCardPhonePeek({
  screen,
  className,
  frameClassName,
}: {
  screen: ServiceCardScreen;
  className?: string;
  /** Bezel colour tweak (e.g. on the red emergency card). */
  frameClassName?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "pointer-events-none relative flex h-full max-h-full w-auto max-w-full select-none justify-center",
        className,
      )}
    >
      <div
        className={cn(
          "relative h-full max-h-full w-auto max-w-full rounded-[1.65rem] bg-foreground p-[4px] shadow-lift ring-1 ring-foreground/20 transition-transform duration-500 ease-out will-change-transform motion-reduce:transition-none",
          !reduceMotion &&
            "[@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-1.5 [@media(hover:hover)_and_(pointer:fine)]:group-focus-within:-translate-y-1.5",
          frameClassName,
        )}
        style={{ aspectRatio: `${screen.width} / ${screen.height}` }}
      >
        <div className="relative size-full overflow-hidden rounded-[1.4rem] bg-muted/50">
          <span
            aria-hidden="true"
            className="absolute top-2 left-1/2 z-10 h-1.5 w-12 -translate-x-1/2 rounded-full bg-foreground/90"
          />
          <Image
            src={screen.src}
            alt={screen.alt}
            width={screen.width}
            height={screen.height}
            sizes="(max-width: 640px) 160px, 220px"
            loading="lazy"
            className="size-full object-contain object-center"
          />
        </div>
      </div>
    </div>
  );
}
