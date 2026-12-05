import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { BiddingLink } from "@/lib/bidding-url";
import { cn } from "@/lib/utils";

/**
 * "Register to bid". The destination (`link`) is resolved on the server by
 * `getBiddingLink()` from NEXT_PUBLIC_BIDDING_URL, with /contact as fallback.
 * No hooks, so it works in server and client components alike.
 */
export function RegisterToBidLink({
  link,
  label,
  newTabLabel,
  size = "default",
  className,
}: {
  link: BiddingLink;
  label: string;
  /** Screen-reader note for links that open in a new tab. */
  newTabLabel: string;
  size?: "default" | "lg";
  className?: string;
}) {
  const classes = cn(
    "rounded-full bg-brand-gradient font-semibold text-primary-foreground shadow-soft hover:brightness-110",
    size === "lg" ? "h-12 px-7 text-sm" : "h-10 px-5 text-sm",
    className,
  );

  return (
    <Button asChild size={size === "lg" ? "lg" : "default"} className={classes}>
      {link.external ? (
        <a href={link.href} target="_blank" rel="noopener noreferrer">
          {label}
          <span className="sr-only"> {newTabLabel}</span>
          <ArrowRight aria-hidden="true" />
        </a>
      ) : (
        <Link href={link.href}>
          {label}
          <ArrowRight aria-hidden="true" />
        </Link>
      )}
    </Button>
  );
}
