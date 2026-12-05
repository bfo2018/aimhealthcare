import { StaggerGrid, StaggerItem } from "@/components/animations/StaggerGrid";
import { Icon } from "@/components/Icon";
import { SectionHeader } from "@/components/sections/SectionHeader";
import type { JoinDoctorPageContent } from "@/lib/join-content";

/** Four benefit cards. */
export function PartnerBenefits({
  content,
}: {
  content: JoinDoctorPageContent["benefits"];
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
        <StaggerGrid
          as="ul"
          columns={4}
          className="mt-12 gap-5 sm:mt-16"
        >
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
