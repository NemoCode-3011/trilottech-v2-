import { MessageCircle } from "lucide-react";
import { Button } from "./Button";
import { Container } from "./Container";
import { founder, whatsappLink } from "../data/site";

export function ContactCta() {
  return (
    <section
      id="about"
      aria-labelledby="cta-heading"
      className="bg-ink py-24 md:py-32"
    >
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2 text-sm font-semibold text-slate">
              <span
                className="size-2 rounded-full bg-green"
                aria-hidden="true"
              />
              Taking on new projects
            </p>

            <h2
              id="cta-heading"
              className="mt-6 text-4xl font-semibold md:text-6xl"
            >
              Tell us what you need, and we’ll reply within one working day
              <span className="text-green">.</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate md:text-lg">
              No pressure, no obligation. Just a clear conversation, then a
              fixed-price proposal once we understand the scope.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button to="/start-project" className="px-6 py-3.5">
                Get a clear quote
              </Button>
              <Button
                href={whatsappLink("Hi Trilot, I’d like to talk about a project.")}
                variant="secondary"
                className="px-6 py-3.5"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Chat on WhatsApp
              </Button>
            </div>
          </div>

          {/* The person behind the studio. People hire people, not logos. */}
          <div className="rounded-base border border-white/10 bg-navy p-6 md:p-8 lg:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src={founder.photo}
                alt={founder.name}
                width={96}
                height={96}
                loading="lazy"
                className="size-16 rounded-full bg-surface object-cover md:size-20"
              />
              <div>
                <p className="font-display text-xl font-semibold">
                  {founder.name}
                </p>
                <p className="text-sm text-slate">{founder.role}</p>
              </div>
            </div>

            <blockquote className="mt-6 text-base leading-relaxed text-slate">
              “I studied Sociology before I moved into tech, so every project
              starts with how your customers actually behave. Then I design and
              code around that. You’ll deal with me directly, from the first
              message to launch day.”
            </blockquote>

            <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <a
                href={founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-text underline underline-offset-4 hover:text-white"
              >
                LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={founder.website}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-text underline underline-offset-4 hover:text-white"
              >
                Personal site
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
