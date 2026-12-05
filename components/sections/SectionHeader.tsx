import { FadeIn } from "@/components/animations/FadeIn";
import { cn } from "@/lib/utils";

/** Centered eyebrow + heading + description used at the top of sections. */
export function SectionHeader({
  headingId,
  eyebrow,
  title,
  description,
  tone = "default",
  className,
}: {
  headingId: string;
  eyebrow: string;
  title: string;
  description?: string;
  /** `inverse` for use on the brand gradient. */
  tone?: "default" | "inverse";
  className?: string;
}) {
  const inverse = tone === "inverse";
  return (
    <FadeIn className={cn("mx-auto max-w-2xl text-center", className)}>
      <span
        className={cn(
          "inline-flex rounded-full border px-3.5 py-1.5 text-xs font-semibold",
          inverse
            ? "border-white/25 bg-white/15 text-white"
            : "border-primary/20 bg-primary-soft text-secondary-foreground",
        )}
      >
        {eyebrow}
      </span>
      <h2
        id={headingId}
        className={cn(
          "mt-5 text-3xl font-extrabold sm:text-4xl",
          inverse && "text-white",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            inverse ? "text-white/85" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      )}
    </FadeIn>
  );
}
