import { BOOKING_LABEL, BOOKING_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const external = /^https?:\/\//.test(BOOKING_URL);

export function BookButton({ className, size = "lg" }: { className?: string; size?: "sm" | "lg" }) {
  return (
    <a
      href={BOOKING_URL}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-md bg-signal font-display font-bold whitespace-nowrap text-navy transition-colors hover:bg-white focus-visible:outline-offset-4",
        size === "lg" ? "h-12 px-6 text-base" : "h-10 px-4 text-sm",
        className,
      )}
    >
      {BOOKING_LABEL}
    </a>
  );
}
