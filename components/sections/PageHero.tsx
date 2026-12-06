import type { ReactNode } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Icon } from "@/components/Icon";
import type { AccentColor, PageIntro } from "@/lib/data";
import type { IconName } from "@/lib/icons";
import { cn } from "@/lib/utils";

/** Heading band shared by every inner page. */
export function PageHero({
  intro,
  headingId = "page-heading",
  tone = "default",
  icon,
  accent,
  compact = false,
  /** Text left, children right from `lg` up (stacks on small screens). */
  split = false,
  children,
}: {
  intro: PageIntro;
  headingId?: string;
  /** `emergency` renders a full red band with white text. */
  tone?: "default" | "emergency";
  icon?: IconName;
  accent?: AccentColor;
  /** Tighter spacing, for pages whose main visual should be seen first. */
  compact?: boolean;
  split?: boolean;
  /** Actions or extra content shown below the description (or beside it when `split`). */
  children?: ReactNode;
}) {
  const emergency = tone === "emergency";

  return (
    <section
      aria-labelledby={headingId}
      data-accent={accent}
      className={cn(
        "relative overflow-hidden",
        emergency
          ? "bg-linear-to-br from-emergency via-emergency to-[color-mix(in_oklch,var(--emergency),black_30%)] text-emergency-foreground"
          : "border-b border-border bg-brand-glow",
      )}
    >
      {emergency && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-32 -right-24 size-[26rem] rounded-full bg-white/10" />
          <div className="absolute -bottom-40 -left-20 size-[28rem] rounded-full bg-black/10" />
        </div>
      )}

      <div
        className={cn(
          "layout-container relative",
          split
            ? cn(
                "grid items-center gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10 xl:gap-14",
                compact ? "py-8 sm:py-10 lg:py-12" : "py-16 sm:py-24",
              )
            : cn(
                "text-center",
                compact ? "py-6 sm:py-8" : "py-16 sm:py-24",
              ),
        )}
      >
        <FadeIn
          eager
          className={cn(
            split ? "max-w-xl text-center lg:text-left" : "mx-auto max-w-3xl",
          )}
        >
          {icon && (
            <span
              className={cn(
                "mb-6 flex size-14 items-center justify-center rounded-2xl",
                split ? "mx-auto lg:mx-0" : "mx-auto",
                emergency
                  ? "emergency-pulse bg-white text-emergency [--pulse-color:white]"
                  : "bg-tone-soft text-tone-ink",
              )}
            >
              <Icon name={icon} className="size-7" strokeWidth={1.75} />
            </span>
          )}
          <span
            className={cn(
              "inline-flex rounded-full border px-3.5 py-1.5 text-xs font-semibold",
              emergency
                ? "border-white/25 bg-white/15 text-white"
                : "border-primary/20 bg-primary-soft text-secondary-foreground",
            )}
          >
            {intro.eyebrow}
          </span>
          <h1
            id={headingId}
            className={cn(
              "font-extrabold leading-[1.1]",
              compact
                ? split
                  ? "mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
                  : "mt-3 text-3xl sm:text-4xl"
                : "mt-5 text-4xl sm:text-5xl",
            )}
          >
            {intro.title}
          </h1>
          <p
            className={cn(
              compact
                ? split
                  ? "mt-4"
                  : "mt-3 [@media(max-height:620px)]:hidden"
                : "mt-5",
              "text-base leading-relaxed sm:text-lg",
              emergency ? "text-white/90" : "text-muted-foreground",
            )}
          >
            {intro.description}
          </p>
        </FadeIn>

        {children && (
          <FadeIn
            eager
            delay={0.15}
            className={cn(
              split
                ? "flex justify-center lg:justify-end"
                : compact
                  ? "mt-4"
                  : "mt-9",
            )}
          >
            {children}
          </FadeIn>
        )}
      </div>
    </section>
  );
}
