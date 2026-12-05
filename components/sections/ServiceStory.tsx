"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { getStoryScenes, storyUi } from "@/lib/service-stories";
import type { ServiceId } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Animated story for one service: a looping scene (patient and provider
 * acting out the real flow) next to the same steps as text. The active scene
 * highlights its step, with a progress bar in the service accent colour.
 *
 * - Steps come from `lib/data.ts` (passed in by the server); scenes come from
 *   `lib/service-stories.ts` and point at steps by index.
 * - The animated stage is a separate chunk (next/dynamic, ssr: false). The
 *   server renders a static first frame (`children`, a <StoryPoster>) so the
 *   box never changes size.
 * - Plays only while in view and while the tab is visible; hovering or
 *   keyboard-focusing it, or the Pause button, stops autoplay. Steps are
 *   buttons: click one to jump to it.
 * - prefers-reduced-motion: no autoplay and no movement; each step shows the
 *   final frame of its scene.
 * - Colours: it sits inside the service's `data-accent` block.
 */

const StoryStage = dynamic(() => import("@/components/story/StoryStage"), {
  ssr: false,
});

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(callback: () => void) {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useReducedMotionPreference() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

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

type PlayMode = "auto" | "paused" | "playing";

export function ServiceStory({
  serviceId,
  steps,
  heading,
  flipped = false,
  children,
}: {
  serviceId: ServiceId;
  /** Step text, in order (from `lib/data.ts` via `getStorySteps`). */
  steps: string[];
  /** Heading above the steps (e.g. "How it works"). */
  heading: string;
  /** Scene on the left (true) or the right (false) on large screens. */
  flipped?: boolean;
  /** Static first frame rendered by the server (<StoryPoster>). */
  children?: ReactNode;
}) {
  const scenes = useMemo(() => getStoryScenes(serviceId), [serviceId]);
  const reduced = useReducedMotionPreference();
  const tabVisible = useTabVisible();

  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.35 });
  const nearView = useInView(rootRef, { once: true, margin: "300px 0px" });

  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<PlayMode>("auto");
  const [hovered, setHovered] = useState(false);
  const [ready, setReady] = useState(false);
  /** Paused and then jumped: show the new scene as a still frame. */
  const [still, setStill] = useState(false);

  const activeStep = scenes[index].step;
  const markReady = useCallback(() => setReady(true), []);

  /* Scene ranges per step, for jumping and the progress bar. */
  const stepScenes = useMemo(
    () =>
      steps.map((_, step) =>
        scenes
          .map((scene, sceneIndex) => ({ scene, sceneIndex }))
          .filter((item) => item.scene.step === step),
      ),
    [steps, scenes],
  );

  const running =
    ready &&
    !reduced &&
    inView &&
    tabVisible &&
    (mode === "playing" || (mode === "auto" && !hovered));
  const frozen = !inView || !tabVisible || mode === "paused";
  /** What the Pause/Play button reflects. */
  const playing = !reduced && mode !== "paused" && (mode === "playing" || !hovered);

  /* --- timer: advances scenes and fills the active step's bar ---------- */
  const elapsed = useRef(0);
  const bars = useRef(new Set<HTMLElement>());
  const registerBar = useCallback((element: HTMLElement | null) => {
    if (!element) return;
    bars.current.add(element);
    return () => {
      bars.current.delete(element);
    };
  }, []);

  const paintBar = useCallback(() => {
    const group = stepScenes[scenes[index].step];
    if (!group) return;
    const total = group.reduce((sum, item) => sum + item.scene.durationMs, 0);
    const before = group
      .filter((item) => item.sceneIndex < index)
      .reduce((sum, item) => sum + item.scene.durationMs, 0);
    const progress = Math.min(1, (before + elapsed.current) / total);
    bars.current.forEach((bar) => {
      bar.style.transform = `scaleX(${progress})`;
    });
  }, [index, scenes, stepScenes]);

  useEffect(() => {
    paintBar();
  }, [paintBar, activeStep]);

  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current += now - last;
      last = now;
      if (elapsed.current >= scenes[index].durationMs) {
        elapsed.current = 0;
        setStill(false);
        setIndex((current) => (current + 1) % scenes.length);
        return; // the effect restarts with the new scene
      }
      paintBar();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, index, scenes, paintBar]);

  /* --- interaction ------------------------------------------------------- */
  const jump = useCallback(
    (step: number) => {
      const group = stepScenes[step];
      if (!group?.length) return;
      // Reduced motion: a step is one still image, the end of its scene.
      const target = reduced ? group[group.length - 1] : group[0];
      elapsed.current = 0;
      setIndex(target.sceneIndex);
      setStill(mode === "paused");
    },
    [reduced, stepScenes, mode],
  );

  const togglePlay = () => {
    if (playing) {
      setMode("paused");
    } else {
      setMode("playing");
      setStill(false);
    }
  };

  const releasePointer = () => {
    setHovered(false);
    setMode((current) => (current === "playing" ? "auto" : current));
  };

  const live = !reduced && !still;

  const stepButton = (step: number, text: string, layout: "list" | "stepper") => {
    const active = step === activeStep;
    const done = !reduced && step < activeStep;
    if (layout === "stepper") {
      return (
        <button
          type="button"
          aria-label={`${storyUi.stepWord} ${step + 1}: ${text}`}
          aria-current={active ? "step" : undefined}
          onClick={() => jump(step)}
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/60 motion-reduce:transition-none",
            active
              ? "bg-tone-solid text-tone-on"
              : done
                ? "bg-tone/25 text-tone-ink"
                : "bg-white text-tone-ink ring-1 ring-tone/25",
          )}
        >
          {step + 1}
        </button>
      );
    }
    return (
      <button
        type="button"
        aria-current={active ? "step" : undefined}
        onClick={() => jump(step)}
        className={cn(
          "flex min-h-14 w-full items-start gap-3 rounded-2xl p-3.5 text-left text-base outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/60 motion-reduce:transition-none",
          active
            ? "bg-white shadow-soft"
            : "bg-white/55 hover:bg-white/80",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "mt-px flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors motion-reduce:transition-none",
            active ? "bg-tone-solid text-tone-on" : "bg-tone-soft text-tone-ink",
          )}
        >
          {step + 1}
        </span>
        <span className="min-w-0 flex-1">
          <span className={cn("block leading-relaxed", active ? "font-semibold" : "text-foreground/75")}>
            {text}
          </span>
          {active && !reduced && (
            <span
              aria-hidden="true"
              className="mt-2.5 block h-1 overflow-hidden rounded-full bg-tone/15"
            >
              <span
                ref={registerBar}
                className="block h-full origin-left rounded-full bg-tone will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </span>
          )}
        </span>
      </button>
    );
  };

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={heading}
      data-story-paused={frozen ? "true" : undefined}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={releasePointer}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) setHovered(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) releasePointer();
      }}
      className="rounded-3xl bg-tone-soft p-3 sm:p-6 lg:p-8"
    >
      <p className="sr-only">
        {storyUi.summaryLead}{" "}
        {steps.map((step, i) => `${i + 1}. ${step}.`).join(" ")}
      </p>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
        {/* Scene */}
        <div className={cn("relative", flipped ? "lg:order-1" : "lg:order-2")}>
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-linear-to-br from-white/85 to-white/35 ring-1 ring-tone/10">
            {/* Static first frame; fades away once the animated stage is up */}
            <div
              className={cn(
                "absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none",
                ready && "opacity-0",
              )}
            >
              {children}
            </div>
            {nearView && (
              <StoryStage
                serviceId={serviceId}
                index={index}
                animate={live}
                reduced={reduced}
                onReady={markReady}
              />
            )}
            {!reduced && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? storyUi.pause : storyUi.play}
                className="absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-full bg-white/90 text-tone-ink shadow-soft outline-none transition-colors hover:bg-white focus-visible:ring-3 focus-visible:ring-ring/60 motion-reduce:transition-none"
              >
                {playing ? (
                  <Pause aria-hidden="true" className="size-4" />
                ) : (
                  <Play aria-hidden="true" className="size-4" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Steps */}
        <div className={flipped ? "lg:order-2" : "lg:order-1"}>
          <h3 className="hidden text-sm font-bold lg:block">{heading}</h3>

          {/* Desktop: the full list */}
          <ol className="mt-3 hidden space-y-2.5 lg:block">
            {steps.map((text, step) => (
              <li key={step}>{stepButton(step, text, "list")}</li>
            ))}
          </ol>

          {/* Mobile: compact stepper with the active step's text */}
          <div className="lg:hidden">
            <ol className="flex items-center justify-center gap-2">
              {steps.map((text, step) => (
                <li key={step} className="flex items-center gap-2">
                  {stepButton(step, text, "stepper")}
                  {step < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-0.5 w-8 rounded-full sm:w-12",
                        step < activeStep && !reduced ? "bg-tone/40" : "bg-tone/15",
                      )}
                    />
                  )}
                </li>
              ))}
            </ol>
            <p className="mt-3.5 min-h-12 rounded-2xl bg-white p-3.5 text-center text-sm font-semibold leading-snug shadow-soft">
              {steps[activeStep]}
            </p>
            {!reduced && (
              <span
                aria-hidden="true"
                className="mx-auto mt-3 block h-1 max-w-48 overflow-hidden rounded-full bg-tone/15"
              >
                <span
                  ref={registerBar}
                  className="block h-full origin-left rounded-full bg-tone will-change-transform"
                  style={{ transform: "scaleX(0)" }}
                />
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
