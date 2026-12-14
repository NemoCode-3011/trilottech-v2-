import { MessageCircle } from "lucide-react";
import { Button } from "./Button";
import { Container } from "./Container";
import { whatsappLink } from "../data/site";

const hero = {
  // Short on purpose: what we make and who it's for. The outcome lives in the line below.
  headline: "Fast, custom websites for growing businesses",
  support:
    "Designed and hand-coded to bring you more customers, with a fixed price agreed upfront. Based in Nigeria, working with clients everywhere.",
  primaryCta: "Get a clear quote",
  secondaryCta: "Chat on WhatsApp",
};

// Mobile scores from PageSpeed Insights. Re-test and update these after big changes.
const pageSpeed = [
  ["Performance", 99],
  ["Accessibility", 100],
  ["Best practices", 100],
  ["SEO", 100],
] as const;

const whatsappUrl = whatsappLink("Hi Trilot, I'd like a quote for a website.");

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-ink"
    >
      {/* Background image */}
      <img
        src="/assets/hero3.webp"
        srcSet="/assets/hero-800.webp 800w, /assets/hero3.webp 1672w"
        sizes="100vw"
        alt=""
        width={1672}
        height={941}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-right"
      />

      {/* Readability overlay: solid on mobile, fades out left-to-right on desktop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-ink/75 md:bg-transparent md:bg-linear-to-r md:from-ink md:via-ink/80 md:to-ink/0"
      />

      <Container className="pb-16 pt-28 md:pt-32">
        <div className="max-w-3xl">
          <h1
            id="hero-heading"
            className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.08]"
          >
            {hero.headline}
            <span className="text-green">.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate md:text-lg">
            {hero.support}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/start-project" className="px-6 py-3.5">
              {hero.primaryCta}
            </Button>
            <Button
              href={whatsappUrl}
              variant="secondary"
              className="px-6 py-3.5"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {hero.secondaryCta}
            </Button>
          </div>

          {/* Compact proof badge with the real scores, linked so people can check them */}
          <div className="mt-8 max-w-xl rounded-base border border-white/15 bg-ink/40 px-4 py-3 text-sm text-slate">
            <p>
              This site on Google PageSpeed (mobile).{" "}
              <a
                href="https://pagespeed.web.dev/analysis?url=https%3A%2F%2Ftrilottechnologies.vercel.app%2F"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-text underline underline-offset-4 hover:text-white"
              >
                Test it yourself
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {pageSpeed.map(([label, score]) => (
                <li key={label}>
                  <span className="font-display font-semibold text-white">
                    {score}
                  </span>{" "}
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
