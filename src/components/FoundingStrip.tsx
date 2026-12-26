import { Link } from "react-router-dom";
import { foundingOffer } from "../data/site";
import { cn } from "../lib/cn";

export function FoundingStrip({ hidden }: { hidden: boolean }) {
  const { active, discount, limit } = foundingOffer;
  if (!active) return null;

  return (
    <div
      className={cn(
        "overflow-hidden bg-yellow text-ink transition-[max-height] duration-300",
        hidden ? "max-h-0" : "max-h-16",
      )}
    >
      <Link
        to="/#pricing"
        tabIndex={hidden ? -1 : 0}
        className="block px-4 py-2 text-center text-[0.8125rem] font-semibold leading-snug"
      >
        {discount * 100}% off website packages.{" "}
        <span className="inline-block underline underline-offset-2">{limit}</span>
      </Link>
    </div>
  );
}
