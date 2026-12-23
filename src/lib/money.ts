export type Currency = "ngn" | "usd";

// ₦550,000 or $1,500
export function formatPrice(amount: number, currency: Currency) {
  const symbol = currency === "ngn" ? "₦" : "$";
  return `${symbol}${amount.toLocaleString("en-US")}`;
}

// The short form for small labels: ₦200k, ₦1M, $750
export function formatShort(amount: number, currency: Currency) {
  const symbol = currency === "ngn" ? "₦" : "$";
  if (amount >= 1_000_000) return `${symbol}${+(amount / 1_000_000).toFixed(1)}M`;
  if (amount >= 10_000) return `${symbol}${Math.round(amount / 1_000)}k`;
  return `${symbol}${amount.toLocaleString("en-US")}`;
}
