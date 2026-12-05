import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerGrid, StaggerItem } from "@/components/animations/StaggerGrid";
import { Icon } from "@/components/Icon";
import type { JoinHubContent } from "@/lib/join-content";

/**
 * The /join hub: one headline, one line and a large card per enabled option.
 * Options with `enabled: false` in `lib/join-content.ts` are never rendered.
 */
export function JoinHub({ content }: { content: JoinHubContent }) {
  const options = content.options.filter((option) => option.enabled);

  return (
    <>
      <section
        aria-labelledby={content.headingId}
        className="border-b border-border bg-brand-glow"
      >
        <div className="layout-container py-16 text-center sm:py-24">
          <FadeIn eager className="mx-auto max-w-2xl">
            <h1
              id={content.headingId}
              className="text-4xl leading-[1.1] font-extrabold sm:text-5xl"
            >
              {content.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {content.line}
            </p>
          </FadeIn>
        </div>
      </section>

      <section aria-label={content.optionsLabel} className="section-y">
        <div className="layout-container">
          <StaggerGrid
            as="ul"
            columns={2}
            className="mx-auto max-w-4xl gap-6"
          >
            {options.map((option) => (
              <StaggerItem key={option.id} as="li" className="h-full">
                <div
                  data-accent={option.accent}
                  className="flex h-full flex-col rounded-3xl border border-border bg-card p-8 shadow-soft sm:p-10"
                >
                  <span className="flex size-16 items-center justify-center rounded-2xl bg-tone-soft text-tone-ink">
                    <Icon name={option.icon} className="size-8" strokeWidth={1.6} />
                  </span>
                  <h2 className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-2xl font-extrabold">
                    {option.title}
                    {option.tag && (
                      <span className="rounded-full bg-tone-soft px-2.5 py-1 text-xs font-semibold text-tone-ink">
                        {option.tag}
                      </span>
                    )}
                  </h2>
                  <p className="mt-2 flex-1 text-base leading-relaxed text-muted-foreground">
                    {option.description}
                  </p>
                  <Link
                    href={option.cta.href}
                    className="group mt-8 inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-tone-solid px-6 text-sm font-semibold text-tone-on shadow-soft outline-none transition-[filter] hover:brightness-110 focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {option.cta.label}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
