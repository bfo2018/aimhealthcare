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
import { Character } from "@/components/story/Character";
import { At } from "@/components/story/fx";
import { MUTE_2, RED } from "@/components/story/props";
import type { AccentColor, BrandImage } from "@/lib/data";
import type { IconName } from "@/lib/icons";
import { Icon } from "@/components/Icon";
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
/**
 * Radius of the centre customer badge (`size-[31%]` → 15.5). Used so AIM logos
 * sit on the visible spoke between customer edge and service node, not flush
 * against the customer circle.
 */
const CUSTOMER_R = 15.5;
/** One revolution of the node ring is 120s (see `.hub-spin` in globals.css). */
const TILT_DEGREES = 8;

const RINGS = [
  { scale: 1.5, delay: "0s" },
  { scale: 2.2, delay: "-2.33s" },
  { scale: 2.9, delay: "-4.66s" },
] as const;

function polar(index: number, count: number, radius = RADIUS) {
  const angle = ((-90 + (index * 360) / count) * Math.PI) / 180;
  // Rounded so server and client markup always match exactly.
  return {
    x: Number((50 + radius * Math.cos(angle)).toFixed(3)),
    y: Number((50 + radius * Math.sin(angle)).toFixed(3)),
    angleDeg: -90 + (index * 360) / count,
  };
}

/** Midpoint of the visible connector (customer edge → service node). */
function spokeMid(index: number, count: number) {
  return polar(index, count, CUSTOMER_R + (RADIUS - CUSTOMER_R) * 0.5);
}

/**
 * Hub-and-spoke overview of the services: a customer in the centre, one
 * node per service on a slowly rotating ring, each joined by a line with an
 * AIM badge at the midpoint. Data pulses travel customer → AIM → service.
 * Nodes are links to their section.
 *
 * Only transform / opacity (and SVG pathLength) are animated. Idle motion
 * pauses off-screen, in hidden tabs and on hover/focus, and is replaced by a
 * static layout for users who prefer reduced motion.
 */
export function ServicesHub({
  nodes,
  label,
  customerLabel,
  connectsLabel,
  logo,
}: {
  nodes: HubNode[];
  label: string;
  customerLabel: string;
  connectsLabel: string;
  /** AIM wordmark for the mid-line badges (navy on white; not the 24/7 icon). */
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
  const storyLive = !reduceMotion;
  const storyPaused = reduceMotion || !onScreen || tabHidden;

  const activeIndex = active ? nodes.findIndex((n) => n.id === active) : -1;
  // Small body turn toward the hovered node's base polar side; phone also tilts.
  const lookDeg =
    !reduceMotion && activeIndex >= 0
      ? Number(
          (
            Math.cos((polar(activeIndex, count).angleDeg * Math.PI) / 180) * 7
          ).toFixed(2),
        )
      : 0;
  const phoneTilt = !reduceMotion && active ? -14 : -8;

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
      // Sized from the viewport (larger beside split hero copy). Cap at 800px;
      // never below 18rem so nodes stay readable on small phones.
      className="@container relative mx-auto block aspect-square w-[min(100%,800px,max(18rem,calc(100svh-9rem)))] [@media(max-height:620px)]:w-[min(100%,800px,max(17rem,calc(100svh-8rem)))] [perspective:1100px]"
    >
      <span className="sr-only">{connectsLabel}</span>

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

        {/* Rotating ring: connection lines, pulses, AIM badges and nodes. */}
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
              const mid = spokeMid(i, count);
              const d = `M50 50 L${x} ${y}`;
              const isActive = active === node.id;
              return (
                <g key={node.id} data-accent={node.accent}>
                  <motion.path
                    d={d}
                    fill="none"
                    strokeWidth={0.35}
                    strokeLinecap="round"
                    strokeOpacity={isActive ? 0.55 : 0.3}
                    style={{ stroke: "var(--tone)" }}
                    custom={i}
                    initial="hide"
                    animate={state}
                    variants={lineVariants}
                    className="transition-[stroke-opacity] duration-200"
                  />
                  <path
                    d={d}
                    fill="none"
                    strokeWidth={0.7}
                    strokeLinecap="round"
                    className="transition-opacity duration-200"
                    opacity={isActive ? 1 : 0}
                    style={{ stroke: "var(--tone)" }}
                  />
                  {introDone && (
                    <g
                      className="hub-pulse"
                      style={
                        {
                          "--dx": x - 50,
                          "--dy": y - 50,
                          "--mx": mid.x - 50,
                          "--my": mid.y - 50,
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

          {/* AIM badges at the midpoint of each visible spoke (customer → service). */}
          <ul className="pointer-events-none absolute inset-0 m-0 hidden list-none p-0 sm:block" aria-hidden="true">
            {nodes.map((node, i) => {
              const { x: mx, y: my } = spokeMid(i, count);
              const isActive = active === node.id;
              return (
                <li
                  key={`aim-${node.id}`}
                  data-accent={node.accent}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 transition-[opacity,transform] duration-200",
                    isActive ? "z-20" : "z-10",
                    active && !isActive && "opacity-45",
                  )}
                  style={{ left: `${mx}%`, top: `${my}%` }}
                >
                  <div className="hub-counter">
                    <motion.div
                      custom={i}
                      initial="hide"
                      animate={state}
                      variants={badgeVariants}
                      className={cn(
                        "flex size-7 items-center justify-center rounded-full border border-border bg-white shadow-soft transition-transform duration-200 sm:size-[38px]",
                        isActive && "scale-110",
                      )}
                    >
                      <Image
                        src={logo.src}
                        alt=""
                        width={logo.width}
                        height={logo.height}
                        sizes="38px"
                        className="h-auto w-[72%]"
                      />
                    </motion.div>
                  </div>
                </li>
              );
            })}
          </ul>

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
                            "flex size-11 shrink-0 items-center justify-center rounded-full bg-tone-solid text-tone-on shadow-soft @[36rem]:size-9",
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

        {/* Centre: customer with phone in a soft white circular badge. */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-20 size-[31%] -translate-x-1/2 -translate-y-1/2">
          <span className="sr-only">{customerLabel}</span>
          <motion.div
            initial="hide"
            animate={state}
            variants={badgeVariants}
            className="size-full rounded-full bg-linear-to-br from-primary via-primary-to to-primary/30 p-[2.5px] shadow-lift"
          >
            <div className="relative flex size-full items-center justify-center overflow-hidden rounded-full bg-white">
              <motion.div
                className="size-[92%]"
                animate={reduceMotion ? undefined : { rotate: lookDeg }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
              >
                <svg
                  viewBox="8 4 104 148"
                  className="size-full"
                  aria-hidden="true"
                  focusable="false"
                  data-story=""
                  data-story-live={storyLive ? "" : undefined}
                  data-story-paused={storyPaused ? "true" : undefined}
                >
                  <Character role="patient" pose="phone" x={0} y={6} s={0.98}>
                    <At x={90} y={118} r={phoneTilt}>
                      <rect
                        x="-15"
                        y="-26"
                        width="30"
                        height="52"
                        rx="6"
                        fill="#2B2F3A"
                      />
                      <rect
                        x="-12"
                        y="-23"
                        width="24"
                        height="46"
                        rx="4"
                        fill="#fff"
                      />
                      <rect
                        x="-12"
                        y="-23"
                        width="24"
                        height="46"
                        rx="4"
                        className="hub-screen-glow"
                        fill="#5B9FD4"
                      />
                      <circle cx="0" cy="-18" r="1.6" fill="#2B2F3A" opacity={0.5} />
                      <rect
                        x="-7"
                        y="-8"
                        width="14"
                        height="2.2"
                        rx="1"
                        fill={MUTE_2}
                      />
                      <rect
                        x="-7"
                        y="-2"
                        width="10"
                        height="2.2"
                        rx="1"
                        fill={MUTE_2}
                      />
                      <g className="hub-notif">
                        <circle
                          cx="12"
                          cy="-20"
                          r="5"
                          fill={RED}
                          stroke="#fff"
                          strokeWidth="1.4"
                        />
                        <path
                          d="M12 -22.1c.55-.85 1.85-.25 1.25.9L12 -17.2l-1.25-3.4c-.6-1.15.7-1.75 1.25-.9z"
                          fill="#fff"
                        />
                      </g>
                    </At>
                  </Character>
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </nav>
  );
}
