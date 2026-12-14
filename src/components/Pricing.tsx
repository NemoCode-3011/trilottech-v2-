import { Check, MessageCircle } from "lucide-react";
import { Button } from "./Button";
import { Container } from "./Container";
import {
  carePlan,
  cmsAddOn,
  priceList,
  pricingFactors,
  whatsappLink,
} from "../data/site";

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-navy py-24 md:py-32"
    >
      <Container>
        <p className="text-sm font-semibold text-blue-text">Pricing</p>

        <h2
          id="pricing-heading"
          className="mt-4 max-w-3xl text-4xl font-semibold md:text-5xl"
        >
          Starting prices, out in the open<span className="text-green">.</span>
        </h2>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate md:text-lg">
          These are where projects start. Once we understand what you need, you
          get one fixed price in writing before any work begins.
        </p>

        {/* Build prices */}
        <ul className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3">
          {priceList.map((item) => (
            <li
              key={item.title}
              className="flex flex-col rounded-base border border-white/10 bg-ink/40 p-6 md:p-8"
            >
              <h3 className="text-xl font-semibold md:text-2xl">
                {item.title}
              </h3>
              <p className="mt-5 text-sm text-slate">From</p>
              <p className="font-display text-4xl font-semibold">{item.ngn}</p>
              <p className="mt-1 text-sm text-slate">
                Outside Nigeria: from {item.usd}
              </p>
              <p className="mt-5 text-base leading-relaxed text-slate">
                {item.description}
              </p>
              <p className="mt-auto pt-5 text-sm text-slate">
                <span className="font-semibold text-white">Timeline:</span>{" "}
                {item.timeline}
              </p>
            </li>
          ))}
        </ul>

        {/* Care plan */}
        <div className="mt-4 grid gap-8 rounded-base border border-white/10 bg-ink/40 p-6 md:grid-cols-12 md:gap-10 md:p-8">
          <div className="md:col-span-5">
            <h3 className="text-xl font-semibold md:text-2xl">
              {carePlan.title}
            </h3>
            <p className="mt-5 font-display text-4xl font-semibold">
              {carePlan.ngn}
              <span className="font-body text-base font-normal text-slate">
                {" "}
                / month
              </span>
            </p>
            <p className="mt-1 text-sm text-slate">
              Outside Nigeria: {carePlan.usd} / month
            </p>
            <p className="mt-5 text-sm leading-relaxed text-slate">
              Optional. Want to edit the site yourself instead? We can add a
              simple editor, from {cmsAddOn.ngn} ({cmsAddOn.usd}).
            </p>
          </div>
          <ul className="space-y-3 md:col-span-7">
            {carePlan.includes.map((line) => (
              <li key={line} className="flex items-start gap-3 text-base">
                <Check
                  size={18}
                  className="mt-1 shrink-0 text-green"
                  aria-hidden="true"
                />
                <span className="text-slate">{line}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* What moves the price */}
        <h3 className="mt-20 text-2xl font-semibold md:text-3xl">
          What moves the price
        </h3>
        <ul className="mt-8 border-t border-white/10">
          {pricingFactors.map((factor) => (
            <li
              key={factor.title}
              className="grid gap-3 border-b border-white/10 py-6 md:grid-cols-12 md:gap-10 md:py-8"
            >
              <h4 className="font-display text-xl font-semibold md:col-span-5">
                {factor.title}
              </h4>
              <p className="text-base leading-relaxed text-slate md:col-span-7">
                {factor.description}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-16 rounded-base bg-surface p-8 md:mt-20 md:p-12">
          <div className="grid gap-8 md:grid-cols-12 md:items-center md:gap-10">
            <div className="md:col-span-7">
              <h3 className="text-3xl font-semibold md:text-4xl">
                Want an exact figure?
              </h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate md:text-lg">
                Tell us what you need. We reply within one working day and send
                a fixed-price proposal once the scope is clear. You pay 50% to
                start and 50% at launch.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end">
              <Button to="/start-project" className="px-6 py-3.5">
                Get a clear quote
              </Button>
              <Button
                href={whatsappLink("Hi Trilot, I'd like a quote for a website.")}
                variant="secondary"
                className="px-6 py-3.5"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
