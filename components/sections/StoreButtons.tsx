import { Icon } from "@/components/Icon";
import { hero, type AppStoreLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

const buttonClasses =
  "relative inline-flex min-h-12 items-center gap-3 rounded-xl bg-foreground px-4 py-2 text-left text-background shadow-soft outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

/**
 * App Store / Google Play buttons for one app. A `null` link means the store
 * listing doesn't exist yet, so the button renders as an inert placeholder
 * with a "Coming soon" tag. Add the real URL in `lib/data.ts` to activate it.
 */
export function StoreButtons({
  links,
  label,
  className,
}: {
  links: AppStoreLinks;
  /** Accessible name for the button group. */
  label: string;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex flex-wrap items-center gap-3", className)}
    >
      {hero.storeButtons.map((button) => {
        const href = links[button.id];
        const content = (
          <>
            <Icon name={button.icon} className="size-6 shrink-0" />
            <span className="flex flex-col leading-tight">
              <span className="text-[11px] opacity-75">{button.eyebrow}</span>
              <span className="text-base font-semibold">{button.name}</span>
            </span>
          </>
        );

        if (!href) {
          return (
            <button
              key={button.id}
              type="button"
              aria-disabled="true"
              className={buttonClasses}
            >
              {content}
              <span className="absolute -top-3 right-2 rounded-full bg-success px-2 py-0.5 text-[10px] font-semibold text-success-foreground shadow-soft">
                {hero.comingSoonLabel}
              </span>
            </button>
          );
        }

        return (
          <a key={button.id} href={href} className={buttonClasses}>
            {content}
          </a>
        );
      })}
    </div>
  );
}
