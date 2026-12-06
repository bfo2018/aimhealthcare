import type { Metadata } from "next";
import { Check, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { CTA } from "@/components/sections/CTA";
import { FAQ } from "@/components/sections/FAQ";
import { LazyHowItWorks } from "@/components/sections/lazy";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { StoreButtons } from "@/components/sections/StoreButtons";
import { getApp, getService, hero, pharmacyPage } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(pharmacyPage.intro, "/pharmacy");

export default function PharmacyPage() {
  const pharmacy = getService("pharmacy");

  return (
    <>
      <PageHero
        intro={pharmacyPage.intro}
        icon={pharmacy.icon}
        accent={pharmacy.accent}
      >
        <StoreButtons
          links={getApp("patient").storeLinks}
          label={hero.storeGroupLabel}
          className="justify-center"
        />
      </PageHero>

      <section aria-labelledby="pharmacy-steps-heading" className="section-y">
        <div className="layout-container">
          <SectionHeader
            headingId="pharmacy-steps-heading"
            eyebrow={pharmacyPage.stepsSection.eyebrow}
            title={pharmacyPage.stepsSection.title}
            description={pharmacyPage.stepsSection.description}
          />
          <IconCardGrid
            items={pharmacyPage.steps}
            stepLabel={pharmacyPage.stepsSection.stepLabel}
            accent={pharmacy.accent}
            className="mt-12 sm:grid-cols-2 lg:grid-cols-6 sm:mt-16 [&>li]:lg:col-span-2 [&>li:nth-child(4)]:lg:col-start-2"
          />
        </div>
      </section>

      <section
        aria-labelledby="pharmacy-benefits-heading"
        data-accent={pharmacy.accent}
        className="bg-surface section-y"
      >
        <div className="layout-container grid gap-8 lg:grid-cols-2 lg:gap-12">
          <FadeIn direction="left">
            <h2
              id="pharmacy-benefits-heading"
              className="text-2xl font-extrabold sm:text-3xl"
            >
              {pharmacyPage.benefitsHeading}
            </h2>
            <p className="mt-3 text-muted-foreground">
              {pharmacy.shortDescription}
            </p>
            <ul className="mt-6 space-y-3">
              {pharmacy.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-tone-solid text-tone-on">
                    <Check aria-hidden="true" className="size-3" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn direction="right" delay={0.1}>
            <aside className="h-full rounded-2xl border border-tone/25 bg-tone-soft p-6 sm:p-8">
              <span className="flex size-12 items-center justify-center rounded-xl bg-white text-tone-ink shadow-soft">
                <ShieldCheck aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold">
                {pharmacyPage.prescriptionNote.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pharmacyPage.prescriptionNote.body}
              </p>
            </aside>
          </FadeIn>
        </div>
      </section>

      <LazyHowItWorks showCta={false} />
      <FAQ content={pharmacyPage.faq} />
      <CTA />
    </>
  );
}
