import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { StaggerItem } from "@/components/animations/StaggerGrid";
import { LottiePlayer } from "@/components/animations/LottiePlayer";
import { Icon } from "@/components/Icon";
import { StoryPoster } from "@/components/story/StoryPoster";
import { Button } from "@/components/ui/button";
import { servicesSection, type Service } from "@/lib/data";

/** Number of feature bullets shown on a card (full list lives on /services). */
const VISIBLE_FEATURES = 3;

export function ServiceCard({ service }: { service: Service }) {
  const headingId = `service-${service.id}`;
  const isPharmacy = service.id === "pharmacy";

  return (
    <StaggerItem as="li" className="h-full">
      <div
        data-accent={service.accent}
        className="group relative isolate h-full"
      >
        {/* Hover glow: opacity-only, sits behind the card */}
        <div
          aria-hidden="true"
          className="absolute inset-3 -z-10 rounded-2xl bg-tone opacity-0 blur-2xl transition-opacity duration-300 group-focus-within:opacity-30 group-hover:opacity-30 motion-reduce:transition-none"
        />

        <article
          aria-labelledby={headingId}
          className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft"
        >
          {/* Accent ring revealed on hover (opacity-only) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-2xl border-2 border-tone opacity-0 transition-opacity duration-300 group-focus-within:opacity-50 group-hover:opacity-50 motion-reduce:transition-none"
          />

          {/* Static first frame of the service's story (no JS, no motion) */}
          <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-linear-to-br from-tone-soft to-white">
            <StoryPoster serviceId={service.id} />
            <span className="absolute top-2.5 left-2.5 flex size-9 items-center justify-center rounded-xl bg-white/90 text-tone-ink shadow-soft">
              <Icon name={service.icon} className="size-5" strokeWidth={1.75} />
            </span>
          </div>

          <h3 id={headingId} className="mt-5 text-lg font-bold">
            {service.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {service.shortDescription}
          </p>

          <ul className="mt-5 space-y-2">
            {service.features.slice(0, VISIBLE_FEATURES).map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm text-foreground/80"
              >
                <Check
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-tone-ink"
                />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            {isPharmacy && service.cta ? (
              <Button
                asChild
                size="lg"
                className="h-11 w-full rounded-full bg-tone text-sm font-semibold text-tone-on shadow-soft hover:bg-tone/90"
              >
                <Link href={service.cta.href}>
                  {service.cta.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            ) : (
              <Link
                href={service.href}
                className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-tone-ink outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {servicesSection.learnMoreLabel}
                <span className="sr-only">
                  {" "}
                  {servicesSection.learnMoreAbout} {service.title}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
            )}
          </div>
        </article>
      </div>
    </StaggerItem>
  );
}

/** Full-width, red, pulsing card for the Emergency service. */
export function EmergencyCard({ service }: { service: Service }) {
  const headingId = `service-${service.id}`;

  return (
    <StaggerItem as="li" className="col-span-full">
      <div data-accent={service.accent} className="emergency-glow rounded-2xl">
        <article
          aria-labelledby={headingId}
          className="relative rounded-2xl bg-linear-to-br from-emergency via-emergency to-[color-mix(in_oklch,var(--emergency),black_28%)] p-6 text-emergency-foreground shadow-lift sm:p-8 lg:p-10"
        >
          {/* Decorative shapes, clipped to the card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
          >
            <div className="absolute -top-24 -right-16 size-72 rounded-full bg-white/10" />
            <div className="absolute -bottom-32 left-1/3 size-72 rounded-full bg-black/10" />
          </div>

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_1fr_auto] lg:gap-10">
            <div className="flex items-start gap-4 sm:gap-5">
              <span className="emergency-pulse flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white text-emergency [--pulse-color:white]">
                <Icon
                  name={service.icon}
                  className="size-7"
                  strokeWidth={1.75}
                />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-wide uppercase opacity-85">
                  {servicesSection.emergencyEyebrow}
                </p>
                <h3 id={headingId} className="mt-1 text-2xl font-extrabold">
                  {service.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed opacity-90">
                  {service.shortDescription}
                </p>
              </div>
            </div>

            <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0"
                  />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-6">
              <LottiePlayer
                src={service.lottie}
                placeholderIcon={service.icon}
                className="hidden w-28 xl:block"
              />
              {service.cta && (
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-white px-6 text-sm font-bold text-emergency shadow-soft hover:bg-white/90"
                >
                  <Link href={service.cta.href}>
                    {service.cta.label}
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </article>
      </div>
    </StaggerItem>
  );
}
