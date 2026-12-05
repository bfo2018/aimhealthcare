"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { ClipboardList } from "lucide-react";
import { Icon } from "@/components/Icon";
import type {
  HowItWorksPageContent,
  TimelineStep,
} from "@/lib/franchise-content";

const EASE = [0.22, 1, 0.36, 1] as const;

function TimelineItem({
  step,
  index,
  isLast,
  stepLabel,
  needLabel,
}: {
  step: TimelineStep;
  index: number;
  isLast: boolean;
  stepLabel: string;
  needLabel: string;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLLIElement>(null);

  // 0 when this step's top reaches the "reading line" (60% down the screen),
  // 1 when its bottom does. The line segment below the node is drawn by it,
  // so the line always reaches the next node exactly as that step arrives.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 60%", "end 60%"],
  });
  const eased = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.5,
  });
  const nodeActive = useTransform(eased, [0, 0.08], [0, 1], { clamp: true });
  const nodeScale = useTransform(nodeActive, [0, 1], [0.8, 1]);

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.09 },
    },
  };
  const child: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: reduceMotion ? { duration: 0 } : { duration: 0.55, ease: EASE },
    },
  };

  return (
    <li
      ref={ref}
      data-accent="primary"
      className="relative flex min-h-[75svh] gap-5 sm:gap-8"
    >
      {/* Line from this node to the next one. */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="absolute top-7 -bottom-7 left-[26px] w-1"
        >
          <div className="absolute inset-0 rounded-full bg-border" />
          <motion.div
            style={{ scaleY: reduceMotion ? 1 : eased }}
            className="absolute inset-0 origin-top rounded-full bg-brand-gradient"
          />
        </div>
      )}

      <div className="relative z-10 size-14 shrink-0">
        <span className="absolute inset-0 flex items-center justify-center rounded-2xl border-2 border-border bg-card text-muted-foreground shadow-soft">
          <Icon name={step.icon} className="size-6" strokeWidth={1.75} />
        </span>
        <motion.span
          style={
            reduceMotion
              ? undefined
              : { opacity: nodeActive, scale: nodeScale }
          }
          className="absolute inset-0 flex items-center justify-center rounded-2xl bg-tone text-tone-on shadow-lift"
        >
          <Icon name={step.icon} className="size-6" strokeWidth={1.75} />
        </motion.span>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        className="relative min-w-0 flex-1 pb-16"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 right-0 hidden text-[9rem] leading-none font-extrabold text-primary/8 select-none lg:block"
        >
          {index + 1}
        </span>

        <motion.p
          variants={child}
          className="relative text-xs font-bold tracking-wide text-tone-ink uppercase"
        >
          {stepLabel} {index + 1}
        </motion.p>
        <motion.h2
          variants={child}
          className="relative mt-2 max-w-xl text-2xl font-extrabold sm:text-3xl"
        >
          {step.title}
        </motion.h2>
        <motion.p
          variants={child}
          className="relative mt-3 max-w-xl text-base leading-relaxed text-muted-foreground"
        >
          {step.description}
        </motion.p>
        <motion.div
          variants={child}
          className="relative mt-6 flex max-w-xl items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-tone-soft text-tone-ink">
            <ClipboardList aria-hidden="true" className="size-4.5" />
          </span>
          <p className="text-sm leading-relaxed">
            <span className="block text-xs font-bold tracking-wide text-tone-ink uppercase">
              {needLabel}
            </span>
            <span className="text-muted-foreground">{step.need}</span>
          </p>
        </motion.div>
      </motion.div>
    </li>
  );
}

/**
 * Vertical timeline. Each step takes roughly one screen of scroll; the line
 * between nodes draws as you scroll and each step fades and rises in, its
 * parts staggered. Only opacity and transform animate. With reduced motion the
 * line is drawn in full and steps appear without movement.
 */
export function FranchiseTimeline({
  content,
}: {
  content: HowItWorksPageContent;
}) {
  return (
    <section className="section-y">
      <div className="layout-container">
        <ol
          aria-label={content.timelineLabel}
          className="mx-auto max-w-3xl"
        >
          {content.steps.map((step, index) => (
            <TimelineItem
              key={step.id}
              step={step}
              index={index}
              isLast={index === content.steps.length - 1}
              stepLabel={content.stepLabel}
              needLabel={content.needLabel}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
