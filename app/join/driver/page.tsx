import type { Metadata } from "next";
import { DriverDeliveryIllustration } from "@/components/join/DriverDeliveryIllustration";
import { PartnerBenefits } from "@/components/join/PartnerBenefits";
import { PartnerDownloadButton } from "@/components/join/PartnerDownloadButton";
import { PartnerFinalCta } from "@/components/join/PartnerFinalCta";
import { PartnerHero } from "@/components/join/PartnerHero";
import { PartnerTimeline } from "@/components/join/PartnerTimeline";
import { FAQ } from "@/components/sections/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  joinApps,
  joinBreadcrumbs,
  joinDriverHref,
  joinDriverPage,
} from "@/lib/join-content";
import { titledMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = titledMetadata(
  joinDriverPage.meta,
  joinDriverHref,
);

/**
 * Information page for pharmacy delivery drivers (AIM Driver App). Ambulance
 * drivers use the AIM Patient App. Driver accounts are set up by AIM, so there
 * is no application, no sign-up and no "apply" button. The only download
 * button is for drivers AIM has already invited.
 */
export default function JoinDriverPage() {
  const { hero, delivery, benefits, faq, finalCta } = joinDriverPage;
  const { driver } = joinApps;

  return (
    <>
      {/* Breadcrumbs here; the FAQ section emits FAQPage from the same answers. No ratings, prices or offers. */}
      <JsonLd
        data={breadcrumbJsonLd([
          joinBreadcrumbs.home,
          joinBreadcrumbs.join,
          joinBreadcrumbs.driver,
        ])}
      />
      <PartnerHero
        content={hero}
        illustration={
          <DriverDeliveryIllustration
            label={hero.illustrationLabel}
            pauseLabel={hero.illustrationPause}
            playLabel={hero.illustrationPlay}
          />
        }
        action={null}
      />
      <PartnerTimeline content={delivery} />
      <PartnerBenefits content={benefits} />
      <FAQ content={faq} />
      <PartnerFinalCta
        content={finalCta}
        action={
          <PartnerDownloadButton
            variant="inverse"
            appId={driver.id}
            label={driver.downloadLabel}
          />
        }
      />
    </>
  );
}
