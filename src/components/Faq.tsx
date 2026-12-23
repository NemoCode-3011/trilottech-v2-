import { ContactAction } from "./ContactAction";
import { Container } from "./Container";
import { faqGroups, whatsappMessages } from "../data/site";
import { local, useCurrency } from "../lib/currency";

// The groups in site.ts keep the questions organised for us,
// but on the page they read better as one simple list
const questions = faqGroups.flatMap((group) => group.items);

// "Still not sure?" sits beside the questions on big screens,
// and after them on phones, so people read before they're asked to message
function AskBox({ className }: { className?: string }) {
  return (
    <div className={`rounded-md bg-teal p-6 ${className ?? ""}`}>
      <p className="font-display text-xl font-bold">Still not sure?</p>
      <p className="mt-1.5 text-[0.9375rem] text-mint">
        Ask us. You'll get a real answer, usually the same day.
      </p>
      <ContactAction message={whatsappMessages.question} whatsappLabel="Ask on WhatsApp" className="mt-5" />
    </div>
  );
}

export function Faq() {
  const currency = useCurrency();
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="grain relative bg-noir py-24 md:py-32"
    >
      <Container className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-24">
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
          <AskBox className="mt-8 hidden lg:block" />
        </div>

        <div>
          <div className="border-t border-ice">
            {questions.map((item, i) => (
              // The first question starts open, so people see how it works
              <details key={item.question} open={i === 0} className="group border-b border-ice/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[1.125rem] font-semibold leading-snug tracking-tight transition-colors hover:text-yellow md:text-[1.375rem] [&::-webkit-details-marker]:hidden">
                  {item.question}
                  {/* One of the logo's dots: hollow when closed, yellow when open */}
                  <span
                    aria-hidden="true"
                    className="size-4 shrink-0 rounded-full border-2 border-ice transition-colors group-open:border-yellow group-open:bg-yellow"
                  />
                </summary>
                <p className="pb-6 pr-4 text-[0.9375rem] leading-relaxed text-mint md:pr-16 md:text-base">
                  {local(item.answer, currency)}
                </p>
              </details>
            ))}
          </div>
          <AskBox className="mt-10 lg:hidden" />
        </div>
      </Container>
    </section>
  );
}
