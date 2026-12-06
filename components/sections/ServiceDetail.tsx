import { Check } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Icon } from "@/components/Icon";
import { ServiceStoryDialog } from "@/components/sections/ServiceStoryDialog";
import { servicesPage, type Service } from "@/lib/data";
import { getStorySteps } from "@/lib/service-stories";
import { cn } from "@/lib/utils";

/**
 * Full detail block for one service on /services. Alternates sides by index.
 * Top row: what the service is, how AIM helps, and the main selling point,
 * beside How it works and Key benefits. The animated story opens in a dialog.
 */
export function ServiceDetail({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const headingId = `${service.id}-heading`;
  const sellingPointId = `${service.id}-selling-point`;
  const emergency = service.accent === "emergency";
  const flipped = index % 2 === 1;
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

            <h3 className="mt-6 text-sm font-bold">
              {servicesPage.howAimHelpsHeading}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              {service.howAimHelps}
            </p>

            <aside
              aria-labelledby={sellingPointId}
              className={cn(
                "mt-6 rounded-2xl border border-tone/25 bg-tone-soft/60 p-4 sm:p-5",
                emergency && "border-emergency/30 bg-white/70",
              )}
            >
              <p
                id={sellingPointId}
                className="text-xs font-bold tracking-wide text-tone-ink uppercase"
              >
                {servicesPage.sellingPointHeading}
              </p>
              <p className="mt-2 text-base font-semibold leading-snug text-foreground sm:text-lg">
                {service.sellingPoint}
              </p>
            </aside>
          </FadeIn>

          <FadeIn
            delay={0.1}
            direction={flipped ? "left" : "right"}
            className={flipped ? "lg:order-1" : "lg:order-2"}
          >
            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold">
                  {servicesPage.stepsHeading}
                </h3>
                <ServiceStoryDialog
                  serviceId={service.id}
                  serviceTitle={service.title}
                  accent={service.accent}
                  steps={steps}
                  emergency={emergency}
                />
              </div>
              <ol className="mt-3 grid gap-2.5">
                {service.steps.map((step, stepIndex) => (
                  <li key={step} className="flex items-start gap-2.5 text-sm">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-tone-soft text-[11px] font-bold text-tone-ink"
                    >
                      {stepIndex + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>

              <h3 className="mt-7 text-sm font-bold">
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
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
