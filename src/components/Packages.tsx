import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "./Button";
import { Container } from "./Container";
import { SectionHead } from "./SectionHead";
import {
  addOns,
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
                  Founding prices: {discount * 100}% off for our first {totalSpots} clients ·{" "}
                  {spotsLeft} {spotsLeft === 1 ? "spot" : "spots"} left
                </p>
              )}
            </div>
          }
        />

        {/* One calm card per package: what you get, one price, one button.
            The recommended one gets a yellow outline instead of a full yellow block. */}
        <ul className="mt-16 grid gap-6">
          {packages.map((pkg, i) => {
            const pick = pkg.recommended;
            const price = currency === "ngn" ? pkg.ngn : pkg.usd;
            const founding = currency === "ngn" ? pkg.foundingNgn : pkg.foundingUsd;

            return (
              <li
                key={pkg.slug}
                className={cn(
                  "relative grid gap-5 rounded-2xl p-6 sm:p-8 lg:grid-cols-[3rem_1fr_1.3fr_0.9fr_auto] lg:items-center lg:gap-8",
                  pick ? "mt-4 border-2 border-yellow bg-noir" : "border border-ice/15",
                )}
              >
                {pick && (
                  <span className="absolute -top-3.5 left-6 rounded-full bg-yellow px-3 py-1 text-[0.8125rem] font-bold text-ink sm:left-8">
                    Where most businesses start
                  </span>
                )}

                <span className="text-sm text-mute lg:self-start lg:pt-3">0{i + 1}</span>

                <div>
                  <h3 className="text-[2rem] tracking-tight md:text-[2.25rem]">{pkg.name}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-mint">{pkg.result}</p>
                </div>

                <ul className="grid gap-y-2 text-[0.9375rem] text-mint sm:grid-cols-2 sm:gap-x-5">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check size={16} strokeWidth={3} className="mt-1 shrink-0 text-yellow" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* While founding spots are left, the founding price leads and the normal price is crossed out.
                    Once spotsLeft hits 0, this quietly goes back to the normal price. */}
                <div>
                  <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-display text-[2.25rem] font-bold leading-none tracking-tight">
                      {formatPrice(foundingOn ? founding : price, currency)}
                    </span>
                    {foundingOn && (
                      <s className="text-[0.9375rem] text-mute">
                        <span className="sr-only">Normally </span>
                        {formatPrice(price, currency)}
                      </s>
                    )}
                  </p>
                  <p className="mt-2 text-[0.8125rem] text-mute">{pkg.timeline}</p>
                </div>

                <Button
                  href={whatsappLink(whatsappMessages.package(pkg.name))}
                  variant={pick ? "primary" : "secondary"}
                  className="w-full whitespace-nowrap lg:w-[15rem]"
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

        {/* Add-ons, written as what they do for the business, not as tech terms.
            Only the ones marked "highlight" in site.ts show here; the rest live on /add-ons. */}
        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="text-[1.75rem] tracking-tight">Add more when you're ready</h3>
            <Link to="/add-ons" className="text-[0.9375rem] font-bold text-ice underline underline-offset-4 hover:text-yellow">
              See all add-ons &rarr;
            </Link>
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {addOns
              .filter((a) => a.highlight)
              .map((a) => (
                <li key={a.name} className="flex flex-col rounded-xl border border-ice/15 p-5">
                  <p className="font-display text-lg font-bold leading-snug">{a.highlight}</p>
                  <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-mute">{a.description}</p>
                  <p className="mt-4 text-[0.8125rem] text-mint">
                    {a.name} · <span className="font-semibold text-yellow">{currency === "ngn" ? a.ngn : a.usd}</span>
                  </p>
                </li>
              ))}
          </ul>
          <p className="mt-6 text-[0.9375rem] text-mute">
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