import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Icon } from "@/components/Icon";
import { ServiceStory } from "@/components/sections/ServiceStory";
import { StoryPoster } from "@/components/story/StoryPoster";
import { Button } from "@/components/ui/button";
import { servicesPage, type Service } from "@/lib/data";
import { getStorySteps } from "@/lib/service-stories";
import { cn } from "@/lib/utils";

/**
 * Full detail block for one service on /services. Alternates sides by index.
 * Top row: what the service is (text, then features and "best for"). Below it:
 * the animated story (scene + the "How it works" steps).
 */
export function ServiceDetail({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const headingId = `${service.id}-heading`;
  const emergency = service.accent === "emergency";
  const flipped = index % 2 === 1;
  const cta = service.cta ?? servicesPage.downloadCta;
  const steps = getStorySteps(service.id, service.steps);

  return (
    <section
      id={service.id}
      aria-labelledby={headingId}
      data-accent={service.accent}
      className={cn(
        // overflow-x-clip: the not-yet-revealed side panels sit 24px off to the
        // side (FadeIn), which would otherwise add horizontal scroll on phones.
        "scroll-mt-16 overflow-x-clip section-y",
        emergency ? "bg-emergency-soft" : flipped && "bg-surface",
      )}
    >
      <div className="layout-container">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn
            direction={flipped ? "right" : "left"}
            className={flipped ? "lg:order-2" : "lg:order-1"}
          >
            <span
              className={cn(
                "flex size-14 items-center justify-center rounded-2xl bg-tone-soft text-tone-ink",
                emergency && "emergency-pulse",
              )}
            >
              <Icon name={service.icon} className="size-7" strokeWidth={1.75} />
            </span>
            <h2
              id={headingId}
              className="mt-5 text-3xl font-extrabold sm:text-4xl"
            >
              {service.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {service.overview}
            </p>

            <Button
              asChild
              size="lg"
              className={cn(
                "mt-8 h-12 rounded-full px-7 text-sm font-semibold shadow-soft hover:brightness-110",
                "bg-tone-solid text-tone-on",
              )}
            >
              <Link href={cta.href}>
                {cta.label}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </FadeIn>

          <FadeIn
            delay={0.1}
            direction={flipped ? "left" : "right"}
            className={flipped ? "lg:order-1" : "lg:order-2"}
          >
            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
              <h3 className="text-sm font-bold">
                {servicesPage.featuresHeading}
              </h3>
              <ul className="mt-3 grid gap-2.5">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-tone-ink"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <h3 className="mt-7 text-sm font-bold">
                {servicesPage.bestForHeading}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {service.bestFor.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-tone-soft px-3 py-1.5 text-xs font-semibold text-tone-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>

        <FadeIn className="mt-10 sm:mt-14" delay={0.05}>
          <div className={cn(emergency && "emergency-glow rounded-3xl")}>
            <ServiceStory
              serviceId={service.id}
              steps={steps}
              heading={servicesPage.stepsHeading}
              flipped={flipped}
            >
              <StoryPoster serviceId={service.id} />
            </ServiceStory>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
