import type { CSSProperties } from "react";
import { cn } from "../lib/cn";

type ChipProps = {
  title: string;
  tone?: "light" | "yellow";
  // Pops the chip in. Pair it with useInView so it appears as its section arrives.
  show?: boolean;
  // Seconds to wait before popping, so chips arrive one after another
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

// A small label card, e.g. "Online store" or "Call or WhatsApp in one tap".
// Keep these to real features and things we build, never made-up customer activity.
export function Chip({
  title,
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
    </div>
  );
}
