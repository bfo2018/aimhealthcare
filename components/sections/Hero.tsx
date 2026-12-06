import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CountUp } from "@/components/animations/CountUp";
import { FadeIn } from "@/components/animations/FadeIn";
import { LottiePlayer } from "@/components/animations/LottiePlayer";
import { PhoneMockup } from "@/components/sections/PhoneMockup";
import { Button } from "@/components/ui/button";
import {
  hero,
  platformApps,
  services,
  siteConfig,
  type HeroFloatingElement,
} from "@/lib/data";
import { cn } from "@/lib/utils";

const floatingPositions: Record<HeroFloatingElement["position"], string> = {
  "top-left": "top-[10%] -left-3 sm:-left-16",
  "bottom-left": "bottom-[16%] -left-4 sm:-left-24",
  right: "top-[40%] -right-3 sm:-right-20",
};

// Offsets so the three chips never bob in sync.
const floatingTiming = [
  { duration: "5s", delay: "0s" },
  { duration: "6s", delay: "-2s" },
  { duration: "5.5s", delay: "-3.5s" },
];

function FloatingElement({
  element,
  index,
}: {
  element: HeroFloatingElement;
  index: number;
}) {
  const timing = floatingTiming[index % floatingTiming.length];
  return (
    <div
      data-accent={element.accent}
      className={cn("absolute z-10", floatingPositions[element.position])}
    >
      <div
        style={{
          animationDuration: timing.duration,
          animationDelay: timing.delay,
        }}
        className="animate-float flex items-center gap-2 rounded-2xl border border-border/70 bg-white/95 p-1.5 shadow-lift backdrop-blur motion-reduce:animate-none sm:pr-3.5"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-tone-soft p-1.5">
          <LottiePlayer
            src={element.lottie}
            placeholderIcon={element.icon}
            placeholder="icon"
            lazy={false}
          />
        </span>
        <span className="hidden text-xs font-semibold whitespace-nowrap text-foreground sm:inline">
          {element.caption}
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip bg-brand-glow"
    >
      <div className="layout-container grid items-center gap-16 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:py-28">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <FadeIn eager>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground">
              <span className="size-1.5 rounded-full bg-primary" />
              {hero.badge}
            </span>
          </FadeIn>

          <FadeIn eager delay={0.08}>
            <h1
              id="hero-heading"
              className="mt-6 text-4xl leading-[1.08] font-extrabold sm:text-5xl lg:text-6xl"
            >
              {hero.headline}{" "}
              <span className="text-brand-gradient">
                {hero.headlineHighlight}
              </span>
            </h1>
          </FadeIn>

          <FadeIn eager delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
              {hero.subheading}
            </p>
          </FadeIn>

          <FadeIn eager delay={0.24}>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-full px-7 text-sm font-semibold shadow-soft"
              >
                <Link href={siteConfig.downloadCta.href}>
                  {siteConfig.downloadCta.label}
                </Link>
              </Button>
              <Link
                href={hero.secondaryCta.href}
                className="group inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-primary outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {hero.secondaryCta.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </FadeIn>

          <FadeIn eager delay={0.32}>
            <ul className="mt-10 flex items-center justify-center gap-10 lg:justify-start">
              <li>
                <p className="text-3xl font-extrabold text-primary">
                  <CountUp to={services.length} />
                  <span aria-hidden="true">+</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  {hero.statLabels.services}
                </p>
              </li>
              <li className="h-10 w-px bg-border" aria-hidden="true" />
              <li>
                <p className="text-3xl font-extrabold text-primary">
                  <CountUp to={platformApps.length} />
                </p>
                <p className="text-sm text-muted-foreground">
                  {hero.statLabels.apps}
                </p>
              </li>
            </ul>
          </FadeIn>
        </div>

        {/* Visual */}
        <FadeIn
          eager
          direction="up"
          distance={40}
          delay={0.2}
          className="relative"
        >
          <div className="relative isolate mx-auto flex max-w-md items-center justify-center py-6">
            {/* Decorative backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-x-4 top-1/2 -z-10 aspect-square -translate-y-1/2 rounded-full border border-primary/15 bg-primary-soft/60"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-14 top-1/2 -z-10 aspect-square -translate-y-1/2 rounded-full border border-primary/10 bg-white/50"
            />

            <PhoneMockup />

            <div aria-hidden="true">
              {hero.floating.map((element, index) => (
                <FloatingElement
                  key={element.id}
                  element={element}
                  index={index}
                />
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
