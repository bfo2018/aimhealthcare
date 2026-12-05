"use client";

import {
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { At } from "@/components/story/fx";
import { cn } from "@/lib/utils";

/**
 * Frame for the looping hero illustrations on /join/pharmacy and
 * /join/driver. Like the doctor hero, the motion is one calm CSS loop (see
 * "Partner loop illustrations" in app/globals.css): every part (`Lp`) names
 * its own keyframes on the shared 11 s timeline. Opacity and transform only
 * (plus the route's stroke-dashoffset), switched on by `data-loop-live`
 * inside a no-preference media query.
 *
 * With reduced motion, or before the page is interactive, you see the
 * finished frame. It runs only while on screen and while the tab is visible,
 * and the Pause button stops everything (WCAG 2.2.2).
 *
 * Decorative: the SVG is hidden from assistive tech and the figure carries
 * the description. Colours come from the surrounding `data-accent` block.
 */

const VIEWBOX = "0 0 400 300";

function subscribeVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function useTabVisible() {
  return useSyncExternalStore(
    subscribeVisibility,
    () => document.visibilityState === "visible",
    () => true,
  );
}

/**
 * An animated part of the scene. `a` names its keyframes ("ring" ->
 * `lp-ring`, several names allowed). `d` delays it, `t` sets its duration
 * (for always-on accents), `sh` shifts a shared motion later, `vars` adds
 * CSS variables. Never put an SVG `transform` on this group: position with
 * `At` inside it.
 */
export function Lp({
  a,
  d,
  t,
  sh,
  vars,
  children,
}: {
  a: string;
  d?: number;
  t?: number;
  sh?: number;
  vars?: Record<string, string | number>;
  children: ReactNode;
}) {
  const style: Record<string, string | number> = { ...vars };
  if (d !== undefined) style["--d"] = `${d}s`;
  if (t !== undefined) style["--t"] = `${t}s`;
  if (sh !== undefined) style["--sh"] = `${sh}s`;
  const names = a
    .split(" ")
    .map((name) => `lp-${name}`)
    .join(" ");
  return (
    <g className={cn("lp", names)} style={style as CSSProperties}>
      {children}
    </g>
  );
}

/** A small accent (plus sign, pill or dot) that drifts up slowly and fades. */
export function Drift({
  x,
  y,
  kind,
  d = 0,
  t = 8,
  fx = 6,
}: {
  x: number;
  y: number;
  kind: "plus" | "pill" | "dot";
  d?: number;
  t?: number;
  fx?: number;
}) {
  return (
    <Lp a="float" d={d} t={t} vars={{ "--fx": `${fx}px` }}>
      <At x={x} y={y}>
        {kind === "plus" && (
          <path
            d="M-2.5 -8h5v5.5h5.5v5h-5.5v5.5h-5v-5.5h-5.5v-5h5.5z"
            className="fill-tone"
          />
        )}
        {kind === "pill" && (
          <g transform="rotate(-35)">
            <rect x="-9" y="-4" width="18" height="8" rx="4" className="fill-tone" />
            <rect x="0" y="-4" width="9" height="8" rx="4" fill="#fff" opacity=".5" />
          </g>
        )}
        {kind === "dot" && <circle r="4" className="fill-tone" />}
      </At>
    </Lp>
  );
}

/** A progress bar that fills across the loop (finished frame: full). */
export function LoopBar({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="5" rx="2.5" fill="#fff" opacity=".75" />
      <Lp a="bar">
        <rect x={x} y={y} width={w} height="5" rx="2.5" className="fill-tone-solid" />
      </Lp>
    </g>
  );
}

export function PartnerLoopFrame({
  label,
  pauseLabel,
  playLabel,
  children,
}: {
  label: string;
  pauseLabel: string;
  playLabel: string;
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.2 });
  const tabVisible = useTabVisible();
  const [paused, setPaused] = useState(false);

  const frozen = !inView || !tabVisible || paused;

  return (
    <div
      ref={rootRef}
      data-accent="success"
      data-story
      data-story-live=""
      data-story-paused={frozen ? "true" : undefined}
      data-loop
      data-loop-live=""
      data-loop-paused={frozen ? "true" : undefined}
      className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-linear-to-br from-white to-tone-soft ring-1 ring-tone/15"
    >
      {/* The picture is described once; the button below stays reachable. */}
      <div role="img" aria-label={label} className="size-full">
        <svg
          viewBox={VIEWBOX}
          focusable="false"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid meet"
          className="block size-full"
        >
          {children}
        </svg>
      </div>

      {/* Hidden for reduced motion: nothing moves, so there is nothing to pause. */}
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? playLabel : pauseLabel}
        className="absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-full bg-white/90 text-tone-ink shadow-soft outline-none transition-colors hover:bg-white focus-visible:ring-3 focus-visible:ring-ring/60 motion-reduce:hidden"
      >
        {paused ? (
          <Play aria-hidden="true" className="size-4" />
        ) : (
          <Pause aria-hidden="true" className="size-4" />
        )}
      </button>
    </div>
  );
}
