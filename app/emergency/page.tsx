import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Phone, TriangleAlert } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { LottiePlayer } from "@/components/animations/LottiePlayer";
import { CTA } from "@/components/sections/CTA";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { emergencyPage, getService } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  emergencyPage.intro,
  "/emergency",
);

function CallButton() {
  const { call } = emergencyPage;
  const className =
    "emergency-pulse inline-flex min-h-20 items-center gap-4 rounded-full bg-white px-8 py-4 text-left text-emergency shadow-lift outline-none [--pulse-color:white] focus-visible:ring-4 focus-visible:ring-white/70";

  const content = (
    <>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-emergency text-white">
        <Phone aria-hidden="true" className="size-6" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-xl font-extrabold sm:text-2xl">{call.label}</span>
        <span className="mt-1 text-sm font-semibold">
          {call.number ?? call.placeholderLabel}
        </span>
      </span>
    </>
  );

  // No real number yet: render an inert placeholder rather than a dead link.
  if (!call.number) {
    return (
      <button type="button" aria-disabled="true" className={className}>
        {content}
      </button>
    );
  }
  return (
    <a href={`tel:${call.number.replace(/[^+\d]/g, "")}`} className={className}>
      {content}
    </a>
  );
}

export default function EmergencyPage() {
  const service = getService("emergency");
  const { call } = emergencyPage;

  return (
    <div data-accent={service.accent}>
      <PageHero
        intro={emergencyPage.intro}
        tone="emergency"
        icon={service.icon}
        accent={service.accent}
      >
        <div className="flex flex-col items-center gap-5">
          <CallButton />
          <p className="text-sm text-white/90">{call.helper}</p>
          <Link
            href={call.appCta.href}
            className="group inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-white underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-white/60"
          >
            {call.appCta.label}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </PageHero>

      <section aria-labelledby="warning-heading" className="section-y">
        <div className="layout-container">
          <FadeIn className="mx-auto max-w-4xl rounded-3xl border border-emergency/25 bg-emergency-soft p-6 sm:p-10">
            <div className="flex items-start gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emergency text-white">
                <TriangleAlert aria-hidden="true" className="size-6" />
              </span>
              <h2
                id="warning-heading"
                className="text-xl font-extrabold sm:text-2xl"
              >
                {emergencyPage.warningSigns.title}
              </h2>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {emergencyPage.warningSigns.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-emergency"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      <section
        aria-labelledby="emergency-steps-heading"
        className="bg-surface section-y"
      >
        <div className="layout-container">
          <SectionHeader
            headingId="emergency-steps-heading"
            eyebrow={emergencyPage.steps.eyebrow}
            title={emergencyPage.steps.title}
            description={emergencyPage.steps.description}
          />
          <IconCardGrid
            items={emergencyPage.steps.items}
            stepLabel={emergencyPage.steps.stepLabel}
            accent={service.accent}
            className="mt-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-6 [&>li]:lg:col-span-2 [&>li:nth-child(4)]:lg:col-start-2"
          />
        </div>
      </section>

      <section aria-labelledby="aim-helps-heading" className="section-y">
        <div className="layout-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn direction="left">
            <h2
              id="aim-helps-heading"
              className="text-3xl font-extrabold sm:text-4xl"
            >
              {emergencyPage.howAimHelps.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {emergencyPage.howAimHelps.description}
            </p>
            <ul className="mt-6 space-y-3">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emergency text-white">
                    <Check aria-hidden="true" className="size-3" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn direction="right" delay={0.1}>
            <div className="emergency-glow rounded-3xl bg-emergency-soft p-8 sm:p-12">
              <LottiePlayer
                src={service.lottie}
                placeholderIcon={service.icon}
                className="mx-auto max-w-xs"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <section
        aria-labelledby="prepare-heading"
        className="bg-surface section-y"
      >
        <div className="layout-container">
          <SectionHeader
            headingId="prepare-heading"
            eyebrow={emergencyPage.intro.eyebrow}
            title={emergencyPage.prepare.title}
            description={emergencyPage.prepare.description}
          />
          <IconCardGrid
            items={emergencyPage.prepare.items}
            accent={service.accent}
            className="mt-12 sm:mt-16 lg:grid-cols-3"
          />
          <FadeIn>
            <p className="mx-auto mt-10 max-w-2xl rounded-2xl border border-emergency/25 bg-emergency-soft p-5 text-center text-sm font-medium">
              {emergencyPage.disclaimer}
            </p>
          </FadeIn>
        </div>
      </section>

      <CTA />
    </div>
  );
}
