import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "./Button";
import { Chip } from "./Chip";
import { Container } from "./Container";
import { LiveLine } from "./LiveLine";
import { site } from "../data/site";
import { useSeason } from "../lib/useSeason";

// Only downloaded when it's actually snowing
const Snow = lazy(() => import("./Snow"));

// One unbroken line: the three logo dots rise, then the line loops into a
// browser window and trails off. Drawn in a 560 x 520 box.
const linePath =
  "M40 470 a34 34 0 1 1 0.1 0 M74 470 C 100 470, 110 430, 120 410 a44 44 0 1 1 0.1 0 M164 410 C 190 400, 200 340, 214 320 a56 56 0 1 1 0.1 0 " +
  "M270 320 C 300 300, 300 200, 300 140 L 300 120 Q 300 100 320 100 L 520 100 Q 540 100 540 120 L 540 330 Q 540 350 520 350 L 330 350 " +
  "M300 150 L 540 150 M320 125 a4 4 0 1 1 0.1 0 M336 125 a4 4 0 1 1 0.1 0 M352 125 a4 4 0 1 1 0.1 0 " +
  "M330 350 C 300 360, 290 400, 330 420 C 360 435, 400 420, 420 440 C 440 460, 410 500, 380 490 C 350 480, 370 450, 410 455 C 460 460, 500 500, 540 470";

// The kinds of things we build, popping in once the line is drawn
const labels = [
  { title: "Online store", left: "34%", top: "17%" },
  { title: "Client portal", left: "62%", top: "35%" },
  { title: "Booking form", left: "54%", top: "53%", yellow: true },
  { title: "Dashboard", left: "70%", top: "76%" },
];

const sparkles = [
  { left: "28%", top: "8%", size: "text-2xl" },
  { left: "92%", top: "24%", size: "text-lg" },
  { left: "52%", top: "70%", size: "text-xl" },
];

// This website's mobile score on PageSpeed Insights. Scores move a little between tests,
// so re-test after big changes and update both lines.
const pageSpeedScore = 100;
const pageSpeedDate = "December 2026";
const pageSpeedUrl = `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(`${site.url}/`)}`;

export function Hero() {
  // The page is pre-rendered, so start undrawn and draw once we're in the browser
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const season = useSeason();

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
            className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04]"
          >
            We design and build{" "}
            <span className="light-word">
              digital products, platforms and{" "}
              <span className="relative whitespace-nowrap">
                software
                <LiveLine
                  d="M3 12 C 60 3, 140 16, 297 6"
                  viewBox="0 0 300 18"
                  preserveAspectRatio="none"
                  drawn={drawn}
                  duration={0.9}
                  delay={1.4}
                  className="absolute -bottom-2 left-[-2%] h-[0.22em] w-[104%] text-yellow [&_path]:[stroke-width:4]"
                />
              </span>
            </span>
            <span className="text-yellow">.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-mute">
            Business websites, online stores and custom applications, built around what your
            business needs. You agree the price before work starts.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to="/start-project">
              Start a project &rarr;
            </Button>
            <Button to="/#work" variant="text">
              See our work
            </Button>
          </div>
        </div>

        {/* The live line and what we build. Decorative, so screen readers skip it. */}
        <div aria-hidden="true" className="relative mx-auto aspect-[560/520] w-full max-w-[560px]">
          <LiveLine
            d={linePath}
            viewBox="0 0 560 520"
            drawn={drawn}
            duration={3.2}
            className="absolute inset-0 h-full w-full text-ice"
          />
          {labels.map((label, i) => (
            <Chip
              key={label.title}
              title={label.title}
              tone={label.yellow ? "yellow" : "light"}
              show={drawn}
              delay={2.4 + i * 0.4}
              className="absolute origin-left transition-transform hover:-rotate-3 sm:text-base"
              style={{ left: label.left, top: label.top }}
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

      {/* Proof row: only things a visitor can check */}
      <Container className="relative z-10 pb-10">
        <ul className="grid gap-x-12 gap-y-4 border-t border-ice/15 pt-6 text-sm text-mute sm:flex sm:flex-wrap">
          <li>
            <b className="block font-display text-xl font-semibold tracking-tight text-ice">
              {pageSpeedScore}/100 on Google PageSpeed
            </b>
            This website, mobile, {pageSpeedDate} ·{" "}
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
            <b className="block font-display text-xl font-semibold tracking-tight text-ice">
              Live client project
            </b>
            <Link
              to="/work/victory-medical-center"
              className="underline underline-offset-4 hover:text-ice"
            >
              The Victory Medical Center
            </Link>
          </li>
          <li>
            <b className="block font-display text-xl font-semibold tracking-tight text-ice">
              You own the code
            </b>
            once the final payment is made
          </li>
        </ul>
      </Container>
    </section>
  );
}
