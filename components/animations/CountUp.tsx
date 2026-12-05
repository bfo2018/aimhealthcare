"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

export interface CountUpProps {
  /** Final value. */
  to: number;
  /** Starting value. Defaults to 0. */
  from?: number;
  /** Seconds. */
  duration?: number;
  /** Fixed number of decimal places. */
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

function createFormatter(decimals: number) {
  // Fixed locale so server and client always render identical text.
  const formatter = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return formatter.format;
}

/**
 * Animated number counter that starts when scrolled into view.
 *
 * The visible number is `aria-hidden`; screen readers and crawlers get the
 * final value from a visually hidden sibling. Users who prefer reduced
 * motion see the final number immediately.
 */
export function CountUp({
  to,
  from = 0,
  duration = 2,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!inView || !node) return;

    const format = createFormatter(decimals);
    const render = (value: number) => {
      node.textContent = `${prefix}${format(value)}${suffix}`;
    };

    if (reduceMotion) {
      render(to);
      return;
    }

    const controls = animate(from, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: render,
    });
    return () => controls.stop();
  }, [inView, reduceMotion, from, to, duration, decimals, prefix, suffix]);

  const format = createFormatter(decimals);

  return (
    <span className={className}>
      <span className="sr-only">{`${prefix}${format(to)}${suffix}`}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {`${prefix}${format(from)}${suffix}`}
      </span>
    </span>
  );
}
