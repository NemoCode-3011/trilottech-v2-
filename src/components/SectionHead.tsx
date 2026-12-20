import type { ReactNode } from "react";
import { cn } from "../lib/cn";

type SectionHeadProps = {
  // e.g. "01 · Work"
  eyebrow: string;
  id: string;
  title: ReactNode;
  // Text or controls on the right (left-aligned under the title on phones)
  aside?: ReactNode;
  // e.g. "text-mint" on teal sections, where the default grey is too faint
  asideClassName?: string;
  className?: string;
};

// The opening of every homepage section: a small yellow label, a big headline,
// and something useful beside it.
export function SectionHead({
  eyebrow,
  id,
  title,
  aside,
  asideClassName,
  className,
}: SectionHeadProps) {
  return (
    <div
      className={cn(
        "grid items-end gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-16",
        className,
      )}
    >
      <div>
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.04em] text-yellow">
          {eyebrow}
        </p>
        <h2 id={id} className="text-[clamp(2.25rem,4.6vw,4.25rem)]">
          {title}
        </h2>
      </div>
      {aside && (
        <div className={cn("text-base leading-relaxed text-mute lg:text-[1.0625rem]", asideClassName)}>
          {aside}
        </div>
      )}
    </div>
  );
}