import Link from "next/link";
import { ArrowRight, MapPinned } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { BiddingButton } from "@/components/franchise/BiddingButton";
import { ZoneGridIllustration } from "@/components/franchise/ZoneGridIllustration";
import { franchiseCtas, type FranchisePageContent } from "@/lib/franchise-content";

export function FranchiseHero({
  content,
}: {
  content: FranchisePageContent["hero"];
}) {
  return (
    <section
      aria-labelledby="franchise-hero-heading"
      className="relative overflow-x-clip bg-brand-glow"
    >
      <div className="layout-container grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:py-28">
        <div className="text-center lg:text-left">
          <FadeIn eager>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground">
              <span className="size-1.5 rounded-full bg-primary" />
              {content.badge}
            </span>
          </FadeIn>

          <FadeIn eager delay={0.08}>
            <h1
              id="franchise-hero-heading"
              className="mt-6 text-4xl leading-[1.08] font-extrabold sm:text-5xl lg:text-6xl"
            >
              {content.headline}{" "}
              <span className="text-brand-gradient">
                {content.headlineHighlight}
              </span>
            </h1>
          </FadeIn>

          <FadeIn eager delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
              {content.subheading}
            </p>
          </FadeIn>

          <FadeIn eager delay={0.24}>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <BiddingButton />
              <Link
                href={franchiseCtas.checkZones.href}
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-primary/30 bg-background px-6 text-sm font-semibold text-primary outline-none transition-colors hover:bg-primary-soft focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <MapPinned aria-hidden="true" className="size-4" />
                {franchiseCtas.checkZones.label}
              </Link>
              <Link
                href={franchiseCtas.howItWorks.href}
                className="group inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-primary outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {franchiseCtas.howItWorks.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </FadeIn>
        </div>

        <FadeIn eager direction="up" distance={32} delay={0.2}>
          <figure className="mx-auto max-w-md" aria-label={content.illustrationLabel}>
            <div className="rounded-3xl border border-border bg-white/70 p-4 shadow-lift backdrop-blur sm:p-6">
              <ZoneGridIllustration className="h-auto w-full" />
            </div>
          </figure>
        </FadeIn>
      </div>
    </section>
  );
}
