import { Button } from "./Button";
import { Container } from "./Container";
import { faqGroups, whatsappLink, whatsappMessages } from "../data/site";

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="grain relative bg-noir py-24 md:py-32"
    >
      <Container className="grid items-start gap-14 lg:grid-cols-[0.8fr_1.4fr] lg:gap-24">
        {/* Stays in view while you read the questions on big screens */}
        <div className="lg:sticky lg:top-28">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.04em] text-yellow">
            05 · FAQ
          </p>
          <h2 id="faq-heading" className="text-[clamp(2.25rem,4.6vw,4rem)]">
            Straight answers.
          </h2>
          <p className="mt-5 max-w-[22em] text-[1.0625rem] leading-relaxed text-mute">
            The questions every business owner asks before hiring someone to build their website.
          </p>
          <div className="mt-8 rounded-md bg-teal p-6">
            <p className="font-display text-xl font-bold">Still not sure?</p>
            <p className="mt-1.5 text-[0.9375rem] text-mint">
              Ask me anything on WhatsApp. You'll get a real answer, usually the same day.
            </p>
            <Button href={whatsappLink(whatsappMessages.question)} className="mt-5">
              Ask on WhatsApp &rarr;
            </Button>
          </div>
        </div>

        <div className="space-y-12">
          {faqGroups.map((group) => (
            <div key={group.group}>
              <h3 className="border-b border-ice pb-3 font-body text-[0.8125rem] font-bold uppercase tracking-[0.05em] text-yellow">
                {group.group}
              </h3>
              {group.items.map((item, i) => (
                // The first question of the first group starts open, so people see the format
                <details
                  key={item.question}
                  open={group === faqGroups[0] && i === 0}
                  className="group border-b border-ice/15"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[1.375rem] font-semibold leading-snug tracking-tight transition-colors hover:text-yellow [&::-webkit-details-marker]:hidden">
                    {item.question}
                    {/* One of the logo's dots: hollow when closed, yellow when open */}
                    <span
                      aria-hidden="true"
                      className="size-4 shrink-0 rounded-full border-2 border-ice transition-colors group-open:border-yellow group-open:bg-yellow"
                    />
                  </summary>
                  <p className="pb-6 pr-4 text-base leading-relaxed text-mint md:pr-16">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}