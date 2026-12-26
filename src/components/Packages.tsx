import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "./Button";
import { Container } from "./Container";
import { SectionHead } from "./SectionHead";
import { carePlans, foundingOffer, packages, promises } from "../data/site";
import { CurrencyToggle } from "./CurrencyToggle";
import { cn } from "../lib/cn";
import { local, useCurrency } from "../lib/currency";
import { startProjectLink } from "../lib/contact";
import { formatPrice } from "../lib/money";

export function Packages() {
  // Shared with the rest of the page: naira for visitors in Nigeria, dollars for everyone else
  const currency = useCurrency();
  const { active: foundingOn, discount, limit } = foundingOffer;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="grain relative bg-ink py-20 md:py-32"
    >
      <Container>
        <SectionHead
          eyebrow="04 · Pricing"
          id="pricing-heading"
          title="Clear prices, agreed before we start."
          aside={
            <div className="lg:text-right">
              <CurrencyToggle />
              {foundingOn && (
                <p className="mt-3 text-sm text-mint">
                  <span className="mr-2 inline-block size-2 rounded-full bg-yellow" aria-hidden="true" />
                  {discount * 100}% off website packages. {limit}
                </p>
              )}
            </div>
          }
        />

        {/* One calm card per package: what you get, one price, one button.
            The recommended one gets a yellow outline instead of a full yellow block. */}
        <h3 className="mt-12 text-[1.75rem] tracking-tight md:mt-16">Website packages</h3>
        <ul className="mt-6 grid gap-5">
          {packages.map((pkg, i) => {
            const pick = pkg.recommended;
            const price = currency === "ngn" ? pkg.ngn : pkg.usd;
            const founding = currency === "ngn" ? pkg.foundingNgn : pkg.foundingUsd;

            return (
              <li
                key={pkg.slug}
                className={cn(
                  "relative grid gap-5 rounded-2xl p-5 sm:p-8 lg:grid-cols-[2rem_0.9fr_1.5fr_0.7fr_auto] lg:items-center lg:gap-8",
                  pick ? "mt-4 border-2 border-yellow bg-noir" : "border border-ice/15",
                )}
              >
                {pick && (
                  <span className="absolute -top-3.5 left-6 rounded-full bg-yellow px-3 py-1 text-[0.8125rem] font-bold text-ink sm:left-8">
                    Recommended
                  </span>
                )}

                <span className="hidden text-sm text-mute lg:block lg:self-start lg:pt-3">0{i + 1}</span>

                <div>
                  <h4 className="font-display text-[1.75rem] font-bold leading-none tracking-tight md:text-[2.25rem]">
                    {pkg.name}
                  </h4>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-mint">{pkg.result}</p>
                </div>

                <ul className="grid gap-y-2 text-[0.9375rem] text-mint sm:grid-cols-2 sm:gap-x-5">
                  {pkg.includes.map((item) => (
                    <li key={local(item, "ngn")} className="flex items-start gap-2">
                      <Check size={16} strokeWidth={3} className="mt-1 shrink-0 text-yellow" aria-hidden="true" />
                      {local(item, currency)}
                    </li>
                  ))}
                </ul>

                {/* While founding spots are left, the founding price leads and the normal price is crossed out.
                    Once the offer is switched off, this quietly goes back to the normal price. */}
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
                  to={startProjectLink({
                    type: pkg.slug === "commerce" ? "store" : "website",
                    package: pkg.slug,
                  })}
                  variant={pick ? "primary" : "secondary"}
                  className="w-full whitespace-nowrap lg:w-[15rem]"
                >
                  Start with {pkg.name} &rarr;
                </Button>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-[0.9375rem] text-mute">
          Need extras or ongoing help? See{" "}
          <Link
            to="/add-ons"
            className="font-bold text-ice underline underline-offset-4 hover:text-yellow"
          >
            website add-ons and care plans
          </Link>
          , from {carePlans[0][currency]} a month for care.
        </p>

        {/* Software has no set price, so it gets its own panel instead of a fourth package */}
        <div className="mt-10 grid gap-6 rounded-2xl bg-teal p-5 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
          <div>
            <h3 className="text-[1.75rem] tracking-tight md:text-[2.25rem]">Custom software</h3>
            <p className="mt-3 max-w-[42em] text-base leading-relaxed text-mint">
              Web applications, custom CRM systems, customer portals and internal tools. Every
              system is different, so we learn what you need first, then send you a written scope,
              price and timeline.
            </p>
          </div>
          <Button
            to={startProjectLink({ type: "software" })}
            className="w-full whitespace-nowrap lg:w-[15rem]"
          >
            Start a project &rarr;
          </Button>
        </div>

        {/* The usual worries, answered */}
        <ul className="mt-12 grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p) => (
            <li key={p.title} className="border-t-2 border-yellow pt-3 text-[0.9375rem] leading-relaxed text-mute">
              <b className="mb-1 block font-display text-lg font-bold text-ice">{p.title}</b> {p.text}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
