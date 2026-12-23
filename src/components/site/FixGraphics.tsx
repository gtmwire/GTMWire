import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const T = { duration: 0.9, ease: [0.22, 1, 0.36, 1] } as const;
const SIGNAL = "var(--signal)";
const DIM = "var(--wire-dim)";
const LINE = "var(--wire-line)";

/** Plays a before → after graphic once when it scrolls into view. */
function Frame({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.7 });
  const reduced = useReducedMotion();

  return (
    <div ref={ref} className="rounded-xl border border-wire-line bg-navy-raised p-4">
      <motion.svg
        viewBox="0 0 320 180"
        role="img"
        aria-label={label}
        className="w-full"
        initial="before"
        animate={inView || reduced ? "after" : "before"}
        transition={reduced ? { duration: 0 } : { ...T, staggerChildren: 0.04 }}
      >
        {children}
      </motion.svg>
    </div>
  );
}

/* 1. Scattered dots narrow to a highlighted cluster. */
const DOTS: { x: number; y: number; to?: [number, number] }[] = [
  { x: 28, y: 36 },
  { x: 70, y: 120, to: [214, 78] },
  { x: 52, y: 78 },
  { x: 104, y: 44, to: [238, 70] },
  { x: 128, y: 150 },
  { x: 150, y: 92, to: [226, 98] },
  { x: 176, y: 30 },
  { x: 196, y: 142, to: [250, 96] },
  { x: 232, y: 52 },
  { x: 262, y: 150 },
  { x: 290, y: 104, to: [204, 102] },
  { x: 296, y: 34 },
  { x: 36, y: 150 },
  { x: 98, y: 96 },
];

export function PrecisionGraphic() {
  return (
    <Frame label="Scattered accounts narrow to a highlighted cluster of best-fit accounts">
      <motion.circle
        cx={228}
        cy={88}
        r={46}
        fill="color-mix(in oklab, var(--signal) 12%, transparent)"
        stroke={SIGNAL}
        strokeWidth={1.5}
        variants={{ before: { opacity: 0, scale: 0.6 }, after: { opacity: 1, scale: 1 } }}
        style={{ transformOrigin: "228px 88px" }}
      />
      {DOTS.map((dot) => (
        <motion.circle
          key={`${dot.x}-${dot.y}`}
          r={6}
          variants={{
            before: { cx: dot.x, cy: dot.y, fill: DIM, opacity: 1 },
            after: dot.to
              ? { cx: dot.to[0], cy: dot.to[1], fill: SIGNAL, opacity: 1 }
              : { cx: dot.x, cy: dot.y, fill: DIM, opacity: 0.3 },
          }}
        />
      ))}
    </Frame>
  );
}

/* 2. Duplicate rows merge into one complete row. */
const CELLS = [20, 92, 164, 236] as const;
const ROWS = [
  { y: 30, filled: [true, true, false, true] },
  { y: 78, filled: [true, false, true, true] },
  { y: 126, filled: [true, true, true, false] },
] as const;

export function HygieneGraphic() {
  return (
    <Frame label="Three duplicate, incomplete records merge into one complete record">
      {ROWS.map((row, r) => (
        <motion.g
          key={row.y}
          variants={{
            before: { y: 0, opacity: 1 },
            after: { y: 78 - row.y, opacity: r === 1 ? 0 : 0 },
          }}
        >
          {CELLS.map((x, c) => (
            <rect
              key={x}
              x={x}
              y={row.y}
              width={64}
              height={24}
              rx={4}
              fill={row.filled[c] ? DIM : "none"}
              stroke={row.filled[c] ? DIM : LINE}
              strokeWidth={1.5}
              strokeDasharray={row.filled[c] ? undefined : "4 4"}
            />
          ))}
        </motion.g>
      ))}
      <motion.g variants={{ before: { opacity: 0 }, after: { opacity: 1 } }}>
        <rect
          x={10}
          y={68}
          width={300}
          height={44}
          rx={8}
          fill="none"
          stroke={SIGNAL}
          strokeWidth={1.5}
        />
        {CELLS.map((x) => (
          <rect key={x} x={x} y={78} width={64} height={24} rx={4} fill={SIGNAL} />
        ))}
      </motion.g>
    </Frame>
  );
}

/* 3. A message fires at a signal spike. */
export function TimingGraphic() {
  return (
    <Frame label="A timeline where the message fires at the moment a buying signal spikes">
      <path d="M 16 150 H 304" stroke={LINE} strokeWidth={1.5} />
      {[40, 84, 128, 172, 216, 260].map((x) => (
        <path key={x} d={`M ${x} 145 V 155`} stroke={LINE} strokeWidth={1.5} />
      ))}
      <polyline
        points="16,128 60,124 100,129 140,122 180,126 204,118 222,58 240,116 270,124 304,121"
        fill="none"
        stroke={DIM}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <motion.path
        d="M 222 58 V 150"
        stroke={SIGNAL}
        strokeWidth={1.5}
        strokeDasharray="4 5"
        variants={{ before: { opacity: 0 }, after: { opacity: 1 } }}
      />
      <motion.circle
        cx={222}
        cy={58}
        r={6}
        variants={{ before: { fill: DIM }, after: { fill: SIGNAL } }}
      />
      <motion.g variants={{ before: { x: 0, y: 0 }, after: { x: 138, y: -74 } }}>
        <motion.rect
          x={68}
          y={92}
          width={32}
          height={22}
          rx={4}
          strokeWidth={1.5}
          variants={{
            before: { fill: "var(--navy)", stroke: DIM },
            after: { fill: SIGNAL, stroke: SIGNAL },
          }}
        />
        <motion.path
          d="M 70 95 L 84 105 L 98 95"
          fill="none"
          strokeWidth={1.5}
          variants={{ before: { stroke: DIM }, after: { stroke: "var(--navy)" } }}
        />
      </motion.g>
    </Frame>
  );
}

/* 4. A record card filling with signal history and notes. */
const HISTORY = [
  { y: 74, w: 150 },
  { y: 98, w: 118 },
] as const;
const NOTES = [
  { y: 128, w: 190 },
  { y: 144, w: 140 },
] as const;

export function HandoverGraphic() {
  return (
    <Frame label="A CRM record card filling with signal history and buyer notes">
      <rect
        x={40}
        y={14}
        width={240}
        height={152}
        rx={10}
        fill="var(--navy)"
        stroke={LINE}
        strokeWidth={1.5}
      />
      <circle cx={66} cy={40} r={11} fill={DIM} />
      <rect x={86} y={31} width={96} height={8} rx={4} fill={DIM} />
      <rect x={86} y={45} width={60} height={6} rx={3} fill={LINE} />
      <path d="M 56 60 H 264" stroke={LINE} strokeWidth={1} />
      {HISTORY.map((row) => (
        <g key={row.y}>
          <motion.circle
            cx={62}
            cy={row.y + 4}
            r={5}
            variants={{ before: { fill: LINE }, after: { fill: SIGNAL } }}
          />
          <motion.rect
            x={76}
            y={row.y}
            height={8}
            rx={4}
            fill={SIGNAL}
            variants={{ before: { width: 0 }, after: { width: row.w } }}
          />
        </g>
      ))}
      <path d="M 62 84 V 96" stroke={LINE} strokeWidth={1.5} />
      {NOTES.map((row) => (
        <motion.rect
          key={row.y}
          x={56}
          y={row.y}
          height={6}
          rx={3}
          fill="var(--fog)"
          variants={{ before: { width: 0 }, after: { width: row.w } }}
        />
      ))}
    </Frame>
  );
}
