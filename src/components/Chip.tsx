import type { CSSProperties } from "react";
import { cn } from "../lib/cn";

type ChipProps = {
  title: string;
  detail?: string;
  tone?: "light" | "yellow";
  // Pops the chip in. Pair it with useInView so it appears as its section arrives.
  show?: boolean;
  // Seconds to wait before popping, so chips arrive one after another
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

// A small "business moment" card: "New order", "Paid ✓", "Design signed off ✓".
// On demo projects keep these to features ("Online booking"), never made-up customer activity.
export function Chip({
  title,
  detail,
  tone = "light",
  show = true,
  delay = 0,
  className,
  style,
}: ChipProps) {
  return (
    <div
      className={cn(
        "w-max rounded-xl px-3.5 py-2.5 text-sm font-bold leading-snug text-ink shadow-[0_12px_30px_rgba(0,0,0,0.35)]",
        tone === "yellow" ? "bg-yellow" : "bg-ice",
        show ? "animate-pop" : "opacity-0",
        className,
      )}
      style={{ animationDelay: `${delay}s`, ...style }}
    >
      {title}
      {detail && (
        <span
          className={cn(
            "block text-xs font-medium",
            tone === "yellow" ? "text-yellow-ink" : "text-teal-ink",
          )}
        >
          {detail}
        </span>
      )}
    </div>
  );
}
