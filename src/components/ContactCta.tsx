import { Container } from "./Container";
import { ContactForm } from "./ContactForm";
import { LiveLine } from "./LiveLine";
import { OtherWays } from "./OtherWays";
import { whatsappMessages } from "../data/site";
import { useInView } from "../lib/useInView";

// The line comes back one last time and draws the three dots,
// so the page ends where the hero began
const dotsPath =
  "M10 290 C 60 260, 70 230, 90 220 a28 28 0 1 1 0.1 0 M118 220 C 160 210, 170 170, 190 150 a36 36 0 1 1 0.1 0 M226 150 C 270 140, 280 90, 300 70 a46 46 0 1 1 0.1 0";

export function ContactCta() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);

  return (
    <section
      id="start"
      aria-labelledby="start-heading"
      className="on-light relative overflow-hidden bg-yellow py-20 text-ink md:py-28"
    >
      <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div ref={ref} className="relative">
          <h2 id="start-heading" className="text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.98]">
            Tell us about <span className="light-word">your project.</span>
          </h2>
          <p className="mt-6 max-w-[28em] text-lg leading-relaxed text-yellow-ink">
            A few details are enough to start. We'll reply within one working day.
          </p>
          <OtherWays
            message={whatsappMessages.general}
            tone="onLight"
            className="mt-6 max-w-[28em] text-base"
          />

          <LiveLine
            d={dotsPath}
            viewBox="0 0 320 300"
            drawn={inView}
            duration={2.6}
            className="pointer-events-none absolute -bottom-24 right-0 hidden h-[200px] w-[214px] text-ink xl:block"
          />
        </div>

        <div className="on-dark rounded-md bg-noir p-5 text-ice sm:p-9">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
