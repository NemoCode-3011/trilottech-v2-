import { Link } from "react-router-dom";
import { ContactAction } from "../components/ContactAction";
import { Container } from "../components/Container";
import { Seo } from "../components/Seo";
import { addOns, carePlans, whatsappMessages } from "../data/site";
import { startProjectLink } from "../lib/contact";
import { useCurrency } from "../lib/currency";

// Extras that turn a website into a system that answers, sorts and follows up on customers
export default function AddOns() {
  // The visitor's currency leads; the other one sits underneath
  const currency = useCurrency();
  const other = currency === "ngn" ? "usd" : "ngn";
  return (
    <main id="main" className="grain relative bg-ink pb-24 pt-32 md:pb-32 md:pt-40">
      <Seo
        title="Website add-ons and care plans"
        description="Enquiry inboxes, business dashboards and AI assistants you can add to a Trilot website, plus optional monthly care plans."
        path="/add-ons"
      />
      <Container>
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.04em] text-yellow">Website add-ons</p>
        <h1 className="max-w-4xl text-[clamp(2.75rem,6vw,5rem)]">
          Turn your website <span className="light-word">into a system.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mint">
          Add any of these to a website package, at launch or later. Each one helps you answer, sort and
          follow up on customers without more work for you.
        </p>

        <ul className="mt-16 border-t border-ice">
          {addOns.map((addOn) => (
            <li
              key={addOn.name}
              className="grid gap-4 border-b border-ice/15 py-8 md:grid-cols-[1fr_1.4fr_auto] md:items-center md:gap-10"
            >
              <h2 className="text-[1.875rem] tracking-tight">{addOn.name}</h2>
              <p className="text-base leading-relaxed text-mint">{addOn.description}</p>
              <div className="md:text-right">
                <p className="font-display text-2xl font-bold tracking-tight">{addOn[currency]}</p>
                <p className="text-sm text-mute">{addOn[other]}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-mint">
          Need a CRM or a larger system? We design and build those around how your business works,
          and quote each one individually.{" "}
          <Link
            to={startProjectLink({ type: "software" })}
            className="font-bold text-ice underline underline-offset-4 hover:text-yellow"
          >
            Tell us about your project
          </Link>
          .
        </p>

        <h2 className="mt-24 text-[clamp(2rem,3.6vw,3rem)]">Care plans</h2>
        <p className="mt-3 max-w-xl text-base text-mint">
          Optional, monthly, and you can cancel any time with notice.
        </p>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {carePlans.map((plan) => (
            <li key={plan.name} className="rounded-md bg-teal p-7">
              <h3 className="text-2xl tracking-tight">{plan.name}</h3>
              <p className="mt-2 text-[0.9375rem] text-mint">{plan.includes}</p>
              <p className="mt-6 font-display text-3xl font-bold tracking-tight text-yellow">
                {plan[currency]}
                <span className="font-body text-base font-medium text-mint"> a month · {plan[other]}</span>
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-ice/15 pt-10">
          <p className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight">
            Not sure what you need? <span className="light-word">Ask, and we'll tell you honestly.</span>
          </p>
          <ContactAction message={whatsappMessages.addOns} />
        </div>
      </Container>
    </main>
  );
}
export const Component = AddOns;
