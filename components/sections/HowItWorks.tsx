"use client";

import { useEffect, useRef, type RefObject } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, Truck } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Icon } from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { getApp, howItWorks, type HowItWorksStep } from "@/lib/data";

/** Keeps a motion value in sync with an element's width or height. */
function useTrackLength(
  ref: RefObject<HTMLElement | null>,
  axis: "width" | "height",
  target: MotionValue<number>,
) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      target.set(
        axis === "width" ? entry.contentRect.width : entry.contentRect.height,
      );
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, axis, target]);
}

function StepNode({
  step,
  threshold,
  progress,
}: {
  step: HowItWorksStep;
  /** Line progress (0–1) at which this step becomes active. */
  threshold: number;
  progress: MotionValue<number>;
}) {
  // Fully active once the drawn line reaches the node.
  const active = useTransform(progress, [threshold - 0.08, threshold], [0, 1], {
    clamp: true,
  });
  const scale = useTransform(active, [0, 1], [0.8, 1]);

  return (
    <div data-accent={step.accent} className="relative z-10 size-14 shrink-0">
      <span className="absolute inset-0 flex items-center justify-center rounded-2xl border-2 border-border bg-card text-muted-foreground shadow-soft">
        <Icon name={step.icon} className="size-6" strokeWidth={1.75} />
      </span>
      <motion.span
        style={{ opacity: active, scale }}
        className="absolute inset-0 flex items-center justify-center rounded-2xl bg-tone-solid text-tone-on shadow-lift"
      >
        <Icon name={step.icon} className="size-6" strokeWidth={1.75} />
      </motion.span>
    </div>
  );
}

function DeliveryIcon() {
  return (
    <span
      aria-hidden="true"
      className="flex size-9 items-center justify-center rounded-full border border-border bg-white text-tone-ink shadow-lift"
    >
      <Truck className="size-4.5" strokeWidth={1.75} />
    </span>
  );
}

export function HowItWorks({ showCta = true }: { showCta?: boolean }) {
  const { steps } = howItWorks;
  const reduceMotion = useReducedMotion();
  const flowRef = useRef<HTMLOListElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const verticalTrackRef = useRef<HTMLDivElement>(null);

  // Raw scroll progress through the flow, eased with a spring. For reduced
  // motion the line is simply drawn in full, with no scroll-linked movement.
  const { scrollYProgress } = useScroll({
    target: flowRef,
    offset: ["start 70%", "end 60%"],
  });
  const target = useMotionValue(0);
  const eased = useSpring(target, { stiffness: 110, damping: 28, mass: 0.5 });
  const progress = reduceMotion ? target : eased;

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    target.set(reduceMotion ? 1 : value);
  });
  useEffect(() => {
    if (reduceMotion) target.set(1);
  }, [reduceMotion, target]);

  // Delivery icon travels the full length of whichever line is visible.
  const trackWidth = useMotionValue(0);
  const trackHeight = useMotionValue(0);
  useTrackLength(horizontalTrackRef, "width", trackWidth);
  useTrackLength(verticalTrackRef, "height", trackHeight);
  const iconX = useTransform(
    [progress, trackWidth],
    ([p, w]: number[]) => p * w,
  );
  const iconY = useTransform(
    [progress, trackHeight],
    ([p, h]: number[]) => p * h,
  );

  return (
    <section
      id={howItWorks.id}
      aria-labelledby="how-it-works-heading"
      className="bg-surface section-y"
    >
      <div className="layout-container">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground">
            {howItWorks.eyebrow}
          </span>
          <h2
            id="how-it-works-heading"
            className="mt-5 text-3xl font-extrabold sm:text-4xl"
          >
            {howItWorks.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {howItWorks.description}
          </p>
        </FadeIn>

        <ol
          ref={flowRef}
          data-accent={howItWorks.accent}
          className="relative mt-14 grid auto-rows-fr sm:mt-20 lg:grid-cols-4"
        >
          {/* Horizontal line (desktop): spans node 1 centre → node 4 centre */}
          <div
            ref={horizontalTrackRef}
            aria-hidden="true"
            className="absolute top-7 left-[12.5%] hidden h-1 w-3/4 -translate-y-1/2 lg:block"
          >
            <div className="absolute inset-0 rounded-full bg-border" />
            <motion.div
              style={{ scaleX: progress }}
              className="absolute inset-0 origin-left rounded-full bg-tone"
            />
            <motion.div
              style={{ x: iconX }}
              className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2"
            >
              <DeliveryIcon />
            </motion.div>
          </div>

          {/* Vertical line (mobile / tablet) */}
          <div
            ref={verticalTrackRef}
            aria-hidden="true"
            className="absolute top-7 left-[26px] h-3/4 w-1 lg:hidden"
          >
            <div className="absolute inset-0 rounded-full bg-border" />
            <motion.div
              style={{ scaleY: progress }}
              className="absolute inset-0 origin-top rounded-full bg-tone"
            />
            <motion.div
              style={{ y: iconY }}
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <DeliveryIcon />
            </motion.div>
          </div>

          {steps.map((step, index) => {
            const app = step.appId ? getApp(step.appId) : null;
            return (
              <FadeIn
                as="li"
                key={step.id}
                delay={index * 0.08}
                className="flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:gap-6 lg:px-4 lg:pb-0 lg:text-center"
              >
                <StepNode
                  step={step}
                  threshold={index / (steps.length - 1)}
                  progress={progress}
                />
                <div data-accent={step.accent} className="pt-1 lg:pt-0">
                  <p className="text-xs font-bold tracking-wide text-tone-ink uppercase">
                    {howItWorks.stepLabel} {index + 1}
                  </p>
                  <h3 className="mt-1 text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                  {app && (
                    <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-tone-soft px-2.5 py-1 text-xs font-semibold text-tone-ink">
                      <Icon name={app.icon} className="size-3.5" />
                      {app.name}
                    </p>
                  )}
                </div>
              </FadeIn>
            );
          })}
        </ol>

        {showCta && (
          <FadeIn className="mt-12 flex justify-center sm:mt-16">
            <Button
              asChild
              size="lg"
              data-accent={howItWorks.accent}
              className="h-12 rounded-full bg-tone px-7 text-sm font-semibold text-tone-on shadow-soft hover:bg-tone/90"
            >
              <Link href={howItWorks.cta.href}>
                {howItWorks.cta.label}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
