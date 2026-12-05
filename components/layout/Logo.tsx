import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

type LogoVariant = keyof typeof siteConfig.logo;

/**
 * The official AIM logo as a link to the home page.
 *
 * `variant` picks the file for the background it sits on:
 * - `color` (navy): default, for light backgrounds.
 * - `black`: larger file, for big use on light backgrounds.
 * - `white`: for dark or coloured backgrounds.
 *
 * The files are used as-is (never recoloured). Only the displayed height is
 * set by `className`; width follows the file's aspect ratio.
 */
export function Logo({
  className,
  imageClassName,
  variant = "color",
  priority = false,
  onClick,
}: {
  className?: string;
  /** Sizing for the image, e.g. "h-11". Defaults to a header-sized logo. */
  imageClassName?: string;
  variant?: LogoVariant;
  /** Preload the image. Use only for the logo that is visible on first paint. */
  priority?: boolean;
  onClick?: () => void;
}) {
  const logo = siteConfig.logo[variant];

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={siteConfig.homeLabel}
      className={cn(
        "inline-flex items-center rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        // Next.js 16 replaced `priority` with `preload`.
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        className={cn("h-11 w-auto", imageClassName)}
      />
    </Link>
  );
}
