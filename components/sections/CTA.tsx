import Link from "next/link";
import { ArrowRight, HeartPulse, Pill, Stethoscope } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StoreButtons } from "@/components/sections/StoreButtons";
import { cta, getApp } from "@/lib/data";

const floatingIcons = [
  {
    Icon: Stethoscope,
    className: "top-8 left-[8%] hidden sm:flex",
    delay: "0s",
  },
  {
    Icon: Pill,
    className: "bottom-10 left-[16%] hidden lg:flex",
    delay: "-2s",
  },
  {
    Icon: HeartPulse,
    className: "top-12 right-[10%] hidden sm:flex",
    delay: "-3.5s",
  },
];

export function CTA() {
  const patientStoreLinks = getApp("patient").storeLinks;

  return (
    <section id={cta.id} aria-labelledby="cta-heading" className="section-y">
      <div className="layout-container">
        <FadeIn>
          <div className="relative isolate overflow-hidden rounded-3xl bg-brand-gradient px-6 py-14 text-center text-white shadow-lift sm:px-12 sm:py-20">
            {/* Decorative background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
            >
              <div className="absolute -top-28 -right-20 size-80 rounded-full bg-white/10" />
              <div className="absolute -bottom-36 -left-16 size-96 rounded-full bg-black/10" />
              {floatingIcons.map(({ Icon, className, delay }) => (
                <span
                  key={className}
                  style={{ animationDelay: delay }}
                  className={`animate-float absolute size-12 items-center justify-center rounded-2xl bg-white/15 motion-reduce:animate-none ${className}`}
                >
                  <Icon className="size-6" />
                </span>
              ))}
            </div>

            <h2
              id="cta-heading"
              className="mx-auto max-w-2xl text-3xl font-extrabold sm:text-4xl lg:text-5xl"
            >
              {cta.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              {cta.description}
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              {cta.supportingText}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-5 sm:flex-row">
              <StoreButtons
                links={patientStoreLinks}
                label={cta.storeGroupLabel}
                className="justify-center"
              />
              <Link
                href={cta.secondaryCta.href}
                className="group inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-3 focus-visible:ring-white/60"
              >
                {cta.secondaryCta.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
