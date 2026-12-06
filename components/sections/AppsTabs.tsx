"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { FadeIn } from "@/components/animations/FadeIn";
import { Icon } from "@/components/Icon";
import { AppPhone } from "@/components/sections/AppPhone";
import { StoreButtons } from "@/components/sections/StoreButtons";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { appsSection, platformApps, type AppId } from "@/lib/data";

export function AppsTabs() {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<AppId>(platformApps[0].id);
  const app =
    platformApps.find((item) => item.id === activeId) ?? platformApps[0];

  const panelVariants: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.35,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: reduceMotion ? 0 : 0.06,
        delayChildren: reduceMotion ? 0 : 0.08,
      },
    },
    exit: {
      opacity: 0,
      y: reduceMotion ? 0 : -10,
      transition: { duration: reduceMotion ? 0 : 0.18, ease: "easeIn" },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.3 },
    },
  };

  return (
    <section
      id={appsSection.id}
      aria-labelledby="apps-heading"
      className="section-y"
    >
      <div className="layout-container">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground">
            {appsSection.eyebrow}
          </span>
          <h2
            id="apps-heading"
            className="mt-5 text-3xl font-extrabold sm:text-4xl"
          >
            {appsSection.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {appsSection.description}
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="mt-10 sm:mt-14">
          <Tabs
            value={activeId}
            onValueChange={(value) => setActiveId(value as AppId)}
          >
            <div className="flex justify-center">
              <TabsList
                aria-label={appsSection.tabListLabel}
                className="group-data-horizontal/tabs:h-auto h-auto max-w-full justify-start gap-1 overflow-x-auto rounded-2xl bg-muted p-1.5"
              >
                {platformApps.map((item) => (
                  <TabsTrigger
                    key={item.id}
                    value={item.id}
                    id={`app-tab-${item.id}`}
                    aria-controls={`app-panel-${item.id}`}
                    data-accent={item.accent}
                    className="h-auto flex-none gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-muted-foreground hover:text-foreground data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none"
                  >
                    {item.id === activeId && (
                      <motion.span
                        layoutId="apps-tab-pill"
                        aria-hidden="true"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-0 rounded-xl bg-white shadow-soft"
                      />
                    )}
                    <Icon
                      name={item.icon}
                      className={
                        item.id === activeId
                          ? "relative size-4 text-tone-ink"
                          : "relative size-4"
                      }
                    />
                    <span className="relative">{item.shortName}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          </Tabs>

          <div className="mt-8 sm:mt-12">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={app.id}
                role="tabpanel"
                id={`app-panel-${app.id}`}
                aria-labelledby={`app-tab-${app.id}`}
                tabIndex={0}
                data-accent={app.accent}
                variants={panelVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="grid items-center gap-10 rounded-3xl border border-border bg-surface p-6 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:p-14"
              >
                <div>
                  <motion.p
                    variants={itemVariants}
                    className="inline-flex items-center gap-2 rounded-full bg-tone-soft px-3 py-1 text-xs font-semibold text-tone-ink"
                  >
                    <Icon name={app.icon} className="size-3.5" />
                    {app.audience}
                  </motion.p>
                  <motion.h3
                    variants={itemVariants}
                    className="mt-4 text-2xl font-extrabold sm:text-3xl"
                  >
                    {app.name}
                  </motion.h3>
                  <motion.p
                    variants={itemVariants}
                    className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground"
                  >
                    {app.tagline}
                  </motion.p>

                  <motion.h4
                    variants={itemVariants}
                    className="mt-8 text-sm font-bold"
                  >
                    {appsSection.rolesHeading}
                  </motion.h4>
                  <ul className="mt-4 grid gap-3">
                    {app.loginRoles.map((role) => (
                      <motion.li
                        key={role}
                        variants={itemVariants}
                        className="flex items-center gap-3 text-sm font-medium"
                      >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-tone-soft text-tone-ink">
                          <Icon
                            name="UserRound"
                            className="size-4.5"
                            strokeWidth={1.75}
                          />
                        </span>
                        {role}
                      </motion.li>
                    ))}
                  </ul>
                  {app.rolesNote ? (
                    <motion.p
                      variants={itemVariants}
                      className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground"
                    >
                      {app.rolesNote}
                    </motion.p>
                  ) : null}

                  <motion.div variants={itemVariants} className="mt-8">
                    <StoreButtons
                      links={app.storeLinks}
                      label={`${appsSection.downloadHeading}: ${app.name}`}
                    />
                  </motion.div>
                </div>

                <motion.div
                  variants={itemVariants}
                  className="relative isolate flex items-center justify-center py-4"
                >
                  <div
                    aria-hidden="true"
                    className="absolute top-1/2 left-1/2 -z-10 aspect-square w-[85%] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-full bg-tone-soft"
                  />
                  <AppPhone app={app} />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
