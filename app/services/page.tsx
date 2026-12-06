import type { Metadata } from "next";
import { CTA } from "@/components/sections/CTA";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { ServicesHub } from "@/components/sections/ServicesHub";
import { services, servicesPage, siteConfig } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(servicesPage.intro, "/services");

// Only what the hub needs crosses the server/client boundary.
const hubNodes = services.map((service) => ({
  id: service.id,
  title: service.title,
  description: service.shortDescription,
  icon: service.icon,
  accent: service.accent,
}));

export default function ServicesPage() {
  return (
    <>
      <PageHero intro={servicesPage.intro} compact split>
        <ServicesHub
          nodes={hubNodes}
          label={servicesPage.hub.ariaLabel}
          customerLabel={servicesPage.hub.customerLabel}
          connectsLabel={servicesPage.hub.connectsLabel}
          logo={siteConfig.logo.color}
        />
      </PageHero>

      {services.map((service, index) => (
        <ServiceDetail key={service.id} service={service} index={index} />
      ))}

      <CTA />
    </>
  );
}
