import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerGrid } from "@/components/animations/StaggerGrid";
import { EmergencyCard, ServiceCard } from "@/components/sections/ServiceCard";
import { getService, services, servicesSection } from "@/lib/data";

export function ServicesGrid() {
  const emergency = getService("emergency");
  const regularServices = services.filter(
    (service) => service.id !== "emergency",
  );

  return (
    <section
      id={servicesSection.id}
      aria-labelledby="services-heading"
      className="bg-surface section-y"
    >
      <div className="layout-container">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground">
            {servicesSection.eyebrow}
          </span>
          <h2
            id="services-heading"
            className="mt-5 text-3xl font-extrabold sm:text-4xl"
          >
            {servicesSection.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {servicesSection.description}
          </p>
        </FadeIn>

        <StaggerGrid
          as="ul"
          columns={3}
          className="mt-12 sm:mt-16"
          stagger={0.09}
        >
          {regularServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
          <EmergencyCard service={emergency} />
        </StaggerGrid>

        <p className="mt-6 text-center text-xs text-muted-foreground sm:mt-8">
          {servicesSection.screensNote}
        </p>
      </div>
    </section>
  );
}
