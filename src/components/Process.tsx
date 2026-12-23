import { Chip } from "./Chip";
import { ContactAction } from "./ContactAction";
import { Container } from "./Container";
import { LiveLine } from "./LiveLine";
import { SectionHead } from "./SectionHead";
import { processTrack, whatsappMessages } from "../data/site";
import { useInView } from "../lib/useInView";

// A gentle wave across the four steps. Its high points line up with the step dots.
const trackPath =
  "M9 9 C 120 40, 230 -20, 344 9 C 460 38, 560 -22, 680 9 C 800 40, 900 -20, 1016 9 C 1100 30, 1180 20, 1240 9";

export function Process() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="grain relative bg-teal py-24 md:py-32"
    >
      <Container>
        <SectionHead
          eyebrow="03 · How it works"
          id="process-heading"
          title="No guesswork. You'll know every step."
          aside={
            <>
              A typical <strong className="font-semibold text-ice">Growth Site takes about 3–4 weeks</strong>.
              You'll always know what's happening, what we need from you and when you pay.
            </>
          }
          asideClassName="text-mint"
        />

        <div ref={ref} className="relative mt-16 md:mt-24">
          {/* The line runs across the steps on wider screens */}
          <LiveLine
            d={trackPath}
            viewBox="0 0 1312 60"
            preserveAspectRatio="none"
            drawn={inView}
            duration={2.4}
            className="absolute inset-x-0 top-0 hidden h-[60px] w-full text-ice md:block"
          />

          <ol className="grid gap-12 border-l-2 border-ice/30 pl-7 md:grid-cols-4 md:gap-8 md:border-l-0 md:pl-0 md:pt-[70px]">
            {processTrack.map((step, i) => {
              const last = i === processTrack.length - 1;
              return (
                <li key={step.title} className="relative">
                  {/* Each step's dot sits on the line: on the left edge on phones, on the wave above */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[2.3rem] top-1 size-[18px] rounded-full md:left-0 md:-top-[70px] ${last ? "bg-yellow" : "bg-ice"}`}
                  />
                  <p className="text-[0.8125rem] font-bold uppercase tracking-[0.03em] text-yellow">
                    {step.when}
                  </p>
                  <h3 className="mt-2 text-[1.875rem] tracking-tight">{step.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-mint">{step.text}</p>
                  <p className="mt-4 border-t border-ice/20 pt-3 text-sm leading-relaxed text-mint">
                    <b className="text-ice">You:</b> {step.you}
                    {step.pay && (
                      <>
                        {" "}
                        <b className="text-ice">Pay:</b> {step.pay}
                      </>
                    )}
                  </p>
                  <Chip
                    title={step.chip}
                    tone={i % 2 ? "yellow" : "light"}
                    show={inView}
                    delay={0.6 + i * 0.6}
                    className="mt-4 text-[0.8125rem]"
                  />
                </li>
              );
            })}
          </ol>
        </div>

        <ContactAction
          message={whatsappMessages.general}
          whatsappLabel="Start your free chat on WhatsApp"
          callLabel="Book your free 15-min call"
          className="mt-14"
        />
      </Container>
    </section>
  );
}
