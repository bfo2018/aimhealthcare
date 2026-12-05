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
  /** Actions or extra content shown below the description. */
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
          "layout-container relative text-center",
          compact ? "py-6 sm:py-8" : "py-16 sm:py-24",
        )}
      >
        <FadeIn eager className="mx-auto max-w-3xl">
          {icon && (
            <span
              className={cn(
                "mx-auto mb-6 flex size-14 items-center justify-center rounded-2xl",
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
                ? "mt-3 text-3xl sm:text-4xl"
                : "mt-5 text-4xl sm:text-5xl",
            )}
          >
            {intro.title}
          </h1>
          <p
            className={cn(
              compact ? "mt-3 [@media(max-height:620px)]:hidden" : "mt-5",
              "text-base leading-relaxed sm:text-lg",
              emergency ? "text-white/90" : "text-muted-foreground",
            )}
          >
            {intro.description}
          </p>
        </FadeIn>

        {children && (
          <FadeIn eager delay={0.15} className={compact ? "mt-4" : "mt-9"}>
            {children}
          </FadeIn>
        )}
      </div>
    </section>
  );
}
