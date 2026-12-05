"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import type { AccentColor, BrandImage } from "@/lib/data";
import type { IconName } from "@/lib/icons";
import { cn } from "@/lib/utils";

export interface HubNode {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  accent: AccentColor;
}

/** Distance of the nodes from the centre, as a % of the container. */
const RADIUS = 36;
/** One revolution of the node ring is 120s (see `.hub-spin` in globals.css). */
const TILT_DEGREES = 8;

const RINGS = [
  { scale: 1.5, delay: "0s" },
  { scale: 2.2, delay: "-2.33s" },
  { scale: 2.9, delay: "-4.66s" },
] as const;

function polar(index: number, count: number) {
  const angle = ((-90 + (index * 360) / count) * Math.PI) / 180;
  // Rounded so server and client markup always match exactly.
  return {
    x: Number((50 + RADIUS * Math.cos(angle)).toFixed(3)),
    y: Number((50 + RADIUS * Math.sin(angle)).toFixed(3)),
  };
}

/**
 * Hub-and-spoke overview of the services: the AIM logo in the centre, one
 * node per service on a slowly rotating ring, each joined to the hub by a
 * line along which "data" pulses travel. Nodes are links to their section.
 *
 * Only transform / opacity (and SVG pathLength) are animated. Idle motion
 * pauses off-screen, in hidden tabs and on hover/focus, and is replaced by a
 * static layout for users who prefer reduced motion.
 */
export function ServicesHub({
  nodes,
  label,
  logo,
}: {
  nodes: HubNode[];
  label: string;
  /** Logo shown in the centre badge (white circle, so a light-background file). */
  logo: BrandImage;
}) {
  const containerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const started = useInView(containerRef, { once: true, amount: 0.2 });
  const onScreen = useInView(containerRef, { amount: 0 });
  const [tabHidden, setTabHidden] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onChange = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  // Pointer parallax (mouse only, spring-smoothed).
  const tiltX = useSpring(0, { stiffness: 90, damping: 18, mass: 0.6 });
  const tiltY = useSpring(0, { stiffness: 90, damping: 18, mass: 0.6 });

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(px * 2 * TILT_DEGREES);
    tiltX.set(-py * 2 * TILT_DEGREES);
  }

  function resetTilt() {
    tiltX.set(0);
    tiltY.set(0);
  }

  const state = started ? "show" : "hide";
  const instant = reduceMotion ? { duration: 0 } : null;
  const count = nodes.length;

  const badgeVariants: Variants = {
    hide: { scale: 0.6, opacity: 0 },
    show: {
      scale: 1,
      opacity: 1,
      transition: instant ?? { type: "spring", stiffness: 200, damping: 16 },
    },
  };
  const ringsVariants: Variants = {
    hide: { opacity: 0 },
    show: {
      opacity: 1,
      transition: instant ?? { delay: 0.5, duration: 0.6 },
    },
  };
  const lineVariants: Variants = {
    hide: { pathLength: 0, opacity: 0 },
    show: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: instant ?? {
        delay: 0.8 + i * 0.1,
        duration: 0.7,
        ease: "easeOut",
      },
    }),
  };
  const nodeVariants: Variants = {
    hide: { scale: 0, opacity: 0 },
    show: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: instant ?? {
        type: "spring",
        stiffness: 260,
        damping: 17,
        delay: 1.3 + i * 0.1,
      },
    }),
  };

  return (
    <nav
      ref={containerRef}
      aria-label={label}
      data-hub-paused={onScreen && !tabHidden ? "false" : "true"}
      data-hub-hover={active ? "true" : "false"}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      // Sized from the viewport height (navbar + compact heading above), capped
      // at 720px and the page width. It never goes below 17rem (272px), which
      // still fits a 320px phone inside the page padding.
      className="@container relative mx-auto block aspect-square w-[min(100%,720px,max(17rem,calc(100svh-14rem)))] [@media(max-height:620px)]:w-[min(100%,720px,max(17rem,calc(100svh-13rem)))] [perspective:1100px]"
    >
      {/* Soft radial glow in the primary colour (no blur filter). */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[2.5rem] bg-[radial-gradient(circle_at_center,color-mix(in_oklch,var(--primary)_18%,transparent)_0%,color-mix(in_oklch,var(--primary)_7%,transparent)_42%,transparent_72%)]"
      />

      <motion.div
        className="absolute inset-0"
        style={{ rotateX: tiltX, rotateY: tiltY }}
      >
        {/* Sonar rings */}
        <motion.div
          aria-hidden="true"
          initial="hide"
          animate={state}
          variants={ringsVariants}
          className="pointer-events-none absolute inset-0"
        >
          {RINGS.map((ring) => (
            <span
              key={ring.scale}
              className="hub-ring absolute top-1/2 left-1/2 size-[24%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/60"
              style={
                { "--rs": ring.scale, "--rd": ring.delay } as CSSProperties
              }
            />
          ))}
        </motion.div>

        {/* Rotating ring: connection lines, pulses and nodes turn together. */}
        <div className="hub-spin absolute inset-0">
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 100 100"
            className="absolute inset-0 size-full"
          >
            <circle
              cx={50}
              cy={50}
              r={RADIUS}
              fill="none"
              strokeWidth={0.2}
              strokeDasharray="0.6 1.4"
              style={{ stroke: "var(--primary)" }}
              opacity={0.25}
            />
            {nodes.map((node, i) => {
              const { x, y } = polar(i, count);
              const d = `M50 50 L${x} ${y}`;
              return (
                <g key={node.id} data-accent={node.accent}>
                  <motion.path
                    d={d}
                    fill="none"
                    strokeWidth={0.35}
                    strokeLinecap="round"
                    strokeOpacity={0.3}
                    style={{ stroke: "var(--tone)" }}
                    custom={i}
                    initial="hide"
                    animate={state}
                    variants={lineVariants}
                  />
                  <path
                    d={d}
                    fill="none"
                    strokeWidth={0.6}
                    strokeLinecap="round"
                    className="transition-opacity duration-200"
                    opacity={active === node.id ? 1 : 0}
                    style={{ stroke: "var(--tone)" }}
                  />
                  {introDone && (
                    <g
                      className="hub-pulse"
                      style={
                        {
                          "--dx": x - 50,
                          "--dy": y - 50,
                          "--pd": `${(i * 7) / count}s`,
                        } as CSSProperties
                      }
                    >
                      <circle
                        cx={50}
                        cy={50}
                        r={1.9}
                        opacity={0.25}
                        style={{ fill: "var(--tone)" }}
                      />
                      <circle
                        cx={50}
                        cy={50}
                        r={0.9}
                        style={{ fill: "var(--tone)" }}
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>

          <ul className="absolute inset-0 m-0 list-none p-0">
            {nodes.map((node, i) => {
              const { x, y } = polar(i, count);
              const tipId = `hub-tip-${node.id}`;
              const isActive = active === node.id;
              return (
                <li
                  key={node.id}
                  data-accent={node.accent}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200",
                    isActive ? "z-30" : "z-10",
                    active && !isActive && "opacity-55",
                  )}
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  {/* Counter-rotation keeps icon and label upright. */}
                  <div className="hub-counter">
                    <motion.div
                      custom={i}
                      initial="hide"
                      animate={state}
                      variants={nodeVariants}
                      onAnimationComplete={() => {
                        if (started && i === count - 1) setIntroDone(true);
                      }}
                      className="relative"
                    >
                      <a
                        href={`#${node.id}`}
                        aria-describedby={tipId}
                        onPointerEnter={(event) => {
                          if (event.pointerType !== "touch") setActive(node.id);
                        }}
                        onPointerLeave={() => setActive(null)}
                        onFocus={() => setActive(node.id)}
                        onBlur={() => setActive(null)}
                        className="flex min-h-11 min-w-11 flex-col items-center gap-1 rounded-2xl text-foreground outline-none transition-transform duration-200 hover:scale-105 focus-visible:scale-105 focus-visible:ring-3 focus-visible:ring-ring @[36rem]:max-w-44 @[36rem]:flex-row @[36rem]:gap-2.5 @[36rem]:border @[36rem]:border-white/80 @[36rem]:bg-white/85 @[36rem]:p-2 @[36rem]:pr-3.5 @[36rem]:shadow-soft"
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex size-11 shrink-0 items-center justify-center rounded-full bg-tone text-tone-on shadow-soft @[36rem]:size-9",
                            node.accent === "emergency" && "emergency-pulse",
                          )}
                        >
                          <Icon
                            name={node.icon}
                            className="size-5 @[36rem]:size-[1.15rem]"
                            strokeWidth={2}
                          />
                        </span>
                        <span className="w-28 rounded bg-white/75 px-1 text-center text-[13px] leading-tight font-semibold break-words @[36rem]:w-auto @[36rem]:bg-transparent @[36rem]:px-0 @[36rem]:text-left">
                          {node.title}
                        </span>
                      </a>
                      <span
                        id={tipId}
                        role="tooltip"
                        className={cn(
                          "pointer-events-none absolute top-full left-1/2 mt-2 hidden w-48 -translate-x-1/2 rounded-xl border border-border bg-card p-3 text-left text-xs leading-snug text-muted-foreground shadow-lift transition-opacity duration-150 sm:block",
                          isActive ? "opacity-100" : "opacity-0",
                        )}
                      >
                        {node.description}
                      </span>
                    </motion.div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Centre badge: glass circle with a gradient border. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 z-20 size-[27%] -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            initial="hide"
            animate={state}
            variants={badgeVariants}
            className="size-full rounded-full bg-linear-to-br from-primary via-primary-to to-primary/30 p-[2.5px] shadow-lift"
          >
            <div className="flex size-full items-center justify-center rounded-full bg-white">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                sizes="(min-width: 640px) 160px, 80px"
                className="h-auto w-[80%]"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </nav>
  );
}
