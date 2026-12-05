const COLS = 6;
const ROWS = 5;
const SIZE = 48;
const GAP = 10;
const PAD = 8;

const WIDTH = PAD * 2 + COLS * SIZE + (COLS - 1) * GAP;
const HEIGHT = PAD * 2 + ROWS * SIZE + (ROWS - 1) * GAP;

/**
 * Zones that gently light up, as [column, row, delay in seconds]. Each lit
 * zone fades in and out on its own offset so they never pulse in sync.
 */
const claimed: [number, number, number][] = [
  [1, 0, 0],
  [4, 1, 1.6],
  [2, 2, 3.2],
  [5, 3, 0.8],
  [0, 3, 2.4],
  [3, 4, 4],
];

/** One zone that is "live": a ring that expands outwards and fades. */
const live = { col: 3, row: 1 };

const x = (col: number) => PAD + col * (SIZE + GAP);
const y = (row: number) => PAD + row * (SIZE + GAP);

/**
 * Decorative grid of zones. Pure SVG + CSS, no JavaScript. Only `opacity` and
 * `transform` animate; see the `.zone-*` rules in app/globals.css, which also
 * switch everything off for prefers-reduced-motion.
 */
export function ZoneGridIllustration({ className }: { className?: string }) {
  const tiles = Array.from({ length: ROWS * COLS }, (_, index) => ({
    col: index % COLS,
    row: Math.floor(index / COLS),
  }));

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {tiles.map(({ col, row }) => (
        <rect
          key={`base-${col}-${row}`}
          x={x(col)}
          y={y(row)}
          width={SIZE}
          height={SIZE}
          rx={12}
          className="fill-card stroke-border"
          strokeWidth={1.5}
        />
      ))}

      {claimed.map(([col, row, delay]) => (
        <rect
          key={`claimed-${col}-${row}`}
          x={x(col)}
          y={y(row)}
          width={SIZE}
          height={SIZE}
          rx={12}
          className="zone-claimed fill-primary"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}

      <g
        className="zone-live"
        style={{
          transformOrigin: `${x(live.col) + SIZE / 2}px ${y(live.row) + SIZE / 2}px`,
        }}
      >
        <rect
          x={x(live.col)}
          y={y(live.row)}
          width={SIZE}
          height={SIZE}
          rx={12}
          className="fill-none stroke-primary-to"
          strokeWidth={3}
        />
      </g>
      <rect
        x={x(live.col)}
        y={y(live.row)}
        width={SIZE}
        height={SIZE}
        rx={12}
        className="fill-primary-to"
      />
    </svg>
  );
}
