import { useEffect, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";

import { HANDOVER_LABEL } from "@/lib/site";

const CHIPS = ["Funding round", "New sales leader", "Product launch"] as const;

const LEAD_MS = 900;
const TRUNK_MS = 1800;
const CYCLE_MS = 6000;

/** Drives the loop: which chip fired, and how many nodes the pulse has reached. */
function useSignalLoop(still: boolean) {
  const [cycle, setCycle] = useState(0);
  const [lit, setLit] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (still) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const run = () => {
      setLit(0);
      setRunning(true);
      setCycle((c) => c + 1);
      for (let n = 1; n <= 4; n += 1) {
        timers.push(setTimeout(() => setLit(n), LEAD_MS + ((n - 1) * TRUNK_MS) / 3));
      }
      timers.push(setTimeout(() => setRunning(false), CYCLE_MS - 900));
    };
    const first = setTimeout(run, 600);
    const loop = setInterval(run, CYCLE_MS);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
      timers.forEach(clearTimeout);
    };
  }, [still]);

  if (still) return { cycle: 0, chip: -1, lit: 4, running: false, still };
  return { cycle, chip: running ? (cycle - 1) % 3 : -1, lit: running ? lit : 0, running, still };
}

type Loop = ReturnType<typeof useSignalLoop>;

const WIRE = "var(--signal)";

function Pulse({ d, ms, delay = 0, id }: { d: string; ms: number; delay?: number; id: string }) {
  return (
    <path
      key={id}
      d={d}
      pathLength={1}
      fill="none"
      stroke="white"
      strokeWidth={4}
      strokeLinecap="round"
      className="dash-run"
      style={{ "--dash-dur": `${ms}ms`, animationDelay: `${delay}ms` } as CSSProperties}
    />
  );
}

function Chip({
  x,
  y,
  w,
  h,
  label,
  on,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  on: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={h / 2}
        fill={on ? "color-mix(in oklab, var(--signal) 18%, var(--navy-raised))" : "var(--navy)"}
        stroke={on ? WIRE : "var(--wire-line)"}
        strokeWidth={1.5}
        style={{ transition: "fill 300ms, stroke 300ms" }}
      />
      <circle
        cx={x + 18}
        cy={y + h / 2}
        r={5}
        fill={on ? WIRE : "var(--wire-dim)"}
        style={{ transition: "fill 300ms" }}
      />
      <text
        x={x + 32}
        y={y + h / 2}
        dominantBaseline="central"
        fill={on ? "white" : "var(--fog)"}
        fontSize={14}
        fontWeight={500}
        style={{ transition: "fill 300ms" }}
      >
        {label}
      </text>
    </g>
  );
}

function Node({ x, y, r, n, on }: { x: number; y: number; r: number; n: number; on: boolean }) {
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={r + 7}
        fill="none"
        stroke={WIRE}
        strokeWidth={1.5}
        opacity={on ? 0.35 : 0}
        style={{ transition: "opacity 400ms" }}
      />
      <circle
        cx={x}
        cy={y}
        r={r}
        fill={on ? WIRE : "var(--navy)"}
        stroke={WIRE}
        strokeWidth={2}
        style={{ transition: "fill 300ms" }}
      />
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={r * 0.8}
        fontWeight={800}
        fill={on ? "var(--navy)" : WIRE}
        style={{ fontFamily: "var(--font-display)", transition: "fill 300ms" }}
      >
        {n}
      </text>
    </g>
  );
}

const ARIA =
  "Signals such as a funding round, a new sales leader or a product launch feed four connected stages: who to target, data and the right moment, start conversations, hand over to sales. After the handover, your sales team takes it from here.";

/* ---------- Desktop: chips on top, four nodes left to right ---------- */

const H_NODES = [
  { x: 50, lines: ["Who to", "target"] },
  { x: 170, lines: ["Data and the", "right moment"] },
  { x: 290, lines: ["Start", "conversations"] },
  { x: 410, lines: ["Hand over", "to sales"] },
] as const;
const H_GAP = 120;
const H_Y = 300;
const H_CHIP_X = [0, 178, 356] as const;
const H_LEADS = [
  `M 50 54 V ${H_Y}`,
  `M 260 54 V 140 Q 260 170 230 170 H 80 Q 50 170 50 200 V ${H_Y}`,
  `M 438 54 V 140 Q 438 170 408 170 H 80 Q 50 170 50 200 V ${H_Y}`,
] as const;
const H_TRUNK = `M 50 ${H_Y} H 410`;

function Horizontal({ loop }: { loop: Loop }) {
  return (
    <svg viewBox="0 0 520 400" role="img" aria-label={ARIA} className="hidden w-full sm:block">
      {H_LEADS.map((d, i) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke={WIRE}
          strokeWidth={2}
          opacity={loop.still || loop.chip === i ? 1 : 0.35}
          style={{ transition: "opacity 300ms" }}
        />
      ))}
      <path d={H_TRUNK} fill="none" stroke={WIRE} strokeWidth={2} opacity={0.35} />
      {H_NODES.slice(0, 3).map((node, i) => (
        <path
          key={node.x}
          d={`M ${node.x} ${H_Y} H ${node.x + H_GAP}`}
          stroke={WIRE}
          strokeWidth={2.5}
          opacity={loop.lit > i + 1 ? 1 : 0}
          style={{ transition: "opacity 200ms" }}
        />
      ))}

      {/* Where our work stops: dashed, never lit. */}
      <path
        d={`M 434 ${H_Y} H 500`}
        stroke="var(--wire-dim)"
        strokeWidth={2}
        strokeDasharray="6 7"
        fill="none"
      />
      <circle cx={508} cy={H_Y} r={6} fill="none" stroke="var(--wire-dim)" strokeWidth={2} />
      <text textAnchor="end" fill="var(--fog)" fontSize={14} fontWeight={500}>
        <tspan x={518} y={H_Y - 46}>
          Your sales team
        </tspan>
        <tspan x={518} y={H_Y - 27}>
          takes it from here
        </tspan>
      </text>

      {loop.chip >= 0 ? (
        <>
          <Pulse id={`l${loop.cycle}`} d={H_LEADS[loop.chip] ?? H_LEADS[0]} ms={LEAD_MS} />
          <Pulse id={`t${loop.cycle}`} d={H_TRUNK} ms={TRUNK_MS} delay={LEAD_MS} />
        </>
      ) : null}

      {CHIPS.map((label, i) => (
        <Chip
          key={label}
          x={H_CHIP_X[i] ?? 0}
          y={10}
          w={164}
          h={44}
          label={label}
          on={loop.chip === i}
        />
      ))}

      {H_NODES.map((node, i) => (
        <g key={node.x}>
          <Node x={node.x} y={H_Y} r={24} n={i + 1} on={loop.lit > i} />
          <text
            textAnchor="middle"
            fontSize={15}
            fontWeight={500}
            fill={loop.lit > i ? "white" : "var(--fog)"}
            style={{ transition: "fill 300ms" }}
          >
            <tspan x={node.x} y={H_Y + 54}>
              {node.lines[0]}
            </tspan>
            <tspan x={node.x} y={H_Y + 74}>
              {node.lines[1]}
            </tspan>
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ---------- Mobile: the same system drawn top to bottom ---------- */

const V_X = 28;
const V_NODES = [
  { y: 214, label: "Who to target" },
  { y: 300, label: "Data and the right moment" },
  { y: 386, label: "Start conversations" },
  { y: 472, label: "Hand over to sales" },
] as const;
const V_CHIP_Y = [8, 62, 116] as const;
const V_LEADS = V_CHIP_Y.map(
  (y) => `M 64 ${y + 21} H ${V_X + 15} Q ${V_X} ${y + 21} ${V_X} ${y + 36} V 214`,
);
const V_TRUNK = `M ${V_X} 214 V 472`;

function Vertical({ loop }: { loop: Loop }) {
  return (
    <svg viewBox="0 0 320 580" role="img" aria-label={ARIA} className="w-full sm:hidden">
      {V_LEADS.map((d, i) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke={WIRE}
          strokeWidth={2}
          opacity={loop.still || loop.chip === i ? 1 : 0.35}
          style={{ transition: "opacity 300ms" }}
        />
      ))}
      <path d={V_TRUNK} fill="none" stroke={WIRE} strokeWidth={2} opacity={0.35} />
      {V_NODES.slice(0, 3).map((node, i) => (
        <path
          key={node.y}
          d={`M ${V_X} ${node.y} V ${node.y + 86}`}
          stroke={WIRE}
          strokeWidth={2.5}
          opacity={loop.lit > i + 1 ? 1 : 0}
          style={{ transition: "opacity 200ms" }}
        />
      ))}

      <path
        d={`M ${V_X} 494 V 546`}
        stroke="var(--wire-dim)"
        strokeWidth={2}
        strokeDasharray="6 7"
        fill="none"
      />
      <circle cx={V_X} cy={554} r={6} fill="none" stroke="var(--wire-dim)" strokeWidth={2} />
      <text x={64} y={554} dominantBaseline="central" fill="var(--fog)" fontSize={14} fontWeight={500}>
        {HANDOVER_LABEL}
      </text>

      {loop.chip >= 0 ? (
        <>
          <Pulse id={`l${loop.cycle}`} d={V_LEADS[loop.chip] ?? ""} ms={LEAD_MS} />
          <Pulse id={`t${loop.cycle}`} d={V_TRUNK} ms={TRUNK_MS} delay={LEAD_MS} />
        </>
      ) : null}

      {CHIPS.map((label, i) => (
        <Chip
          key={label}
          x={64}
          y={V_CHIP_Y[i] ?? 0}
          w={196}
          h={42}
          label={label}
          on={loop.chip === i}
        />
      ))}

      {V_NODES.map((node, i) => (
        <g key={node.y}>
          <Node x={V_X} y={node.y} r={20} n={i + 1} on={loop.lit > i} />
          <text
            x={64}
            y={node.y}
            dominantBaseline="central"
            fontSize={16}
            fontWeight={500}
            fill={loop.lit > i ? "white" : "var(--fog)"}
            style={{ transition: "fill 300ms" }}
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function HeroDiagram() {
  const reduced = useReducedMotion();
  const loop = useSignalLoop(reduced === true);

  return (
    <div className="rounded-xl border border-wire-line bg-navy-raised p-4 sm:p-7">
      <Horizontal loop={loop} />
      <Vertical loop={loop} />
    </div>
  );
}
