import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { PartnerDownloadButton } from "@/components/join/PartnerDownloadButton";
import { PartnerRequestIllustration } from "@/components/join/PartnerRequestIllustration";
import type { JoinDoctorPageContent } from "@/lib/join-content";

export function PartnerHero({
  content,
  illustration,
  action,
}: {
  content: JoinDoctorPageContent["hero"];
  /** Replaces the doctor illustration. Receives the hero's label props itself. */
  illustration?: ReactNode;
  /** Replaces the download button. Pass `null` for no button. */
  action?: ReactNode;
}) {
  return (
    <section
      aria-labelledby={content.headingId}
      className="relative overflow-x-clip bg-brand-glow"
    >
      <div className="layout-container grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-24">
        <div className="text-center lg:text-left">
          <FadeIn eager>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground">
              <span className="size-1.5 rounded-full bg-primary" />
              {content.badge}
            </span>
          </FadeIn>

          <FadeIn eager delay={0.08}>
            <h1
              id={content.headingId}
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
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              {action === undefined ? <PartnerDownloadButton /> : action}
              <Link
                href={content.secondaryCta.href}
                className="group inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-primary outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {content.secondaryCta.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </FadeIn>
        </div>

        <FadeIn eager direction="up" distance={32} delay={0.2}>
          <div className="mx-auto max-w-md">
            <div className="rounded-3xl border border-border bg-white/70 p-3 shadow-lift backdrop-blur sm:p-4">
              {illustration ?? (
                <PartnerRequestIllustration
                  label={content.illustrationLabel}
                  pauseLabel={content.illustrationPause}
                  playLabel={content.illustrationPlay}
                />
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
