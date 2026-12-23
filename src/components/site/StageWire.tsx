import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

import { HANDOVER_LABEL, STAGES } from "@/lib/site";
import { cn } from "@/lib/utils";

const HEADING = "The four-stage wire";

/** Desktop: the section pins and the wire fills left to right as you scroll. */
function Pinned() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const fill = useTransform(scrollYProgress, [0.04, 0.88], [0, 1], { clamp: true });
  const [reached, setReached] = useState(1);

  useMotionValueEvent(fill, "change", (v) => {
    setReached(Math.min(STAGES.length, Math.floor(v * STAGES.length + 0.001) + 1));
  });

  const open = reduced ? STAGES.length : reached;

  return (
    <div ref={ref} className={cn("hidden lg:block", !reduced && "h-[320vh]")}>
      <div
        className={cn(
          "flex flex-col justify-center",
          reduced ? "py-28" : "sticky top-16 h-[calc(100vh-4rem)]",
        )}
      >
        <h2 className="text-[40px] leading-tight font-extrabold text-navy">{HEADING}</h2>

        <div className="relative mt-16 grid grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,0.7fr)]">
          {/* Track, fill and the dashed end. */}
          <div aria-hidden className="absolute top-[15px] left-0 h-0.5 w-[85.106%] bg-mist-line" />
          <motion.div
            aria-hidden
            className="absolute top-[15px] left-0 h-0.5 w-[85.106%] origin-left bg-signal-ink"
            style={{ scaleX: reduced ? 1 : fill }}
          />
          <div
            aria-hidden
            className="absolute top-[15px] right-3 left-[85.106%] border-t-2 border-dashed border-slate/60"
          />

          {STAGES.map((stage, i) => {
            const on = open > i;
            return (
              <div key={stage.title} className="relative pr-8">
                <span
                  aria-hidden
                  className={cn(
                    "relative z-10 flex size-8 items-center justify-center rounded-full border-2 font-display text-sm font-extrabold transition-colors duration-300",
                    on
                      ? "border-signal-ink bg-signal-ink text-white"
                      : "border-mist-line bg-mist text-slate",
                  )}
                >
                  {i + 1}
                </span>
                <h3
                  className={cn(
                    "mt-6 text-xl leading-snug font-bold transition-colors duration-300",
                    on ? "text-navy" : "text-slate",
                  )}
                >
                  {stage.title}
                </h3>
                <motion.p
                  initial={false}
                  animate={{ opacity: on ? 1 : 0, y: on ? 0 : 8 }}
                  transition={{ duration: reduced ? 0 : 0.35 }}
                  className="mt-3 text-base leading-relaxed text-slate"
                >
                  {stage.text}
                </motion.p>
              </div>
            );
          })}

          <div className="relative">
            <span
              aria-hidden
              className="absolute top-[8px] right-0 size-4 rounded-full border-2 border-slate/60 bg-mist"
            />
            <p className="mt-14 text-base leading-snug font-medium text-slate">{HANDOVER_LABEL}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Mobile and tablet: a plain vertical timeline, no pinning. */
function Timeline() {
  return (
    <div className="py-16 md:py-24 lg:hidden">
      <h2 className="text-3xl leading-tight font-extrabold text-navy md:text-[40px]">{HEADING}</h2>
      <ol className="mt-10">
        {STAGES.map((stage, i) => (
          <li key={stage.title} className="relative pb-10 pl-12">
            <span aria-hidden className="absolute top-0 bottom-0 left-[15px] w-0.5 bg-signal-ink" />
            <span
              aria-hidden
              className="absolute top-0 left-0 flex size-8 items-center justify-center rounded-full bg-signal-ink font-display text-sm font-extrabold text-white"
            >
              {i + 1}
            </span>
            <h3 className="pt-0.5 text-xl leading-snug font-bold text-navy">{stage.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-slate">{stage.text}</p>
          </li>
        ))}
        <li className="relative pt-12 pl-12">
          <span
            aria-hidden
            className="absolute top-0 left-[15px] h-12 border-l-2 border-dashed border-slate/60"
          />
          <span
            aria-hidden
            className="absolute top-12 left-[8px] size-4 rounded-full border-2 border-slate/60 bg-mist"
          />
          <p className="text-base leading-none font-medium text-slate">{HANDOVER_LABEL}</p>
        </li>
      </ol>
    </div>
  );
}

export function StageWire() {
  return (
    <>
      <Pinned />
      <Timeline />
    </>
  );
}
