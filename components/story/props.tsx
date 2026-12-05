import type { ReactNode } from "react";
import { At, Fx } from "@/components/story/fx";

/**
 * Props for the story scenes: phone, cards, map, ambulance, calendar, bag,
 * prescription sheet… Flat shapes only, no text. Service colours come from
 * the surrounding `data-accent` block (Tailwind `fill-tone`, `stroke-tone`…),
 * never from hex values.
 */

export const INK = "#2B2F3A";
export const LINE = "#E3E8EF";
export const MUTE = "#CBD4E0";
export const MUTE_2 = "#E9EEF5";
export const OK = "#2FA36B";
export const RED = "#E5484D";

/* --- surfaces ----------------------------------------------------------- */

/** White rounded card with a hairline and a flat (non-animated) shadow. */
export function Card({
  x,
  y,
  w,
  h,
  r = 14,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  children?: ReactNode;
}) {
  return (
    <At x={x} y={y}>
      <rect x="0" y="4" width={w} height={h} rx={r} fill="#1F2937" opacity=".08" />
      <rect width={w} height={h} rx={r} fill="#fff" stroke={LINE} strokeWidth="1.2" />
      {children}
    </At>
  );
}

/** Grey placeholder text lines. */
export function Lines({
  x,
  y,
  widths,
  gap = 9,
  h = 4.5,
  fill = MUTE,
}: {
  x: number;
  y: number;
  widths: number[];
  gap?: number;
  h?: number;
  fill?: string;
}) {
  return (
    <g fill={fill}>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} />
      ))}
    </g>
  );
}

/** Green circle with a white tick. */
export function Check({ cx, cy, r = 11 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={OK} />
      <path
        d={`M${cx - r * 0.42} ${cy + r * 0.02}L${cx - r * 0.1} ${cy + r * 0.36}L${cx + r * 0.46} ${cy - r * 0.3}`}
        fill="none"
        stroke="#fff"
        strokeWidth={r * 0.26}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** Pulsing touch indicator: where a finger taps. */
export function Tap({ cx, cy, d = 0 }: { cx: number; cy: number; d?: number }) {
  return (
    <g>
      <Fx a="ring" d={d} t={1.5}>
        <circle cx={cx} cy={cy} r="15" className="fill-tone" />
      </Fx>
      <Fx a="ring" d={d + 0.75} t={1.5}>
        <circle cx={cx} cy={cy} r="15" className="fill-tone" />
      </Fx>
      <Fx a="blip" d={d} t={1.5}>
        <circle cx={cx} cy={cy} r="5.5" className="fill-tone" opacity=".85" />
        <circle cx={cx} cy={cy} r="9" fill="none" className="stroke-tone" strokeWidth="1.6" opacity=".6" />
      </Fx>
    </g>
  );
}

/* --- phone --------------------------------------------------------------- */

/** Phone body. Children are drawn in screen coordinates (0,0 = screen top-left). */
export function Phone({
  x = 0,
  y = 0,
  w = 56,
  h = 104,
  r = 0,
  children,
}: {
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  r?: number;
  children?: ReactNode;
}) {
  return (
    <At x={x} y={y} r={r}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="10" fill="#2B2F3A" />
      <rect x={-w / 2 + 3.5} y={-h / 2 + 3.5} width={w - 7} height={h - 7} rx="7" fill="#fff" />
      <rect x="-7" y={-h / 2 + 6} width="14" height="3" rx="1.5" fill="#2B2F3A" opacity=".85" />
      <At x={-w / 2 + 3.5} y={-h / 2 + 3.5}>{children}</At>
    </At>
  );
}

/** Concentric sound arcs travelling away from a speaker (facing right, mirror with flip). */
export function SoundWaves({
  x,
  y,
  flip = false,
  d = 0,
  s = 1,
}: {
  x: number;
  y: number;
  flip?: boolean;
  d?: number;
  s?: number;
}) {
  return (
    <At x={x} y={y} flip={flip} s={s}>
      {[0, 1, 2].map((i) => (
        <Fx key={i} a="wave" d={d + i * 0.28}>
          <path
            d={`M${8 + i * 11} ${-8 - i * 5}Q${16 + i * 11} 0 ${8 + i * 11} ${8 + i * 5}`}
            fill="none"
            className="stroke-tone"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        </Fx>
      ))}
    </At>
  );
}

/** Notification / ringing waves around a phone (small expanding rings). */
export function RingWaves({ x, y, d = 0 }: { x: number; y: number; d?: number }) {
  return (
    <g>
      {[0, 0.6, 1.2].map((delay) => (
        <Fx key={delay} a="ring" d={d + delay} t={1.8}>
          <circle cx={x} cy={y} r="34" fill="none" className="stroke-tone" strokeWidth="3" />
        </Fx>
      ))}
    </g>
  );
}

/* --- map ----------------------------------------------------------------- */

/** Neutral map tile with blocks, roads and a park. Origin = top-left. */
export function MapBg({ w, h, r = 16 }: { w: number; h: number; r?: number }) {
  return (
    <g>
      <rect width={w} height={h} rx={r} fill="#EDF2EF" />
      <g fill="#DCE6E1">
        <rect x={w * 0.05} y={h * 0.08} width={w * 0.22} height={h * 0.22} rx="8" />
        <rect x={w * 0.36} y={h * 0.08} width={w * 0.2} height={h * 0.22} rx="8" />
        <rect x={w * 0.66} y={h * 0.08} width={w * 0.28} height={h * 0.2} rx="8" />
        <rect x={w * 0.05} y={h * 0.62} width={w * 0.3} height={h * 0.3} rx="8" />
        <rect x={w * 0.62} y={h * 0.6} width={w * 0.32} height={h * 0.32} rx="8" />
      </g>
      <ellipse cx={w * 0.47} cy={h * 0.78} rx={w * 0.1} ry={h * 0.1} fill="#CFE5D3" />
      <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
        <path d={`M${w * 0.02} ${h * 0.4}H${w * 0.98}`} strokeWidth="11" />
        <path d={`M${w * 0.31} ${h * 0.02}V${h * 0.98}`} strokeWidth="11" />
        <path d={`M${w * 0.6} ${h * 0.02}V${h * 0.98}`} strokeWidth="9" />
        <path d={`M${w * 0.02} ${h * 0.9}H${w * 0.98}`} strokeWidth="7" />
      </g>
    </g>
  );
}

/** Dashed route line through the given points. */
export function Route({ points }: { points: ReadonlyArray<readonly [number, number]> }) {
  return (
    <polyline
      points={points.map((p) => p.join(",")).join(" ")}
      fill="none"
      className="stroke-tone"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="1 9"
    />
  );
}

/** Teardrop map pin. `kind="home"` shows a small house, `"dot"` a plain dot. */
export function Pin({
  x,
  y,
  kind = "home",
  s = 1,
}: {
  x: number;
  y: number;
  kind?: "home" | "dot";
  s?: number;
}) {
  return (
    <At x={x} y={y} s={s}>
      <path d="M0 0C-4 -9 -14 -14 -14 -26A14 14 0 0 1 14 -26C14 -14 4 -9 0 0Z" className="fill-tone-solid" />
      {kind === "home" ? (
        <path d="M-7 -23L0 -30L7 -23V-16H-7Z" fill="#fff" />
      ) : (
        <circle cy="-26" r="5.5" fill="#fff" />
      )}
    </At>
  );
}

/* --- vehicles ------------------------------------------------------------ */

/** Side-view ambulance, facing right. ~130 x 66. Origin = top-left. */
export function Ambulance({
  x = 0,
  y = 0,
  s = 1,
  flip = false,
  sirenDelay = 0,
}: {
  x?: number;
  y?: number;
  s?: number;
  flip?: boolean;
  sirenDelay?: number;
}) {
  return (
    <At x={flip ? x + 130 * s : x} y={y} s={s} flip={flip}>
      <rect x="0" y="12" width="96" height="44" rx="9" fill="#fff" stroke={LINE} strokeWidth="1.5" />
      <path d="M96 24H114Q124 26 128 38L130 56H96Z" fill="#fff" stroke={LINE} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M102 29H113Q119 30 122 38H102Z" fill="#BFD9EC" />
      <rect x="0" y="40" width="130" height="7" fill="#E5484D" opacity=".95" />
      <path d="M40 22h8v-8h8v8h8v8h-8v8h-8v-8h-8z" fill="#E5484D" transform="translate(-2 -2)" />
      <rect x="40" y="4" width="22" height="9" rx="3" fill="#E5484D" />
      <Fx a="live" d={sirenDelay} t={0.8}>
        <rect x="40" y="4" width="11" height="9" rx="3" fill="#4C8DFF" />
      </Fx>
      <circle cx="26" cy="58" r="10" fill="#2B2F3A" />
      <circle cx="26" cy="58" r="4" fill="#CBD4E0" />
      <circle cx="102" cy="58" r="10" fill="#2B2F3A" />
      <circle cx="102" cy="58" r="4" fill="#CBD4E0" />
    </At>
  );
}

/* --- video / calendar / documents --------------------------------------- */

/** Laptop-style video frame. Children are drawn in screen coordinates. */
export function Laptop({
  x,
  y,
  w,
  h,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  children?: ReactNode;
}) {
  return (
    <At x={x} y={y}>
      <rect x="0" y="0" width={w} height={h} rx="10" fill="#2B2F3A" />
      <rect x="5" y="5" width={w - 10} height={h - 10} rx="6" fill="#fff" />
      <At x={5} y={5}>{children}</At>
      <path d={`M-12 ${h}H${w + 12}L${w + 4} ${h + 9}H${-4}Z`} fill="#CBD4E0" />
      <rect x={w / 2 - 14} y={h} width="28" height="3" rx="1.5" fill="#B3BECE" />
    </At>
  );
}

/** Month grid. `selected` is highlighted; `marked` cells get a soft tint. */
export function Calendar({
  x,
  y,
  w,
  h,
  selected,
  marked = [],
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  selected: readonly [number, number];
  marked?: ReadonlyArray<readonly [number, number]>;
  children?: ReactNode;
}) {
  const cols = 7;
  const rows = 4;
  const top = 34;
  const cw = (w - 20) / cols;
  const ch = (h - top - 12) / rows;
  const cell = (c: number, r: number) => ({
    cx: 10 + cw * c + cw / 2,
    cy: top + ch * r + ch / 2,
  });
  const sel = cell(selected[0], selected[1]);
  return (
    <Card x={x} y={y} w={w} h={h}>
      <path d={`M0 14Q0 0 14 0H${w - 14}Q${w} 0 ${w} 14V26H0Z`} className="fill-tone-solid" />
      <rect x="14" y="10" width="38" height="5" rx="2.5" fill="#fff" opacity=".9" />
      <circle cx={w - 22} cy="13" r="3" fill="#fff" opacity=".7" />
      <circle cx={w - 34} cy="13" r="3" fill="#fff" opacity=".7" />
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          const { cx, cy } = cell(c, r);
          const isMarked = marked.some((m) => m[0] === c && m[1] === r);
          return isMarked ? (
            <circle key={`${r}-${c}`} cx={cx} cy={cy} r={Math.min(cw, ch) * 0.34} className="fill-tone-soft" />
          ) : (
            <circle key={`${r}-${c}`} cx={cx} cy={cy} r="2.2" fill={MUTE} />
          );
        }),
      )}
      <Fx a="pop" d={1.2} t={0.5}>
        <circle cx={sel.cx} cy={sel.cy} r={Math.min(cw, ch) * 0.4} className="fill-tone-solid" />
        <circle cx={sel.cx} cy={sel.cy} r="2.6" fill="#fff" />
      </Fx>
      {children}
    </Card>
  );
}

/** Prescription sheet (medical cross + lines, no text). Origin = top-left. */
export function Sheet({
  x,
  y,
  w = 54,
  h = 70,
  lines = 4,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  lines?: number;
}) {
  return (
    <At x={x} y={y}>
      <rect y="3" width={w} height={h} rx="6" fill="#1F2937" opacity=".08" />
      <path
        d={`M0 6Q0 0 6 0H${w - 14}L${w} 14V${h - 6}Q${w} ${h} ${w - 6} ${h}H6Q0 ${h} 0 ${h - 6}Z`}
        fill="#fff"
        stroke={LINE}
        strokeWidth="1.2"
      />
      <path d={`M${w - 14} 0V8Q${w - 14} 14 ${w - 8} 14H${w}`} fill={MUTE_2} />
      <path d="M10 9h5v-5h5v5h5v5h-5v5h-5v-5h-5z" className="fill-tone-solid" />
      <Lines x={10} y={28} widths={[w - 22, w - 30, w - 22, w - 36].slice(0, lines)} gap={9} />
    </At>
  );
}

/** Paper medicine bag with a green cross. Origin = top-left, ~44 x 52. */
export function Bag({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <At x={x} y={y} s={s}>
      <path d="M0 12H44V46Q44 52 38 52H6Q0 52 0 46Z" fill="#F0D3A8" />
      <path d="M0 12L4 4H40L44 12Z" fill="#E3BF8E" />
      <path d="M17 5Q22 -4 27 5" fill="none" stroke="#C9A06B" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M17 24h4v-4h6v4h4v6h-4v4h-6v-4h-4z" fill={OK} />
    </At>
  );
}

/** Round pill bottle. */
export function Bottle({ x, y }: { x: number; y: number }) {
  return (
    <At x={x} y={y}>
      <rect x="0" y="6" width="20" height="30" rx="4" fill="#fff" stroke={LINE} strokeWidth="1.2" />
      <rect x="-1" y="0" width="22" height="9" rx="3" className="fill-tone-solid" />
      <rect x="4" y="16" width="12" height="9" rx="2" fill={MUTE_2} />
    </At>
  );
}

export function PaperPlane({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <At x={x} y={y} s={s}>
      <path d="M-14 -3L14 -13L4 14L-1 4Z" className="fill-tone-solid" />
      <path d="M-14 -3L-1 4L14 -13Z" fill="#fff" opacity=".35" />
    </At>
  );
}

/** Card + wallet icons for the payment step. */
export function CardIcon({ x, y }: { x: number; y: number }) {
  return (
    <At x={x} y={y}>
      <rect width="40" height="27" rx="5" className="fill-tone-solid" />
      <rect y="6" width="40" height="6" fill="#fff" opacity=".4" />
      <rect x="5" y="17" width="12" height="4" rx="2" fill="#fff" opacity=".8" />
    </At>
  );
}

export function WalletIcon({ x, y }: { x: number; y: number }) {
  return (
    <At x={x} y={y}>
      <rect x="0" y="4" width="38" height="26" rx="6" className="fill-tone" opacity=".85" />
      <rect x="0" y="0" width="28" height="10" rx="4" className="fill-tone-solid" />
      <rect x="24" y="12" width="14" height="10" rx="5" fill="#fff" />
      <circle cx="30" cy="17" r="2" className="fill-tone-solid" />
    </At>
  );
}

/** Siren button used in the emergency flow. */
export function SirenButton({ x, y, r = 30 }: { x: number; y: number; r?: number }) {
  return (
    <At x={x} y={y}>
      <circle r={r} className="fill-tone-solid" />
      <circle r={r - 7} fill="none" stroke="#fff" strokeWidth="2" opacity=".45" />
      <path d="M-11 6V-3Q-11 -14 0 -14Q11 -14 11 -3V6Z" fill="#fff" />
      <rect x="-14" y="8" width="28" height="5" rx="2.5" fill="#fff" />
      <path d="M0 -20V-17M-15 -14L-13 -12M15 -14L13 -12" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
    </At>
  );
}

/** Simple hospital building glyph for the "nearby hospital" option. */
export function HospitalGlyph({ x, y }: { x: number; y: number }) {
  return (
    <At x={x} y={y}>
      <rect x="-15" y="-14" width="30" height="28" rx="5" className="fill-tone-solid" />
      <path d="M-4 -9h3v-3h2v3h3v2h-3v3h-2v-3h-3z" fill="#fff" transform="translate(1 0)" />
      <rect x="-5" y="3" width="10" height="11" rx="2" fill="#fff" opacity=".9" />
    </At>
  );
}

/** House with a door, used behind arrival scenes. */
export function House({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <At x={x} y={y} s={s}>
      <path d="M-8 40L70 -14L148 40Z" className="fill-tone-solid" />
      <rect x="6" y="40" width="128" height="120" fill="#fff" stroke={LINE} strokeWidth="1.4" />
      <rect x="56" y="82" width="28" height="78" rx="4" fill="#C79F78" />
      <circle cx="78" cy="122" r="2" fill="#fff" />
      <rect x="18" y="62" width="26" height="26" rx="4" className="fill-tone-soft" />
      <rect x="96" y="62" width="26" height="26" rx="4" className="fill-tone-soft" />
    </At>
  );
}
