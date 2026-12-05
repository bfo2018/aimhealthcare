import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { PartnerDownloadButton } from "@/components/join/PartnerDownloadButton";
import { siteConfig } from "@/lib/data";
import { fillApp, type JoinDoctorPageContent } from "@/lib/join-content";

/** Gradient call-to-action band at the bottom of /join/doctor. */
export function PartnerFinalCta({
  content,
  action,
}: {
  content: JoinDoctorPageContent["finalCta"];
  /** Replaces the default partner-app download button. */
  action?: ReactNode;
}) {
  return (
    <section aria-labelledby={content.headingId} className="section-y">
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
              id={content.headingId}
              className="mx-auto max-w-2xl text-3xl font-extrabold sm:text-4xl lg:text-5xl"
            >
              {content.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              {fillApp(content.description, siteConfig.partnerApp.name)}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
              {action ?? <PartnerDownloadButton variant="inverse" />}
              <Link
                href={content.contact.href}
                className="group inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-white outline-none focus-visible:ring-3 focus-visible:ring-white/60"
              >
                {content.contact.label}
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
