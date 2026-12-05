import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Tiny SVG helpers for the story scenes. These are plain (server-safe)
 * components: all motion is CSS (see "Service stories" in app/globals.css).
 *
 * Rule: an element that carries a CSS animation must not also carry an SVG
 * `transform` attribute (the animation would replace it). So positioning
 * (`At`) and animation (`Fx`) are always separate nested groups.
 */

/** Position, scale, rotate and/or mirror a group. Static, never animated. */
export function At({
  x = 0,
  y = 0,
  s = 1,
  r = 0,
  flip = false,
  children,
}: {
  x?: number;
  y?: number;
  s?: number;
  r?: number;
  flip?: boolean;
  children: ReactNode;
}) {
  const parts = [`translate(${x} ${y})`];
  if (r) parts.push(`rotate(${r})`);
  if (s !== 1 || flip) parts.push(`scale(${flip ? -s : s} ${s})`);
  return <g transform={parts.join(" ")}>{children}</g>;
}

/**
 * Animate a group with one of the `st-*` classes from globals.css.
 *  - `a`: animation name(s), e.g. "pop" or "breathe blink" -> `st-pop`
 *  - `d`: delay in seconds, `t`: duration in seconds
 *  - `vars`: extra CSS variables (route offsets etc.)
 */
export function Fx({
  a,
  d,
  t,
  vars,
  className,
  children,
}: {
  a: string;
  d?: number;
  t?: number;
  vars?: Record<string, string | number>;
  className?: string;
  children: ReactNode;
}) {
  const style: Record<string, string | number> = { ...vars };
  if (d !== undefined) style["--d"] = `${d}s`;
  if (t !== undefined) style["--t"] = `${t}s`;
  const names = a
    .split(" ")
    .map((name) => `st-${name}`)
    .join(" ");
  return (
    <g className={cn("st", names, className)} style={style as CSSProperties}>
      {children}
    </g>
  );
}
