"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Check, FileText } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeader } from "@/components/sections/SectionHeader";
import type { JoinPharmacyPageContent } from "@/lib/join-content";

/**
 * "Who can join" and "Documents you need" in one card, in the same style as
 * the role panel on /join/doctor (see RoleSwitcher), without tabs because
 * there is only one kind of partner. Points fade and rise one after another
 * when the card scrolls into view (transform and opacity only, no movement
 * for reduced motion).
 */
export function PartnerEligibility({
  content,
}: {
  content: JoinPharmacyPageContent["eligibility"];
}) {
  const reduceMotion = useReducedMotion();

  const panel: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.06,
        delayChildren: reduceMotion ? 0 : 0.1,
      },
    },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.35 },
    },
  };

  return (
    <section
      aria-labelledby={content.intro.headingId}
      className="bg-surface section-y"
    >
      <div className="layout-container">
        <SectionHeader
          headingId={content.intro.headingId}
          eyebrow={content.intro.eyebrow}
          title={content.intro.title}
          description={content.intro.description}
        />

        <FadeIn delay={0.1} className="mt-10 sm:mt-12">
          <motion.div
            data-accent="primary"
            variants={panel}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto grid max-w-4xl gap-8 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10 md:grid-cols-2 md:gap-12"
          >
            <div>
              <motion.h3
                variants={item}
                className="text-sm font-bold tracking-wide text-tone-ink uppercase"
              >
                {content.whoHeading}
              </motion.h3>
              <ul className="mt-5 space-y-4">
                {content.who.map((point) => (
                  <motion.li
                    key={point}
                    variants={item}
                    className="flex items-start gap-3 text-base leading-snug font-medium"
                  >
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-tone-soft text-tone-ink">
                      <Check aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
                    </span>
                    {point}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="md:border-l md:border-border md:pl-12">
              <motion.h3
                variants={item}
                className="text-sm font-bold tracking-wide text-tone-ink uppercase"
              >
                {content.documentsHeading}
              </motion.h3>
              <ul className="mt-5 space-y-3">
                {content.documents.map((name) => (
                  <motion.li
                    key={name}
                    variants={item}
                    className="flex items-start gap-3 text-sm leading-snug"
                  >
                    <FileText
                      aria-hidden="true"
                      className="mt-px size-4.5 shrink-0 text-tone-ink"
                      strokeWidth={1.75}
                    />
                    {name}
                  </motion.li>
                ))}
              </ul>
              <motion.p
                variants={item}
                className="mt-5 text-xs leading-relaxed text-muted-foreground"
              >
                {content.documentsNote}
              </motion.p>
            </div>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
}
