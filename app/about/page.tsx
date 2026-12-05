import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StaggerGrid, StaggerItem } from "@/components/animations/StaggerGrid";
import { FadeIn } from "@/components/animations/FadeIn";
import { CTA } from "@/components/sections/CTA";
import { Icon } from "@/components/Icon";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { aboutPage, apps } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(aboutPage.intro, "/about");

export default function AboutPage() {
  const { mission, values, platform, story } = aboutPage;

  return (
    <>
      <PageHero intro={aboutPage.intro} />

      <section aria-labelledby="mission-heading" className="section-y">
        <div className="layout-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <FadeIn direction="left">
            <span className="inline-flex rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground">
              {mission.eyebrow}
            </span>
            <h2
              id="mission-heading"
              className="mt-5 text-3xl font-extrabold sm:text-4xl"
            >
              {mission.title}
            </h2>
          </FadeIn>
          <FadeIn direction="right" delay={0.1} className="space-y-5">
            {mission.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </FadeIn>
        </div>
      </section>

      <section
        aria-labelledby="values-heading"
        className="bg-surface section-y"
      >
        <div className="layout-container">
          <SectionHeader
            headingId="values-heading"
            eyebrow={values.eyebrow}
            title={values.title}
            description={values.description}
          />
          <IconCardGrid
            items={values.items}
            className="mt-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4"
          />
        </div>
      </section>

      <section aria-labelledby="platform-heading" className="section-y">
        <div className="layout-container">
          <SectionHeader
            headingId="platform-heading"
            eyebrow={platform.eyebrow}
            title={platform.title}
            description={platform.description}
          />
          <StaggerGrid as="ul" columns={4} className="mt-12 sm:mt-16">
            {apps.map((app) => (
              <StaggerItem key={app.id} as="li" className="h-full">
                <Link
                  href={`/apps#${app.id}`}
                  data-accent={app.accent}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-tone-soft text-tone-ink">
                    <Icon
                      name={app.icon}
                      className="size-6"
                      strokeWidth={1.75}
                    />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{app.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-tone-ink">
                    {app.audience}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {app.tagline}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-tone-ink">
                    {platform.linkLabel}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section aria-labelledby="story-heading" className="bg-surface section-y">
        <div className="layout-container">
          <FadeIn className="mx-auto max-w-3xl rounded-3xl border border-dashed border-primary/30 bg-card p-8 text-center sm:p-12">
            <h2
              id="story-heading"
              className="text-2xl font-extrabold sm:text-3xl"
            >
              {story.title}
            </h2>
            <p className="mt-4 text-base text-muted-foreground">{story.body}</p>
          </FadeIn>
        </div>
      </section>

      <CTA />
    </>
  );
}
