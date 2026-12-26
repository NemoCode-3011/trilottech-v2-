import { Check } from "lucide-react";
import { Container } from "../components/Container";
import { ContactForm } from "../components/ContactForm";
import { OtherWays } from "../components/OtherWays";
import { Seo } from "../components/Seo";
import { whatsappMessages } from "../data/site";

// True for websites and software alike, so nobody is promised something from the wrong service
const reassurances = [
  "You agree the scope, price and timeline in writing before work starts.",
  "You approve the design before we build.",
  "You own the code once the final payment is made.",
];

export default function StartProject() {
  return (
    <main id="main" className="grain relative bg-ink pb-24 pt-32 md:pb-32 md:pt-40">
      <Seo
        title="Start a project"
        description="Tell us about your website, online store or custom software project. We'll reply within one working day."
        path="/start-project"
      />
      {/* On phones the form comes straight after the heading, and the rest sits below it */}
      <Container className="grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_1fr]">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.04em] text-yellow">
            Start a project
          </p>
          <h1 className="text-[clamp(2.5rem,5vw,4.25rem)]">
            Tell us about your project<span className="text-yellow">.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-mint">
            A few details are enough to start. We'll reply within one working day.
          </p>
        </div>

        <div className="rounded-md bg-noir p-5 sm:p-9 lg:row-span-2">
          <ContactForm />
        </div>

        <div>
          <ul className="space-y-3">
            {reassurances.map((line) => (
              <li key={line} className="flex items-start gap-3 text-base text-mint">
                <Check size={18} strokeWidth={3} className="mt-1 shrink-0 text-yellow" aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>
          <OtherWays message={whatsappMessages.general} className="mt-8 max-w-md text-base" />
        </div>
      </Container>
    </main>
  );
}
export const Component = StartProject;
