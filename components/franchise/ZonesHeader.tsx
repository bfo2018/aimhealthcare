import { CountUp } from "@/components/animations/CountUp";
import { FadeIn } from "@/components/animations/FadeIn";
import type { ZonesPageContent } from "@/lib/franchise-content";

/** Headline, one line of text and three animated counters. */
export function ZonesHeader({
  content,
  counts,
}: {
  content: ZonesPageContent["header"];
  counts: { total: number; available: number; sold: number };
}) {
  const counters = [
    { label: content.counters.total, value: counts.total },
    { label: content.counters.available, value: counts.available },
    { label: content.counters.sold, value: counts.sold },
  ];

  return (
    <section
      aria-labelledby={content.headingId}
      className="relative overflow-hidden border-b border-border bg-brand-glow"
    >
      <div className="layout-container py-12 text-center sm:py-16">
        <FadeIn eager className="mx-auto max-w-3xl">
          <span className="inline-flex rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground">
            {content.eyebrow}
          </span>
          <h1
            id={content.headingId}
            className="mt-5 text-4xl leading-[1.1] font-extrabold sm:text-5xl"
          >
            {content.headline}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {content.text}
          </p>
        </FadeIn>

        <FadeIn eager delay={0.15}>
          <dl className="mx-auto mt-10 grid max-w-xl grid-cols-3 gap-3 sm:gap-5">
            {counters.map((counter) => (
              <div
                key={counter.label}
                className="flex flex-col-reverse rounded-2xl border border-border bg-white/80 px-3 py-5 shadow-soft backdrop-blur"
              >
                <dt className="mt-1 text-xs font-semibold text-muted-foreground sm:text-sm">
                  {counter.label}
                </dt>
                <dd className="text-3xl font-extrabold text-primary sm:text-4xl">
                  <CountUp to={counter.value} duration={1.4} />
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
    </section>
  );
}
