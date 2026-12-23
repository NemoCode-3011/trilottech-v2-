import { Check } from "lucide-react";
import { Container } from "../components/Container";
import { ContactForm } from "../components/ContactForm";
import { Seo } from "../components/Seo";
import { promises, site, whatsappLink, whatsappMessages } from "../data/site";
import { local, useCurrency } from "../lib/currency";

export default function StartProject() {
  const currency = useCurrency();
  return (
    <main id="main" className="grain relative bg-ink pb-24 pt-32 md:pb-32 md:pt-40">
      <Seo
        title="Start a project"
        description="Tell us about your business and get a fixed price within one working day. The first chat is free."
        path="/start-project"
      />
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.04em] text-yellow">
              Start a project
            </p>
            <h1 className="text-[clamp(2.5rem,5vw,4.25rem)]">
              Tell us about your business<span className="text-yellow">.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-mint">
              You'll get a fixed price within one working day. The first chat is free and there's
              no pressure to go ahead.
            </p>

            <ul className="mt-9 space-y-3">
              {promises.map((p) => (
                <li key={p.title} className="flex items-start gap-3 text-base text-mint">
                  <Check size={18} strokeWidth={3} className="mt-1 shrink-0 text-yellow" aria-hidden="true" />
                  <span>
                    <b className="font-semibold text-ice">{p.title}</b> {local(p.text, currency)}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-10 text-base text-mute">
              Prefer to talk first?{" "}
              <a
                href={whatsappLink(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ice underline underline-offset-4 hover:text-yellow"
              >
                Chat on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {" "}or{" "}
              <a
                href={site.bookingUrl || `mailto:${site.email}`}
                {...(site.bookingUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="font-semibold text-ice underline underline-offset-4 hover:text-yellow"
              >
                {site.bookingUrl ? "book a 15-min call" : "send us an email"}
              </a>
              .
            </p>
          </div>

          <div className="rounded-md bg-noir p-7 sm:p-9">
            <ContactForm showDetails />
          </div>
        </div>
      </Container>
    </main>
  );
}
export const Component = StartProject;
