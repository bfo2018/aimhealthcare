"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Check, FileText } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Icon } from "@/components/Icon";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { JoinDoctorPageContent, PartnerRole } from "@/lib/join-content";

/**
 * Doctor / Nurse / Physiotherapist tabs. Radix handles the roles and arrow
 * keys; the panel is swapped with AnimatePresence (fade and a small rise,
 * transform and opacity only, no movement for reduced motion).
 */
export function RoleSwitcher({
  content,
}: {
  content: JoinDoctorPageContent["roles"];
}) {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<PartnerRole["id"]>(content.items[0].id);
  const role = content.items.find((item) => item.id === activeId) ?? content.items[0];

  const panelVariants: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.32,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: reduceMotion ? 0 : 0.05,
        delayChildren: reduceMotion ? 0 : 0.06,
      },
    },
    exit: {
      opacity: 0,
      y: reduceMotion ? 0 : -8,
      transition: { duration: reduceMotion ? 0 : 0.16, ease: "easeIn" },
    },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.28 },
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
          <Tabs
            value={activeId}
            onValueChange={(value) => setActiveId(value as PartnerRole["id"])}
          >
            <div className="flex justify-center">
              <TabsList
                aria-label={content.tabListLabel}
                className="group-data-horizontal/tabs:h-auto h-auto max-w-full justify-start gap-1 overflow-x-auto rounded-2xl bg-white p-1.5 shadow-soft"
              >
                {content.items.map((item) => (
                  <TabsTrigger
                    key={item.id}
                    value={item.id}
                    id={`partner-tab-${item.id}`}
                    aria-controls={`partner-panel-${item.id}`}
                    className="h-auto min-h-11 flex-none gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-muted-foreground hover:text-foreground data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none sm:px-5"
                  >
                    {item.id === activeId && (
                      <motion.span
                        layoutId="partner-tab-pill"
                        aria-hidden="true"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-0 rounded-xl bg-primary-soft"
                      />
                    )}
                    <Icon name={item.icon} className="relative size-4" />
                    <span className="relative">{item.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          </Tabs>

          <div className="mt-8 sm:mt-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={role.id}
                role="tabpanel"
                id={`partner-panel-${role.id}`}
                aria-labelledby={`partner-tab-${role.id}`}
                tabIndex={0}
                data-accent="primary"
                variants={panelVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="mx-auto grid max-w-4xl gap-8 rounded-3xl border border-border bg-card p-6 shadow-soft outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-10 md:grid-cols-2 md:gap-12"
              >
                <div>
                  <motion.h3
                    variants={itemVariants}
                    className="text-sm font-bold tracking-wide text-tone-ink uppercase"
                  >
                    {content.canDoHeading}
                  </motion.h3>
                  <ul className="mt-5 space-y-4">
                    {role.canDo.map((point) => (
                      <motion.li
                        key={point}
                        variants={itemVariants}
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
                    variants={itemVariants}
                    className="text-sm font-bold tracking-wide text-tone-ink uppercase"
                  >
                    {content.documentsHeading}
                  </motion.h3>
                  <ul className="mt-5 space-y-3">
                    {role.documents.map((name) => (
                      <motion.li
                        key={name}
                        variants={itemVariants}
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
                    variants={itemVariants}
                    className="mt-5 text-xs leading-relaxed text-muted-foreground"
                  >
                    {content.documentsNote}
                  </motion.p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
