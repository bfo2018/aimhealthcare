"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "none";

const tags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  li: motion.li,
  span: motion.span,
  p: motion.p,
} as const;

export interface FadeInProps {
  children: ReactNode;
  className?: string;
  /** Element to render. Defaults to `div`. */
  as?: keyof typeof tags;
  /** Direction the element travels from. Defaults to rising from below. */
  direction?: Direction;
  /** Travel distance in px. */
  distance?: number;
  /** Delay in seconds. */
  delay?: number;
  /** Duration in seconds. */
  duration?: number;
  /** Animate only the first time it scrolls into view. Defaults to true. */
  once?: boolean;
  /** Fraction of the element that must be visible to trigger (0–1). */
  amount?: number;
  /**
   * For above-the-fold content. Uses a pure CSS animation that starts on
   * first paint (no JavaScript or scroll trigger needed), so the content is
   * visible immediately and doesn't hurt Largest Contentful Paint.
   */
  eager?: boolean;
}

function offset(direction: Direction, distance: number) {
  switch (direction) {
    case "up":
      return { y: distance };
    case "down":
      return { y: -distance };
    case "left":
      return { x: distance };
    case "right":
      return { x: -distance };
    default:
      return {};
  }
}

/**
 * Fade-and-rise on scroll. Animates only opacity + transform.
 *
 * For users who prefer reduced motion the element still reveals when it
 * scrolls into view, but instantly (zero duration, no travel). The markup is
 * identical on server and client, so there's no hydration mismatch.
 */
export function FadeIn({
  children,
  className,
  as = "div",
  direction = "up",
  distance = 24,
  delay = 0,
  duration = 0.6,
  once = true,
  amount = 0.2,
  eager = false,
}: FadeInProps) {
  const reduceMotion = useReducedMotion();
  const Tag = tags[as] as typeof motion.div;

  if (eager) {
    const Plain = as as ElementType;
    const start = offset(direction, distance);
    const style = {
      "--fade-x": `${"x" in start ? start.x : 0}px`,
      "--fade-y": `${"y" in start ? start.y : 0}px`,
      animationDelay: `${delay}s`,
    } as CSSProperties;
    return (
      <Plain className={cn("animate-fade-up", className)} style={style}>
        {children}
      </Plain>
    );
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, ...offset(direction, distance) }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration, delay, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </Tag>
  );
}
