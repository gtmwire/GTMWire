import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

type Tone = "navy" | "mist";

/**
 * One page section with the wire running down its left edge.
 * Content sits `--rail-pad` to the right of the wire; the wire's centre is 8px
 * from the container's left edge, so rail nodes line up across sections.
 */
export function Section({
  id,
  tone,
  children,
  className,
  railClassName = "top-0 bottom-0",
  pulseSeconds = 8,
  pulseDelay = 0,
}: {
  id?: string;
  tone: Tone;
  children: ReactNode;
  className?: string;
  railClassName?: string;
  pulseSeconds?: number;
  pulseDelay?: number;
}) {
  return (
    <section
      id={id}
      className={cn(tone === "navy" ? "bg-navy text-white" : "bg-mist text-navy", "relative")}
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="relative">
          <div aria-hidden className={cn("absolute left-[7px] w-0.5 bg-signal", railClassName)}>
            <span
              className="rail-pulse absolute -left-[3px] size-2 rounded-full bg-signal"
              style={
                {
                  "--rail-dur": `${pulseSeconds}s`,
                  animationDelay: `${pulseDelay}s`,
                  boxShadow: "0 0 0 4px color-mix(in oklab, var(--signal) 25%, transparent)",
                } as CSSProperties
              }
            />
          </div>
          <div className={cn("pl-(--rail-pad)", className)}>{children}</div>
        </div>
      </div>
    </section>
  );
}

/** A node sitting on the wire, placed relative to a `relative` row inside a Section. */
export function RailNode({
  size = 16,
  className,
  children,
}: {
  size?: number;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute flex items-center justify-center rounded-full border-2 border-signal",
        className,
      )}
      style={{
        width: size,
        height: size,
        left: `calc(-1 * var(--rail-pad) + ${8 - size / 2}px)`,
      }}
    >
      {children}
    </span>
  );
}
