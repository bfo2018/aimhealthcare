"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/Logo";
import { siteConfig, type NavLink } from "@/lib/data";
import { cn } from "@/lib/utils";

const MENU_ID = "mobile-menu";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function linkClasses(active: boolean, emphasis?: NavLink["emphasis"]) {
  return cn(
    "rounded-lg text-sm font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
    emphasis === "emergency"
      ? "text-emergency hover:bg-emergency-soft"
      : active
        ? "text-primary"
        : "text-muted-foreground hover:bg-muted hover:text-foreground",
    active && emphasis !== "emergency" && "bg-primary-soft",
    active && emphasis === "emergency" && "bg-emergency-soft",
  );
}

export function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  // Escape closes the menu and hands focus back to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const panelVariants: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : -12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.25,
        ease: "easeOut",
        staggerChildren: reduceMotion ? 0 : 0.04,
        delayChildren: reduceMotion ? 0 : 0.05,
      },
    },
    exit: {
      opacity: 0,
      y: reduceMotion ? 0 : -8,
      transition: { duration: reduceMotion ? 0 : 0.18, ease: "easeIn" },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.2 },
    },
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-lg">
      <div className="layout-container flex h-16 items-center justify-between gap-4">
        <Logo onClick={close} priority />

        <nav
          aria-label={siteConfig.menu.navLabel}
          className="hidden items-center gap-1 xl:flex"
        >
          {siteConfig.navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(linkClasses(active, link.emphasis), "px-3 py-2")}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            size="lg"
            className="hidden h-10 rounded-full bg-brand-gradient px-5 text-sm font-semibold text-primary-foreground shadow-soft hover:brightness-110 sm:inline-flex"
          >
            <Link href={siteConfig.downloadCta.href}>
              <Download aria-hidden="true" />
              {siteConfig.downloadCta.label}
            </Link>
          </Button>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={
              open ? siteConfig.menu.closeLabel : siteConfig.menu.openLabel
            }
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-background text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 xl:hidden"
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              key="backdrop"
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              className="absolute inset-x-0 top-full h-dvh cursor-default bg-foreground/20 xl:hidden"
            />
            <motion.div
              key="panel"
              id={MENU_ID}
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute inset-x-0 top-full border-b border-border bg-background shadow-lift xl:hidden"
            >
              <nav
                aria-label={siteConfig.menu.navLabel}
                className="layout-container flex flex-col gap-1 py-4"
              >
                {siteConfig.navLinks.map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <motion.div key={link.href} variants={itemVariants}>
                      <Link
                        href={link.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          linkClasses(active, link.emphasis),
                          "block px-3 py-3 text-base",
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
                <motion.div variants={itemVariants} className="pt-3 sm:hidden">
                  <Button
                    asChild
                    size="lg"
                    className="h-11 w-full rounded-full bg-brand-gradient text-sm font-semibold text-primary-foreground shadow-soft hover:brightness-110"
                  >
                    <Link href={siteConfig.downloadCta.href} onClick={close}>
                      <Download aria-hidden="true" />
                      {siteConfig.downloadCta.label}
                    </Link>
                  </Button>
                </motion.div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
