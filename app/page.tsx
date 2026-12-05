import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTA } from "@/components/sections/CTA";
import { FAQ } from "@/components/sections/FAQ";
import { Hero } from "@/components/sections/Hero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Stats } from "@/components/sections/Stats";
import {
  LazyAppsTabs,
  LazyHowItWorks,
  LazyTestimonials,
} from "@/components/sections/lazy";
import { showStats, showTestimonials, siteConfig } from "@/lib/data";
import { organizationJsonLd, websiteJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  // Absolute so the root layout's "%s | AIM" template isn't applied twice.
  title: { absolute: `${siteConfig.name} | ${siteConfig.tagline}` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <Hero />
      <ServicesGrid />
      <LazyAppsTabs />
      <LazyHowItWorks />
      {/* Hidden while their content is sample data: see lib/data.ts. */}
      {showStats && <Stats />}
      {showTestimonials && <LazyTestimonials />}
      <FAQ tone={showStats || showTestimonials ? "surface" : "plain"} />
      <CTA />
    </>
  );
}
