import type { Metadata } from "next";
import { PartnerBenefits } from "@/components/join/PartnerBenefits";
import { PartnerFinalCta } from "@/components/join/PartnerFinalCta";
import { PartnerHero } from "@/components/join/PartnerHero";
import { PartnerTimeline } from "@/components/join/PartnerTimeline";
import { RoleSwitcher } from "@/components/join/RoleSwitcher";
import { FAQ } from "@/components/sections/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/data";
import {
  fillApp,
  joinBreadcrumbs,
  joinDoctorHref,
  joinDoctorPage,
  resolveJoinFaq,
} from "@/lib/join-content";
import { titledMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

const appName = siteConfig.partnerApp.name;

export const metadata: Metadata = titledMetadata(
  {
    title: joinDoctorPage.meta.title,
    description: fillApp(joinDoctorPage.meta.description, appName),
  },
  joinDoctorHref,
);

export default function JoinDoctorPage() {
  const { hero, roles, benefits, process, finalCta } = joinDoctorPage;

  return (
    <>
      {/* Breadcrumbs here; the FAQ section emits FAQPage from the same answers. No ratings, prices or offers. */}
      <JsonLd
        data={breadcrumbJsonLd([
          joinBreadcrumbs.home,
          joinBreadcrumbs.join,
          joinBreadcrumbs.doctor,
        ])}
      />
      <PartnerHero content={hero} />
      <RoleSwitcher content={roles} />
      <PartnerBenefits content={benefits} />
      <PartnerTimeline content={process} />
      <FAQ content={resolveJoinFaq(appName)} tone="plain" />
      <PartnerFinalCta content={finalCta} />
    </>
  );
}
