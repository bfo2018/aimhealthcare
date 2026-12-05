import type { Metadata } from "next";
import { PartnerBenefits } from "@/components/join/PartnerBenefits";
import { PartnerDownloadButton } from "@/components/join/PartnerDownloadButton";
import { PartnerEligibility } from "@/components/join/PartnerEligibility";
import { PartnerFinalCta } from "@/components/join/PartnerFinalCta";
import { PartnerHero } from "@/components/join/PartnerHero";
import { PartnerTimeline } from "@/components/join/PartnerTimeline";
import { PharmacyOrderIllustration } from "@/components/join/PharmacyOrderIllustration";
import { FAQ } from "@/components/sections/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  joinApps,
  joinBreadcrumbs,
  joinPharmacyHref,
  joinPharmacyPage,
} from "@/lib/join-content";
import { titledMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = titledMetadata(
  joinPharmacyPage.meta,
  joinPharmacyHref,
);

export default function JoinPharmacyPage() {
  const { hero, eligibility, benefits, process, faq, finalCta } = joinPharmacyPage;
  const { shop } = joinApps;

  return (
    <>
      {/* Breadcrumbs here; the FAQ section emits FAQPage from the same answers. No ratings, prices or offers. */}
      <JsonLd
        data={breadcrumbJsonLd([
          joinBreadcrumbs.home,
          joinBreadcrumbs.join,
          joinBreadcrumbs.pharmacy,
        ])}
      />
      <PartnerHero
        content={hero}
        illustration={
          <PharmacyOrderIllustration
            label={hero.illustrationLabel}
            pauseLabel={hero.illustrationPause}
            playLabel={hero.illustrationPlay}
          />
        }
        action={<PartnerDownloadButton appId={shop.id} label={shop.downloadLabel} />}
      />
      <PartnerEligibility content={eligibility} />
      <PartnerBenefits content={benefits} />
      <PartnerTimeline content={process} />
      <FAQ content={faq} tone="plain" />
      <PartnerFinalCta
        content={finalCta}
        action={
          <PartnerDownloadButton
            variant="inverse"
            appId={shop.id}
            label={shop.downloadLabel}
          />
        }
      />
    </>
  );
}
