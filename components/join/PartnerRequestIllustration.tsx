"use client";

import { useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { Avatar, Character } from "@/components/story/Character";
import { At } from "@/components/story/fx";
import {
  Card,
  Check,
  LINE,
  Lines,
  MUTE_2,
  OK,
  Phone,
  RED,
} from "@/components/story/props";

/**
 * Hero illustration for /join/doctor: a doctor's phone rings with a request,
 * the doctor accepts it, a small checkmark appears, and it loops calmly.
 *
 * Built from the story Character and props. The motion is the CSS in
 * app/globals.css ("Partner request illustration"): transform and opacity
 * only, switched on by `data-partner-live` inside a no-preference media query.
 * With reduced motion, or before the page is interactive, you see the finished
 * frame (request accepted, checkmark shown). It runs only while on screen and
 * while the tab is visible, and the Pause button stops it (WCAG 2.2.2).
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

function Backdrop() {
  return (
    <g className="fill-tone">
      <circle cx="285" cy="150" r="125" opacity=".07" />
      <circle cx="70" cy="70" r="46" opacity=".06" />
      <g opacity=".16">
        <path d="M34 214h8v-8h8v8h8v8h-8v8h-8v-8h-8z" />
        <circle cx="372" cy="238" r="4" />
        <circle cx="350" cy="258" r="2.5" />
      </g>
    </g>
  );
}

/**
 * What the phone screen shows while the request is waiting. Kept in the upper
 * part of the screen: the doctor's hand covers its lower left corner.
 */
function RequestScreen() {
  return (
    <g className="pr pr-request">
      <Avatar role="patient" cx={18.5} cy={15} r={9} bg={MUTE_2} />
      <Lines x={7} y={29} widths={[24, 16]} gap={7} />
      <circle cx="10" cy="47" r="6.5" fill={RED} />
      <g className="pr pr-press">
        <circle cx="28" cy="47" r="6.5" fill={OK} />
        <path
          d="M24.8 47.2L27 49.4L31.4 44.8"
          fill="none"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="pr pr-tap">
        <circle cx="28" cy="47" r="10" fill="none" className="stroke-tone" strokeWidth="1.6" />
        <circle cx="28" cy="47" r="3.5" className="fill-tone" opacity=".8" />
      </g>
    </g>
  );
}

/** What the phone screen shows once the request is accepted (the finished frame). */
function AcceptedScreen() {
  return (
    <g className="pr pr-pop">
      <Check cx={18.5} cy={22} r={12} />
      <Lines x={8} y={40} widths={[22, 14]} gap={7} />
    </g>
  );
}

function Scene() {
  return (
    <g>
      <Backdrop />

      {/* Rings that spread out from the phone while it rings. */}
      {[0, 0.6, 1.2].map((delay) => (
        <g
          key={delay}
          className="pr pr-ring"
          style={{ "--d": `${delay}s` } as CSSProperties}
        >
          <circle cx="175" cy="199" r="30" fill="none" className="stroke-tone" strokeWidth="3" />
        </g>
      ))}

      <Character role="doctor" pose="phone" x={62} y={84} s={1.2}>
        <g className="pr pr-vib">
          <Phone x={94} y={96} w={44} h={76}>
            <RequestScreen />
            <AcceptedScreen />
          </Phone>
        </g>
      </Character>

      {/* The incoming request, which turns into a checkmark once accepted. */}
      <g className="pr pr-chip">
        <Card x={232} y={70} w={140} h={58} r={18}>
          <Avatar role="patient" cx={30} cy={29} r={17} bg={MUTE_2} />
          <Lines x={56} y={21} widths={[64, 44]} gap={11} />
          <circle cx="124" cy="29" r="5" fill={OK} />
        </Card>
      </g>
      <g className="pr pr-pop">
        <At x={302} y={99}>
          <circle r="31" fill="#1F2937" opacity=".08" cy="3" />
          <circle r="30" fill="#fff" stroke={LINE} strokeWidth="1.2" />
          <Check cx={0} cy={0} r={20} />
        </At>
      </g>
    </g>
  );
}

export function PartnerRequestIllustration({
  label,
  pauseLabel,
  playLabel,
}: {
  label: string;
  pauseLabel: string;
  playLabel: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.2 });
  const tabVisible = useTabVisible();
  const [paused, setPaused] = useState(false);

  const frozen = !inView || !tabVisible || paused;

  return (
    <div
      ref={rootRef}
      data-accent="primary"
      data-story
      data-story-live=""
      data-story-paused={frozen ? "true" : undefined}
      data-partner
      data-partner-live=""
      data-partner-paused={frozen ? "true" : undefined}
      className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-linear-to-br from-white to-primary-soft ring-1 ring-primary/10"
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
          <Scene />
        </svg>
      </div>

      {/* Hidden for reduced motion: nothing moves, so there is nothing to pause. */}
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? playLabel : pauseLabel}
        className="absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-full bg-white/90 text-primary shadow-soft outline-none transition-colors hover:bg-white focus-visible:ring-3 focus-visible:ring-ring/60 motion-reduce:hidden"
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
