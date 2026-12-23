import { cn } from "../lib/cn";
import { setCurrency, useCurrency } from "../lib/currency";

// Naira or dollars. Changing it here changes every price and contact button on the site.
export function CurrencyToggle({ className }: { className?: string }) {
  const currency = useCurrency();

  return (
    <div
      role="group"
      aria-label="Show prices in"
      className={cn("inline-flex rounded-full border border-ice/20 p-1", className)}
    >
      {(["ngn", "usd"] as const).map((c) => (
        <button
          key={c}
          type="button"
          aria-pressed={currency === c}
          onClick={() => setCurrency(c)}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-bold transition-colors",
            currency === c ? "bg-ice text-ink" : "text-mute hover:text-ice",
          )}
        >
          {c === "ngn" ? "₦ Naira" : "$ Dollars"}
        </button>
      ))}
    </div>
  );
}
