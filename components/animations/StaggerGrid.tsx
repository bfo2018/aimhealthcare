"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const columnClasses = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
} as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export interface StaggerGridProps {
  children: ReactNode;
  className?: string;
  /** Responsive column preset. Pass `className` to fully customise instead. */
  columns?: keyof typeof columnClasses;
  /** Render a `ul` (pair with `<StaggerItem as="li">`) for list semantics. */
  as?: "div" | "ul";
  /** Seconds between each child. */
  stagger?: number;
  /** Seconds before the first child. */
  delay?: number;
  once?: boolean;
  amount?: number;
}

/**
 * Grid whose direct `StaggerItem` children fade-and-rise one after another
 * when the grid scrolls into view.
 */
export function StaggerGrid({
  children,
  className,
  columns = 3,
  as = "div",
  stagger = 0.08,
  delay = 0,
  once = true,
  amount = 0.15,
}: StaggerGridProps) {
  const reduceMotion = useReducedMotion();
  const Tag = as === "ul" ? motion.ul : motion.div;

  const variants: Variants = {
    hidden: {},
    visible: {
      transition: reduceMotion
        ? { staggerChildren: 0 }
        : { staggerChildren: stagger, delayChildren: delay },
    },
  };

  return (
    <Tag
      className={cn("grid gap-6", columnClasses[columns], className)}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
    >
      {children}
    </Tag>
  );
}

export interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
  /** Travel distance in px. */
  distance?: number;
  /** Gentle lift while hovered (transform only). Defaults to true. */
  hoverLift?: boolean;
}

/** A single animated child of `StaggerGrid`. */
export function StaggerItem({
  children,
  className,
  as = "div",
  distance = 24,
  hoverLift = true,
}: StaggerItemProps) {
  const reduceMotion = useReducedMotion();
  const Tag = as === "li" ? motion.li : motion.div;

  const variants: Variants = {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: reduceMotion
        ? { duration: 0 }
        : { duration: 0.55, ease: EASE },
    },
  };

  return (
    <Tag
      className={className}
      variants={variants}
      whileHover={
        hoverLift && !reduceMotion
          ? { y: -4, transition: { duration: 0.2, ease: "easeOut" } }
          : undefined
      }
    >
      {children}
    </Tag>
  );
}
