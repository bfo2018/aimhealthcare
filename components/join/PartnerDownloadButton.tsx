import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getApp, siteConfig, type AppId } from "@/lib/data";
import { fillApp, joinDownload } from "@/lib/join-content";
import { cn } from "@/lib/utils";

const styles = {
  /** On a light surface. */
  primary:
    "bg-brand-gradient text-primary-foreground shadow-soft hover:brightness-110",
  /** On the brand gradient. */
  inverse: "bg-white text-primary shadow-lift hover:bg-white/90",
  /** A quieter button on a light surface. */
  outline:
    "border border-border bg-white text-primary shadow-soft hover:bg-primary-soft",
} as const;

/** One link, or the chooser page when both stores have a listing. */
function resolveHref(
  links: { appStore: string | null; playStore: string | null },
  chooserHref: string,
) {
  const { appStore, playStore } = links;
  if (appStore && playStore) return chooserHref;
  return appStore ?? playStore;
}

/**
 * "Download the AIM Practitioner App". The destination comes from the store
 * links of the Practitioner app in `lib/data.ts` (still `null` placeholders),
 * so the button is inert and marked "Coming soon" until a real link is added.
 * It never names a store.
 */
export function PartnerDownloadButton({
  variant = "primary",
  className,
  appId = "doctor",
  label: labelOverride,
}: {
  variant?: keyof typeof styles;
  className?: string;
  /** Which app's store links to use. Defaults to the AIM Practitioner App. */
  appId?: AppId;
  /** Full button text. Defaults to "Download the {app}" for the practitioner app. */
  label?: string;
}) {
  const label =
    labelOverride ?? fillApp(joinDownload.label, siteConfig.partnerApp.name);
  const href = resolveHref(
    getApp(appId).storeLinks,
    appId === "doctor" ? joinDownload.chooserHref : `/apps#${appId}`,
  );
  // The label plus the "Coming soon" tag is wider than a phone screen, so the
  // button may wrap onto two lines instead of pushing the page wider.
  const classes = cn(
    "h-auto min-h-12 max-w-full flex-wrap gap-x-2 gap-y-1 rounded-full px-6 py-2 text-center text-sm font-semibold whitespace-normal sm:px-7",
    styles[variant],
    className,
  );

  if (!href) {
    return (
      <Button
        type="button"
        size="lg"
        aria-disabled="true"
        className={cn(
          classes,
          "cursor-default hover:brightness-100 active:translate-y-0",
          variant === "inverse" && "hover:bg-white",
          variant === "outline" && "hover:bg-white",
        )}
      >
        <Download aria-hidden="true" />
        {label}
        <span
          className={cn(
            "ml-1 rounded-full px-2 py-0.5 text-[11px] font-semibold",
            variant === "primary"
              ? "bg-white/25 text-primary-foreground"
              : "bg-primary-soft text-secondary-foreground",
          )}
        >
          {joinDownload.comingSoon}
        </span>
      </Button>
    );
  }

  return (
    <Button asChild size="lg" className={classes}>
      <a href={href}>
        <Download aria-hidden="true" />
        {label}
      </a>
    </Button>
  );
}
