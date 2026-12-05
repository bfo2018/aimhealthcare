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
import { Icon } from "@/components/Icon";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { siteConfig } from "@/lib/data";
import {
  fillApp,
  type JoinDoctorPageContent,
  type PartnerStep,
} from "@/lib/join-content";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Same pattern as `components/franchise/FranchiseTimeline`: a vertical
 * timeline whose line is drawn by scroll progress and whose steps fade and
 * rise in, parts staggered. Steps are shorter here (this page is short and
 * focused) and carry no "what you need" box. Only opacity and transform
 * animate; with reduced motion the line is drawn in full and nothing moves.
 */
function TimelineItem({
  step,
  index,
  isLast,
  stepLabel,
}: {
  step: PartnerStep;
  index: number;
  isLast: boolean;
  stepLabel: string;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLLIElement>(null);

  // 0 when this step's top reaches the "reading line" (60% down the screen),
  // 1 when its bottom does. The line below the node is drawn by it, so it
  // reaches the next node exactly as that step arrives.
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
    visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.09 } },
  };
  const child: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: reduceMotion ? { duration: 0 } : { duration: 0.5, ease: EASE },
    },
  };

  const description = fillApp(step.description, siteConfig.partnerApp.name);

  return (
    <li
      ref={ref}
      data-accent="primary"
      className="relative flex min-h-[34svh] gap-5 sm:gap-8"
    >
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
            reduceMotion ? undefined : { opacity: nodeActive, scale: nodeScale }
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
        className="relative min-w-0 flex-1 pb-12"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 right-0 hidden text-8xl leading-none font-extrabold text-primary/8 select-none lg:block"
        >
          {index + 1}
        </span>

        <motion.p
          variants={child}
          className="relative pt-1 text-xs font-bold tracking-wide text-tone-ink uppercase"
        >
          {stepLabel} {index + 1}
        </motion.p>
        <motion.h3
          variants={child}
          className="relative mt-2 max-w-xl text-xl font-extrabold sm:text-2xl"
        >
          {step.title}
        </motion.h3>
        <motion.p
          variants={child}
          className="relative mt-2 max-w-xl text-base leading-relaxed text-muted-foreground"
        >
          {description}
        </motion.p>
      </motion.div>
    </li>
  );
}

export function PartnerTimeline({
  content,
}: {
  content: JoinDoctorPageContent["process"];
}) {
  const { intro, steps } = content;
  return (
    <section
      id={content.sectionId}
      aria-labelledby={intro.headingId}
      className="bg-surface section-y"
    >
      <div className="layout-container">
        <SectionHeader
          headingId={intro.headingId}
          eyebrow={intro.eyebrow}
          title={intro.title}
          description={intro.description}
        />
        <ol
          aria-label={content.timelineLabel}
          className="mx-auto mt-12 max-w-3xl sm:mt-16"
        >
          {steps.map((step, index) => (
            <TimelineItem
              key={step.id}
              step={step}
              index={index}
              isLast={index === steps.length - 1}
              stepLabel={content.stepLabel}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
