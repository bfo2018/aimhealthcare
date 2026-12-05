import type { Metadata } from "next";
import { FAQ } from "@/components/sections/FAQ";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { franchiseBreadcrumbs, franchiseFaqPage } from "@/lib/franchise-content";
import { titledMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = titledMetadata(
  franchiseFaqPage.meta,
  "/franchise/faq",
);

export default function FranchiseFaqPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          franchiseBreadcrumbs.home,
          franchiseBreadcrumbs.franchise,
          franchiseBreadcrumbs.faq,
        ])}
      />
      <PageHero intro={franchiseFaqPage.intro} />
      {/* The FAQ section also emits FAQPage JSON-LD from these same answers. */}
      <FAQ content={franchiseFaqPage.faq} />
    </>
  );
}
