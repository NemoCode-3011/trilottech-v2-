import { lazy, Suspense, useEffect, useState } from "react";
import { Button } from "./Button";
import { Chip } from "./Chip";
import { Container } from "./Container";
import { LiveLine } from "./LiveLine";
import { foundingOffer, site } from "../data/site";
import { local, useCurrency } from "../lib/currency";
import { useSeason } from "../lib/useSeason";
import { usePrimaryCta } from "../lib/contact";

// Only downloaded when it's actually snowing
const Snow = lazy(() => import("./Snow"));

// One unbroken line: the three logo dots rise, then the line loops into a
// browser window and trails off. Drawn in a 560 x 520 box.
const linePath =
  "M40 470 a34 34 0 1 1 0.1 0 M74 470 C 100 470, 110 430, 120 410 a44 44 0 1 1 0.1 0 M164 410 C 190 400, 200 340, 214 320 a56 56 0 1 1 0.1 0 " +
  "M270 320 C 300 300, 300 200, 300 140 L 300 120 Q 300 100 320 100 L 520 100 Q 540 100 540 120 L 540 330 Q 540 350 520 350 L 330 350 " +
  "M300 150 L 540 150 M320 125 a4 4 0 1 1 0.1 0 M336 125 a4 4 0 1 1 0.1 0 M352 125 a4 4 0 1 1 0.1 0 " +
  "M330 350 C 300 360, 290 400, 330 420 C 360 435, 400 420, 420 440 C 440 460, 410 500, 380 490 C 350 480, 370 450, 410 455 C 460 460, 500 500, 540 470";

// The business moments that pop in once the line is drawn.
// The two with money in them follow the visitor's currency.
const moments = [
  { title: "Paid ✓", detail: { ngn: "₦45,000 received", usd: "$450 received" }, left: "34%", top: "16%" },
  { title: "New order", detail: { ngn: "2× croissants · ₦6,500", usd: "2× croissants · $65" }, left: "58%", top: "34%" },
  { title: "★★★★★", detail: "“Found you on Google”", left: "66%", top: "52%", yellow: true },
  { title: "Booked: Sat 10am", left: "70%", top: "76%" },
] as const;

const sparkles = [
  { left: "28%", top: "8%", size: "text-2xl" },
  { left: "92%", top: "24%", size: "text-lg" },
  { left: "52%", top: "70%", size: "text-xl" },
];

// Mobile scores from PageSpeed Insights. Re-test after big changes.
const pageSpeedScore = 99;
const pageSpeedUrl = `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(`${site.url}/`)}`;

export function Hero() {
  // The page is pre-rendered, so start undrawn and draw once we're in the browser
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const { spotsLeft } = foundingOffer;
  const season = useSeason();
  const currency = useCurrency();
  const cta = usePrimaryCta();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="grain relative isolate flex min-h-svh flex-col overflow-hidden bg-[radial-gradient(60%_60%_at_25%_35%,rgba(17,76,90,0.9)_0%,var(--color-noir)_55%,var(--color-ink)_100%)]"
    >
      {season === "christmas" && (
        <Suspense fallback={null}>
          <Snow />
        </Suspense>
      )}
      <Container className="grid flex-1 items-center gap-10 pb-10 pt-32 md:pt-40 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <h1
            id="hero-heading"
            className="text-[clamp(2.75rem,6.2vw,5.5rem)] leading-[1.02]"
          >
            We build websites that{" "}
            <span className="light-word relative whitespace-nowrap">
              bring customers in
              <LiveLine
                d="M3 12 C 60 3, 140 16, 297 6"
                viewBox="0 0 300 18"
                preserveAspectRatio="none"
                drawn={drawn}
                duration={1.1}
                delay={1.4}
                className="absolute -bottom-2 left-[-2%] h-[0.22em] w-[104%] text-yellow [&_path]:[stroke-width:4]"
              />
            </span>
            <span className="text-yellow">.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-mute">
            Custom websites for growing businesses, designed and coded from scratch.
            Fixed price, agreed upfront.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to={cta.to} href={cta.href}>
              {cta.label} &rarr;
            </Button>
            <Button to="/#work" variant="text">
              See the work
            </Button>
          </div>
        </div>

        {/* The live line and its business moments. Decorative, so screen readers skip it. */}
        <div aria-hidden="true" className="relative mx-auto aspect-[560/520] w-full max-w-[560px]">
          <LiveLine
            d={linePath}
            viewBox="0 0 560 520"
            drawn={drawn}
            duration={3.2}
            className="absolute inset-0 h-full w-full text-ice"
          />
          {moments.map((m, i) => (
            <Chip
              key={m.title}
              title={m.title}
              detail={"detail" in m ? local(m.detail, currency) : undefined}
              tone={"yellow" in m ? "yellow" : "light"}
              show={drawn}
              delay={2.4 + i * 0.4}
              className="absolute origin-left scale-[0.8] transition-transform hover:-rotate-3 hover:scale-[0.88] sm:scale-100 sm:hover:scale-105"
              style={{ left: m.left, top: m.top }}
            />
          ))}
          {sparkles.map((s, i) => (
            <span
              key={i}
              className={`absolute text-yellow ${s.size} ${drawn ? "animate-pop" : "opacity-0"}`}
              style={{ left: s.left, top: s.top, animationDelay: `${3.4 + i * 0.3}s` }}
            >
              ✦
            </span>
          ))}
        </div>
      </Container>

      {/* Proof row: real numbers only */}
      <Container className="relative z-10 pb-10">
        <ul className="flex flex-wrap gap-x-12 gap-y-5 border-t border-ice/15 pt-6 text-sm text-mute">
          <li>
            <span className="block font-display text-2xl font-semibold tracking-tight text-ice">
              {pageSpeedScore}/100
            </span>
            PageSpeed on mobile ·{" "}
            <a
              href={pageSpeedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-ice"
            >
              test it
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <span className="block font-display text-2xl font-semibold tracking-tight text-ice">
              Fixed
            </span>
            price, agreed upfront
          </li>
          {spotsLeft > 0 && (
            <li>
              <span className="block font-display text-2xl font-semibold tracking-tight text-ice">
                {spotsLeft} {spotsLeft === 1 ? "spot" : "spots"}
              </span>
              left at the founding price
            </li>
          )}
        </ul>
      </Container>
    </section>
  );
}
