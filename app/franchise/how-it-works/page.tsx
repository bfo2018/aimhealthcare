import type { Metadata } from "next";
import { FranchiseTimeline } from "@/components/franchise/FranchiseTimeline";
import { FranchiseCtaBand } from "@/components/franchise/FranchiseSections";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { franchiseBreadcrumbs, howItWorksPage } from "@/lib/franchise-content";
import { titledMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = titledMetadata(
  howItWorksPage.meta,
  "/franchise/how-it-works",
);

export default function FranchiseHowItWorksPage() {
  const { intro, closing } = howItWorksPage;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          franchiseBreadcrumbs.home,
          franchiseBreadcrumbs.franchise,
          franchiseBreadcrumbs.howItWorks,
        ])}
      />
      <PageHero intro={intro} />
      <FranchiseTimeline content={howItWorksPage} />
      <FranchiseCtaBand
        headingId={closing.headingId}
        title={closing.title}
        description={closing.description}
      />
    </>
  );
}
