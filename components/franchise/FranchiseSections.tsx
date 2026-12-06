import Link from "next/link";
import { ArrowRight, MapPinned } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import {
  StaggerGrid,
  StaggerItem,
} from "@/components/animations/StaggerGrid";
import { BiddingButton } from "@/components/franchise/BiddingButton";
import { Icon } from "@/components/Icon";
import { SectionHeader } from "@/components/sections/SectionHeader";
import {
  feesNote,
  franchiseCtas,
  type FranchisePageContent,
} from "@/lib/franchise-content";

/** Three benefit cards. */
export function BenefitsSection({
  content,
}: {
  content: FranchisePageContent["benefits"];
}) {
  const { intro, items } = content;
  return (
    <section aria-labelledby={intro.headingId} className="section-y">
      <div className="layout-container">
        <SectionHeader
          headingId={intro.headingId}
          eyebrow={intro.eyebrow}
          title={intro.title}
          description={intro.description}
        />
        <StaggerGrid as="ul" columns={3} className="mt-12 gap-5 sm:mt-16">
          {items.map((item) => (
            <StaggerItem key={item.title} as="li" className="h-full">
              <div
                data-accent="primary"
                className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-tone-soft text-tone-ink">
                  <Icon name={item.icon} className="size-6" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

/** The four ideal partner profiles. */
export function WhoItsForSection({
  content,
}: {
  content: FranchisePageContent["whoFor"];
}) {
  const { intro, profiles } = content;
  return (
    <section
      aria-labelledby={intro.headingId}
      className="bg-surface section-y"
    >
      <div className="layout-container">
        <SectionHeader
          headingId={intro.headingId}
          eyebrow={intro.eyebrow}
          title={intro.title}
          description={intro.description}
        />
        <StaggerGrid
          as="ul"
          columns={4}
          className="mt-12 gap-5 sm:mt-16"
        >
          {profiles.map((profile) => (
            <StaggerItem key={profile.title} as="li" className="h-full">
              <div
                data-accent="primary"
                className="flex h-full flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-soft"
              >
                <span className="flex size-14 items-center justify-center rounded-2xl bg-tone-soft text-tone-ink">
                  <Icon
                    name={profile.icon}
                    className="size-7"
                    strokeWidth={1.75}
                  />
                </span>
                <h3 className="mt-5 text-base font-bold">{profile.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {profile.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

/** Five-step summary with a link to the full timeline. */
export function ProcessSummarySection({
  content,
}: {
  content: FranchisePageContent["process"];
}) {
  const { intro, steps, stepLabel, timelineCta } = content;
  return (
    <section aria-labelledby={intro.headingId} className="section-y">
      <div className="layout-container">
        <SectionHeader
          headingId={intro.headingId}
          eyebrow={intro.eyebrow}
          title={intro.title}
          description={intro.description}
        />
        <StaggerGrid
          as="ul"
          columns={1}
          className="mt-12 gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-5"
        >
          {steps.map((step, index) => (
            <StaggerItem key={step.title} as="li" className="h-full">
              <div
                data-accent="primary"
                className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-tone-soft text-tone-ink">
                    <Icon
                      name={step.icon}
                      className="size-5"
                      strokeWidth={1.75}
                    />
                  </span>
                  <span className="text-xs font-bold tracking-wide text-tone-ink uppercase">
                    {stepLabel} {index + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <FadeIn className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className="max-w-2xl text-sm text-muted-foreground">{feesNote}</p>
          <Link
            href={timelineCta.href}
            className="group inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-primary outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {timelineCta.label}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

/** Gradient call-to-action band. Used at the bottom of the franchise pages. */
export function FranchiseCtaBand({
  headingId,
  title,
  description,
  secondary,
  showZonesLink = false,
}: {
  headingId: string;
  title: string;
  description: string;
  secondary?: { label: string; href: string };
  /** Also offer "Check zone availability". */
  showZonesLink?: boolean;
}) {
  return (
    <section aria-labelledby={headingId} className="section-y">
      <div className="layout-container">
        <FadeIn>
          <div className="relative isolate overflow-hidden rounded-3xl bg-brand-gradient px-6 py-14 text-center text-white shadow-lift sm:px-12 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
            >
              <div className="absolute -top-28 -right-20 size-80 rounded-full bg-white/10" />
              <div className="absolute -bottom-36 -left-16 size-96 rounded-full bg-black/10" />
            </div>

            <h2
              id={headingId}
              className="mx-auto max-w-2xl text-3xl font-extrabold sm:text-4xl lg:text-5xl"
            >
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              {description}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-5 sm:flex-row">
              <BiddingButton variant="inverse" />
              {showZonesLink && (
                <Link
                  href={franchiseCtas.checkZones.href}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-sm font-semibold text-white outline-none transition-colors hover:bg-white/15 focus-visible:ring-3 focus-visible:ring-white/60"
                >
                  <MapPinned aria-hidden="true" className="size-4" />
                  {franchiseCtas.checkZones.label}
                </Link>
              )}
              {secondary && (
                <Link
                  href={secondary.href}
                  className="group inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-3 focus-visible:ring-white/60"
                >
                  {secondary.label}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </Link>
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
