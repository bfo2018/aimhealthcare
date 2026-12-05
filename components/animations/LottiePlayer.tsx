"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { LottieSvgProps } from "lottie-react";
import { Icon } from "@/components/Icon";
import type { IconName } from "@/lib/icons";
import type { AccentColor } from "@/lib/data";
import { useLottieAvailable } from "@/components/providers/Providers";

// lottie-react touches `document`, and the JSON is only needed after the
// placeholder is on screen, so keep the player out of the server bundle and
// the initial client chunk.
const Lottie = dynamic<LottieSvgProps>(
  () => import("lottie-react").then((module) => module.LottieSvg),
  { ssr: false },
);

type LottieData = Record<string, unknown>;

// One request per file, shared by every player that asks for it.
const cache = new Map<string, Promise<LottieData | null>>();

function loadAnimation(src: string): Promise<LottieData | null> {
  let request = cache.get(src);
  if (!request) {
    request = fetch(src)
      .then((response) => {
        if (!response.ok) return null;
        return response.json() as Promise<LottieData>;
      })
      // Missing file, 404 HTML page, invalid JSON, offline… → placeholder.
      .catch(() => null);
    cache.set(src, request);
  }
  return request;
}

export interface LottiePlayerProps {
  /** Public path, e.g. `/lottie/doctor-video.json`. */
  src: string;
  /**
   * Accessible description. When omitted the animation is treated as purely
   * decorative and hidden from assistive technology.
   */
  label?: string;
  className?: string;
  /** Tone for the placeholder (`data-accent`). Inherits from a parent if omitted. */
  accent?: AccentColor;
  /** Icon shown in the placeholder while loading or if the file is missing. */
  placeholderIcon?: IconName;
  /** Only fetch once near the viewport. Set `false` for above-the-fold use. */
  lazy?: boolean;
  loop?: boolean;
  /**
   * `card` (default) is a tinted tile with a floating icon, for large slots.
   * `icon` is just the tinted icon, for small chips and badges.
   */
  placeholder?: "card" | "icon";
}

/**
 * Lazy-loaded Lottie animation with a graceful placeholder. The placeholder
 * is shown while the file loads and permanently if it doesn't exist, so pages
 * look right before real animation files are dropped into /public/lottie/.
 * Animation is paused on its first frame for users who prefer reduced motion.
 */
export function LottiePlayer({
  src,
  label,
  className,
  accent,
  placeholderIcon = "HeartPulse",
  lazy = true,
  loop = true,
  placeholder = "card",
}: LottiePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const nearViewport = useInView(containerRef, {
    once: true,
    margin: "200px",
  });
  const available = useLottieAvailable(src);
  const shouldLoad = available && (!lazy || nearViewport);

  const [loaded, setLoaded] = useState<{
    src: string;
    data: LottieData | null;
  } | null>(null);

  useEffect(() => {
    if (!shouldLoad) return;
    let cancelled = false;
    loadAnimation(src).then((data) => {
      if (!cancelled) setLoaded({ src, data });
    });
    return () => {
      cancelled = true;
    };
  }, [shouldLoad, src]);

  const animationData = loaded?.src === src ? loaded.data : null;

  return (
    <div
      ref={containerRef}
      data-accent={accent}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("relative aspect-square w-full", className)}
    >
      {animationData ? (
        <Lottie
          src={animationData}
          loop={loop && !reduceMotion}
          autoplay={!reduceMotion}
          className="size-full"
        />
      ) : placeholder === "icon" ? (
        <div
          data-lottie-placeholder=""
          className="flex size-full items-center justify-center text-tone-ink"
        >
          <Icon
            name={placeholderIcon}
            className="size-3/4"
            strokeWidth={1.75}
          />
        </div>
      ) : (
        <div
          data-lottie-placeholder=""
          className="flex size-full items-center justify-center rounded-3xl border border-dashed border-tone/25 bg-tone-soft"
        >
          <span className="animate-float flex size-1/3 min-h-12 min-w-12 items-center justify-center rounded-2xl bg-white text-tone-ink shadow-soft motion-reduce:animate-none">
            <Icon
              name={placeholderIcon}
              className="size-1/2"
              strokeWidth={1.75}
            />
          </span>
        </div>
      )}
    </div>
  );
}
