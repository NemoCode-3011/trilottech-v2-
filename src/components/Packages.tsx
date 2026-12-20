import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "./Button";
import { Container } from "./Container";
import { SectionHead } from "./SectionHead";
import {
  carePlans,
  foundingOffer,
  packages,
  promises,
  whatsappLink,
  whatsappMessages,
} from "../data/site";
import { cn } from "../lib/cn";
import { formatPrice, type Currency } from "../lib/money";

export function Packages() {
  const [currency, setCurrency] = useState<Currency>("ngn");
  const { spotsLeft, totalSpots, discount } = foundingOffer;
  const foundingOn = spotsLeft > 0;

  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="grain relative bg-ink py-24 md:py-32"
    >
      <Container>
        <SectionHead
          eyebrow="02 · Packages"
          id="packages-heading"
          title="Clear prices, agreed before we start."
          aside={
            <div className="lg:text-right">
              <div
                role="group"
                aria-label="Show prices in"
                className="inline-flex rounded-full border border-ice/20 p-1"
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
              {foundingOn && (
                <p className="mt-3 text-sm text-mint">
                  <span className="mr-2 inline-block size-2 rounded-full bg-yellow" aria-hidden="true" />
                  Founding offer: {discount * 100}% off for our first {totalSpots} clients ·{" "}
                  {spotsLeft} {spotsLeft === 1 ? "spot" : "spots"} left
                </p>
              )}
            </div>
          }
        />

        {/* The packages read like a menu, not three look-alike cards */}
        <ul className="mt-16 border-t border-ice">
          {packages.map((pkg, i) => {
            const pick = pkg.recommended;
            const price = currency === "ngn" ? pkg.ngn : pkg.usd;
            const founding = currency === "ngn" ? pkg.foundingNgn : pkg.foundingUsd;

            return (
              <li
                key={pkg.slug}
                className={cn(
                  "relative grid gap-6 py-9 md:grid-cols-[3rem_1fr_1.5fr] md:items-center lg:grid-cols-[3rem_1fr_1.5fr_0.9fr_auto] lg:gap-8",
                  pick
                    ? "-mx-5 mt-12 rounded-sm bg-yellow px-5 text-ink sm:-mx-8 sm:px-8"
                    : "border-b border-ice/15",
                )}
              >
                {pick && (
                  <span className="absolute -top-9 left-5 flex items-end gap-1 text-sm font-bold text-yellow sm:left-8 md:left-[calc(3rem+2rem)]">
                    Where most businesses should start
                    <svg width="34" height="26" viewBox="0 0 46 40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                      <path d="M4 4 C 10 22, 24 32, 40 34" />
                      <path d="M30 26 L 41 34 L 30 39" />
                    </svg>
                  </span>
                )}

                <span className={cn("text-sm md:self-start md:pt-3", pick ? "text-yellow-ink" : "text-mute")}>
                  0{i + 1}
                </span>

                <div>
                  <h3 className="text-[2.25rem] tracking-tight md:text-[2.5rem]">{pkg.name}</h3>
                  <p className={cn("mt-2 text-[0.9375rem] leading-relaxed", pick ? "text-yellow-ink" : "text-mute")}>
                    {pkg.forWho}
                  </p>
                </div>

                <div>
                  <p className="font-display text-lg font-semibold leading-snug">{pkg.result}</p>
                  <ul className={cn("mt-3 grid gap-x-5 gap-y-2 text-[0.9375rem] sm:grid-cols-2", pick ? "text-ink" : "text-mint")}>
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          size={16}
                          strokeWidth={3}
                          className={cn("mt-1 shrink-0", pick ? "text-ink" : "text-yellow")}
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className={cn("mb-1 text-[0.8125rem]", pick ? "text-yellow-ink" : "text-mute")}>From</p>
                  <p className="font-display text-[2.5rem] font-bold leading-none tracking-tight">
                    {formatPrice(price, currency)}
                  </p>
                  <p className={cn("mt-2 text-[0.8125rem]", pick ? "text-yellow-ink" : "text-mute")}>
                    {pkg.timeline}
                  </p>
                  {foundingOn && (
                    <span
                      className={cn(
                        "mt-3 inline-block rounded-full px-3 py-1 text-[0.8125rem] font-semibold",
                        pick ? "bg-ink text-yellow" : "bg-yellow text-ink",
                      )}
                    >
                      Founding: {formatPrice(founding, currency)}
                    </span>
                  )}
                </div>

                <Button
                  href={whatsappLink(whatsappMessages.package(pkg.name))}
                  variant={pick ? "dark" : "secondary"}
                  className="w-full whitespace-nowrap lg:w-[16rem]"
                >
                  Start with {pkg.name} &rarr;
                </Button>
              </li>
            );
          })}
        </ul>

        {/* What every package comes with: the fears, answered */}
        <ul className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p) => (
            <li key={p.title} className="border-t-2 border-yellow pt-4 text-[0.9375rem] leading-relaxed text-mute">
              <b className="mb-1 block font-display text-lg font-bold text-ice">{p.title}</b>
              {p.text}
            </li>
          ))}
        </ul>

        <div className="mt-14 space-y-2 text-base text-mint">
          <p>
            <b className="text-ice">Need more later?</b> Add booking systems, a customer CRM
            or an AI assistant to any package, from {currency === "ngn" ? "₦150k" : "$450"}.{" "}
            <Link to="/add-ons" className="font-bold text-ice underline underline-offset-4 hover:text-yellow">
              See add-ons &rarr;
            </Link>
          </p>
          <p className="text-[0.9375rem] text-mute">
            <b className="text-ice">Keep it running:</b> optional care plans from{" "}
            {currency === "ngn" ? carePlans[0].ngn : carePlans[0].usd} a month.
          </p>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-2 border-t border-ice/15 pt-5 text-sm text-mute">
          <li><b className="text-ice">Under ₦1M:</b> 50% to start, 50% at launch</li>
          <li><b className="text-ice">₦1M and up:</b> 50% · 30% · 20%</li>
          <li><b className="text-ice">Quotes</b> are valid for 14 days</li>
        </ul>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6">
          <p className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-tight tracking-tight">
            Not sure which one?{" "}
            <span className="light-word">Tell us about your business and we’ll suggest one.</span>
          </p>
          <Button href={whatsappLink(whatsappMessages.notSure)}>Help me choose &rarr;</Button>
        </div>
      </Container>
    </section>
  );
}