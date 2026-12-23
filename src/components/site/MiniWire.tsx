import { STAGES } from "@/lib/site";
import { cn } from "@/lib/utils";

/** A small four-node wire with a visible break at one node (0-based). */
export function MiniWire({ breakAt }: { breakAt: number }) {
  const broken = STAGES[breakAt]?.title ?? "";

  return (
    <ol
      aria-label={`The four-stage wire, breaking at ${broken}`}
      className="flex flex-col md:grid md:grid-cols-4"
    >
      {STAGES.map((stage, i) => {
        const live = i < breakAt;
        const isBreak = i === breakAt;
        const nextIsBreak = i + 1 === breakAt;
        const segmentLive = i + 1 <= breakAt;

        return (
          <li
            key={stage.title}
            className="relative flex min-h-14 items-start gap-3 md:min-h-0 md:flex-col md:items-center md:gap-3"
          >
            {i < STAGES.length - 1 ? (
              <span
                aria-hidden
                className={cn(
                  "absolute top-[10px] left-[9px] w-0.5 md:top-[9px] md:left-1/2 md:h-0.5",
                  segmentLive ? "bg-signal-ink" : "bg-mist-line",
                  nextIsBreak
                    ? "h-[calc(100%-22px)] md:w-[calc(100%-26px)]"
                    : "h-full md:w-full",
                )}
              />
            ) : null}

            <span
              aria-hidden
              className={cn(
                "relative z-10 flex size-5 shrink-0 items-center justify-center rounded-full border-2 bg-white",
                live && "border-signal-ink bg-signal-ink",
                isBreak && "border-dashed border-navy",
                !live && !isBreak && "border-mist-line",
              )}
            >
              {isBreak ? <span className="h-0.5 w-2.5 rotate-45 bg-navy" /> : null}
            </span>

            <span className="pb-4 md:px-1.5 md:pb-0 md:text-center">
              <span
                className={cn(
                  "block text-sm leading-snug",
                  isBreak ? "font-semibold text-navy" : live ? "text-navy" : "text-slate",
                )}
              >
                {stage.title}
              </span>
              {isBreak ? (
                <span className="mt-1 inline-block rounded-sm bg-navy px-1.5 py-0.5 text-xs font-medium text-white">
                  Breaks here
                </span>
              ) : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
