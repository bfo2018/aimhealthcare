import { StaggerGrid, StaggerItem } from "@/components/animations/StaggerGrid";
import { Icon } from "@/components/Icon";
import type { AccentColor, IconStep } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Staggered grid of icon cards. Pass `stepLabel` to number them as steps.
 * `accent` sets the tone used for icons and numbers.
 */
export function IconCardGrid({
  items,
  stepLabel,
  accent = "primary",
  className,
}: {
  items: IconStep[];
  stepLabel?: string;
  accent?: AccentColor;
  className?: string;
}) {
  return (
    <StaggerGrid as="ul" columns={1} className={cn("gap-5", className)}>
      {items.map((item, index) => (
        <StaggerItem key={item.title} as="li" className="h-full">
          <div
            data-accent={accent}
            className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-12 items-center justify-center rounded-xl bg-tone-soft text-tone-ink">
                <Icon name={item.icon} className="size-6" strokeWidth={1.75} />
              </span>
              {stepLabel && (
                <span className="text-xs font-bold tracking-wide text-tone-ink uppercase">
                  {stepLabel} {index + 1}
                </span>
              )}
            </div>
            <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </div>
        </StaggerItem>
      ))}
    </StaggerGrid>
  );
}
