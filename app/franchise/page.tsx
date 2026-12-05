import type { Metadata } from "next";
import { AuctionBanner } from "@/components/sections/AuctionBanner";
import { FranchiseHero } from "@/components/franchise/FranchiseHero";
import {
  BenefitsSection,
  FranchiseCtaBand,
  ProcessSummarySection,
  WhoItsForSection,
} from "@/components/franchise/FranchiseSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { franchiseBreadcrumbs, franchisePage } from "@/lib/franchise-content";
import { titledMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = titledMetadata(
  franchisePage.meta,
  "/franchise",
);

export default function FranchisePage() {
  const { hero, benefits, whoFor, process, finalCta } = franchisePage;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          franchiseBreadcrumbs.home,
          franchiseBreadcrumbs.franchise,
        ])}
      />
      <FranchiseHero content={hero} />
      <AuctionBanner />
      <BenefitsSection content={benefits} />
      <WhoItsForSection content={whoFor} />
      <ProcessSummarySection content={process} />
      <FranchiseCtaBand
        headingId={finalCta.headingId}
        title={finalCta.title}
        description={finalCta.description}
        secondary={finalCta.secondary}
        showZonesLink
      />
    </>
  );
}
