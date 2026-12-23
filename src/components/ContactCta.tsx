import { ContactAction } from "./ContactAction";
import { Container } from "./Container";
import { ContactForm } from "./ContactForm";
import { LiveLine } from "./LiveLine";
import { foundingOffer, whatsappMessages } from "../data/site";
import { useCurrency } from "../lib/currency";
import { useInView } from "../lib/useInView";

// The line comes back one last time and draws the three dots,
// so the page ends where the hero began
const dotsPath =
  "M10 290 C 60 260, 70 230, 90 220 a28 28 0 1 1 0.1 0 M118 220 C 160 210, 170 170, 190 150 a36 36 0 1 1 0.1 0 M226 150 C 270 140, 280 90, 300 70 a46 46 0 1 1 0.1 0";

export function ContactCta() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const { spotsLeft } = foundingOffer;
  const currency = useCurrency();

  return (
    <section
      id="start"
      aria-labelledby="start-heading"
      className="on-light relative overflow-hidden bg-yellow py-24 text-ink md:py-28"
    >
      <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div ref={ref} className="relative">
          <h2 id="start-heading" className="text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.98]">
            Let's get your business <span className="light-word">found.</span>
          </h2>
          <p className="mt-6 max-w-[28em] text-lg leading-relaxed text-yellow-ink">
            Tell me about your business and I'll send back a fixed price. The first chat is free
            and there's no pressure to go ahead.
          </p>
          <ContactAction
            message={whatsappMessages.general}
            whatsappLabel="Chat on WhatsApp"
            variant="dark"
            tone="onLight"
            className="mt-9"
            buttonClassName="px-8 py-[1.125rem] text-lg"
          />
          <p className="mt-4 flex items-center gap-2 text-sm text-yellow-ink">
            <span className="size-2 rounded-full bg-ink" aria-hidden="true" />
            We reply within one working day
            {spotsLeft > 0 &&
              ` · Founding price: ${spotsLeft} ${spotsLeft === 1 ? "spot" : "spots"} left`}
          </p>

          <LiveLine
            d={dotsPath}
            viewBox="0 0 320 300"
            drawn={inView}
            duration={2.6}
            className="pointer-events-none absolute -bottom-24 right-0 hidden h-[200px] w-[214px] text-ink xl:block"
          />
        </div>

        {/* Four fields, nothing more. For Nigerian visitors it's the backup to WhatsApp;
            for everyone else it's the main way in */}
        <div className="on-dark rounded-md bg-noir p-7 text-ice sm:p-9">
          <h3 className="text-2xl">{currency === "ngn" ? "Prefer a form?" : "Start a project"}</h3>
          <p className="mb-6 mt-1.5 text-sm text-mute">
            Four quick questions. We'll reply by email or WhatsApp.
          </p>
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
