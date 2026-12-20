import { Link } from "react-router-dom";
import { foundingOffer } from "../data/site";
import { cn } from "../lib/cn";

export function FoundingStrip({ hidden }: { hidden: boolean }) {
  const { spotsLeft, totalSpots, discount } = foundingOffer;
  if (spotsLeft <= 0) return null;

  return (
    <div
      className={cn(
        "overflow-hidden bg-yellow text-ink transition-[max-height] duration-300",
        hidden ? "max-h-0" : "max-h-12",
      )}
    >
      <Link
        to="/#packages"
        tabIndex={hidden ? -1 : 0}
        className="block px-4 py-2 text-center text-[0.8125rem] font-semibold"
      >
        Founding offer: {discount * 100}% off for our first {totalSpots} clients ·{" "}
        <span className="underline underline-offset-2">
          {spotsLeft} {spotsLeft === 1 ? "spot" : "spots"} left
        </span>
      </Link>
    </div>
  );
}