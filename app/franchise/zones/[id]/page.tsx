import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/animations/FadeIn";
import {
  StaggerGrid,
  StaggerItem,
} from "@/components/animations/StaggerGrid";
import { RegisterToBidLink } from "@/components/franchise/RegisterToBidLink";
import { ZoneStatusBadge } from "@/components/franchise/ZoneStatusBadge";
import { getBiddingLink } from "@/lib/bidding-url";
import {
  biddingPlatform,
  zoneBackLink,
  zoneInterestContent,
  zoneDetailContent as detail,
  zoneStatusContent,
  zonesPage,
} from "@/lib/franchise-content";
import { titledMetadata } from "@/lib/metadata";
import { fill, zoneTitle } from "@/lib/zone-utils";
import { getFallbackZoneIds, getZones, type Zone } from "@/lib/zones";

// The whole page must stay static. With `cacheComponents`, `dynamicParams` is
// not available, so this is what makes the first visit to an unknown id wait
// for the real result and answer with a proper 404 status (not a 200 shell).
export const ensureStatic = "navigation";

type Props = { params: Promise<{ id: string }> };

async function findZone(params: Props["params"]): Promise<Zone> {
  const { id } = await params;
  const { zones } = await getZones();
  const zone = zones.find((item) => item.id === id);
  if (!zone) notFound();
  return zone;
}

export async function generateStaticParams() {
  const { zones } = await getZones();
  // If the API is unreachable at build time, still pre-render the known pages
  // instead of failing the build (they are refreshed on the next revalidation).
  const ids = zones.length > 0 ? zones.map((zone) => zone.id) : getFallbackZoneIds();
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const zone = await findZone(params);
  const values = {
    zone: `${zone.city} ${zone.name}`,
    city: zone.city,
    state: zone.state,
    pincodes: zone.pincodes.join(", "),
  };
  return titledMetadata(
    {
      title: fill(detail.meta.title, values),
      description: fill(detail.meta.description, values),
    },
    `/franchise/zones/${zone.id}`,
  );
}

// No JSON-LD on purpose: zone data is not marked up as structured data.
export default async function ZoneDetailPage({ params }: Props) {
  const zone = await findZone(params);
  const { source } = await getZones();
  const interestEnabled = source === "api";
  const status = zoneStatusContent[zone.publicStatus];
  const sold = zone.publicStatus === "sold";

  const facts = [
    { label: detail.stateLabel, value: zone.state },
    { label: detail.cityLabel, value: zone.city },
    ...(zone.region ? [{ label: detail.regionLabel, value: zone.region }] : []),
    ...(zone.areaType
      ? [{ label: detail.areaTypeLabel, value: zone.areaType }]
      : []),
  ];

  return (
    <>
      <section
        aria-labelledby="zone-heading"
        className="relative overflow-hidden border-b border-border bg-brand-glow"
      >
        <div className="layout-container py-10 sm:py-14">
          <FadeIn eager>
            <Link
              href={zoneBackLink.href}
              className="group inline-flex items-center gap-1.5 rounded-lg py-2 text-sm font-semibold text-primary outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <ArrowLeft
                aria-hidden="true"
                className="size-4 transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
              />
              {zoneBackLink.label}
            </Link>
          </FadeIn>

          <FadeIn eager delay={0.08}>
            <h1
              id="zone-heading"
              className="mt-4 text-4xl leading-[1.1] font-extrabold sm:text-5xl"
            >
              {zoneTitle(zone)}
            </h1>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">
              {[zone.state, zone.region].filter(Boolean).join(" · ")}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <ZoneStatusBadge
                status={zone.publicStatus}
                label={status.label}
                className="px-3 py-1.5 text-sm"
              />
              {zone.areaType && (
                <span className="inline-flex rounded-full bg-primary-soft px-3 py-1.5 text-sm font-semibold text-secondary-foreground">
                  {zone.areaType}
                </span>
              )}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-surface py-12 sm:py-16">
        <div className="layout-container grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <FadeIn className="space-y-8 rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <div>
              <h2 className="text-xl font-bold">{detail.locationHeading}</h2>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 font-semibold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2 className="text-xl font-bold">{detail.pincodesHeading}</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {zone.pincodes.map((pincode) => (
                  <li
                    key={pincode}
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-sm font-semibold tabular-nums"
                  >
                    {pincode}
                  </li>
                ))}
              </ul>
            </div>

            {zone.areas.length > 0 && (
            <div>
              <h2 className="text-xl font-bold">{detail.areasHeading}</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {zone.areas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full bg-muted px-3 py-1.5 text-sm font-medium"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
            )}
          </FadeIn>

          <FadeIn delay={0.1} className="lg:self-start">
            <aside
              aria-labelledby="zone-status-heading"
              className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8"
            >
              <h2 id="zone-status-heading" className="text-xl font-bold">
                {detail.statusLabel}
              </h2>
              <p className="mt-4">
                <ZoneStatusBadge
                  status={zone.publicStatus}
                  label={status.label}
                  className="px-3 py-1.5 text-sm"
                />
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {status.description}
              </p>
              {zone.publicStatus === "available" && (
                interestEnabled ? (
                  <div className="mt-6 flex flex-col items-start gap-3">
                    <Button
                      asChild
                      size="lg"
                      className="h-12 rounded-full bg-brand-gradient px-7 text-sm font-semibold text-primary-foreground shadow-soft hover:brightness-110"
                    >
                      <Link
                        href={`/franchise/zones?select=${encodeURIComponent(zone.id)}`}
                      >
                        {zoneInterestContent.detail.expressInterest}
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    </Button>
                    <RegisterToBidLink
                      link={getBiddingLink()}
                      label={zoneInterestContent.detail.registerSecondary}
                      newTabLabel={biddingPlatform.newTabLabel}
                      size="lg"
                      className="border border-border bg-background! bg-none! text-primary! shadow-none hover:bg-muted! hover:brightness-100"
                    />
                  </div>
                ) : (
                  <div className="mt-6">
                    <RegisterToBidLink
                      link={getBiddingLink()}
                      label={zonesPage.card.registerLabel}
                      newTabLabel={biddingPlatform.newTabLabel}
                      size="lg"
                    />
                  </div>
                )
              )}
            </aside>
          </FadeIn>
        </div>
      </section>

      <section aria-labelledby={detail.how.headingId} className="section-y">
        <div className="layout-container">
          {sold ? (
            <FadeIn className="mx-auto max-w-2xl text-center">
              <h2
                id={detail.how.headingId}
                className="text-2xl font-extrabold sm:text-3xl"
              >
                {detail.soldNote.title}
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                {detail.soldNote.description}
              </p>
              <Link
                href={detail.soldNote.cta.href}
                className="group mt-5 inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-primary outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {detail.soldNote.cta.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
            </FadeIn>
          ) : (
            <>
              <FadeIn className="mx-auto max-w-2xl text-center">
                <h2
                  id={detail.how.headingId}
                  className="text-2xl font-extrabold sm:text-3xl"
                >
                  {detail.how.title}
                </h2>
              </FadeIn>
              <StaggerGrid
                as="ul"
                columns={1}
                className="mt-10 gap-5 sm:grid-cols-3"
              >
                {detail.how.steps.map((step, index) => (
                  <StaggerItem key={step.title} as="li" className="h-full">
                    <div
                      data-accent="primary"
                      className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft"
                    >
                      <span className="flex size-10 items-center justify-center rounded-xl bg-tone-soft text-sm font-extrabold text-tone-ink">
                        <span className="sr-only">
                          {detail.how.stepLabel}{" "}
                        </span>
                        {index + 1}
                      </span>
                      <h3 className="mt-4 text-base font-bold">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </>
          )}
        </div>
      </section>
    </>
  );
}
