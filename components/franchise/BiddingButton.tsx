import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getBiddingLink } from "@/lib/bidding-url";
import { biddingPlatform, franchiseCtas } from "@/lib/franchise-content";
import { cn } from "@/lib/utils";

const styles = {
  /** On a light surface. */
  primary:
    "bg-brand-gradient text-primary-foreground shadow-soft hover:brightness-110",
  /** On the brand gradient. */
  inverse: "bg-white text-primary shadow-lift hover:bg-white/90",
} as const;

/**
 * "Register on the bidding platform". Opens the bidding platform in a new tab
 * when NEXT_PUBLIC_BIDDING_URL is set, otherwise goes to the contact page.
 */
export function BiddingButton({
  variant = "primary",
  className,
}: {
  variant?: keyof typeof styles;
  className?: string;
}) {
  const { href, external } = getBiddingLink();

  return (
    <Button
      asChild
      size="lg"
      className={cn(
        "h-12 rounded-full px-7 text-sm font-semibold",
        styles[variant],
        className,
      )}
    >
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {franchiseCtas.registerLabel}
          <span className="sr-only"> {biddingPlatform.newTabLabel}</span>
          <ArrowRight aria-hidden="true" />
        </a>
      ) : (
        <Link href={href}>
          {franchiseCtas.registerLabel}
          <ArrowRight aria-hidden="true" />
        </Link>
      )}
    </Button>
  );
}
