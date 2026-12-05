"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CallToAction } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Overview is active only on its own page; the others also on their children. */
function isActive(pathname: string, href: string) {
  if (href === "/franchise") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Small navigation strip at the top of every /franchise page. */
export function FranchiseSubNav({
  ariaLabel,
  items,
}: {
  ariaLabel: string;
  items: CallToAction[];
}) {
  const pathname = usePathname();

  return (
    <nav
      aria-label={ariaLabel}
      className="border-b border-border bg-background"
    >
      <ul className="layout-container flex gap-1 overflow-x-auto py-2">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-9 items-center rounded-lg px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
                  active
                    ? "bg-primary-soft text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
