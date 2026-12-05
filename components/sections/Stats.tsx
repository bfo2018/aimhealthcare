import { CountUp } from "@/components/animations/CountUp";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerGrid, StaggerItem } from "@/components/animations/StaggerGrid";
import { Icon } from "@/components/Icon";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { stats } from "@/lib/data";

export function Stats() {
  return (
    <section
      id={stats.id}
      aria-labelledby="stats-heading"
      className="relative overflow-hidden bg-brand-gradient section-y"
    >
      {/* Decorative shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-24 size-96 rounded-full bg-white/10" />
        <div className="absolute -right-24 -bottom-40 size-[28rem] rounded-full bg-black/10" />
      </div>

      <div className="layout-container relative">
        <SectionHeader
          headingId="stats-heading"
          tone="inverse"
          eyebrow={stats.eyebrow}
          title={stats.title}
          description={stats.description}
        />

        <StaggerGrid
          as="ul"
          columns={4}
          className="mt-12 sm:mt-16"
          stagger={0.1}
        >
          {stats.items.map((item) => (
            <StaggerItem
              key={item.id}
              as="li"
              hoverLift={false}
              className="h-full"
            >
              <div className="flex h-full flex-col rounded-2xl border border-white/20 bg-white/10 p-6 text-white backdrop-blur-sm">
                <span className="flex size-11 items-center justify-center rounded-xl bg-white/15">
                  <Icon
                    name={item.icon}
                    className="size-5"
                    strokeWidth={1.75}
                  />
                </span>
                <p className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
                  <CountUp
                    to={item.value}
                    prefix={item.prefix}
                    suffix={item.suffix}
                  />
                </p>
                <p className="mt-2 text-base font-bold">{item.label}</p>
                <p className="mt-1 text-sm text-white/80">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {stats.placeholderNote && (
          <FadeIn delay={0.2}>
            <p className="mt-8 text-center text-xs text-white/75">
              {stats.placeholderNote}
            </p>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
