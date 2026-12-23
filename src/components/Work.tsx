import { Link } from "react-router-dom";
import { Button } from "./Button";
import { ContactAction } from "./ContactAction";
import { Chip } from "./Chip";
import { Container } from "./Container";
import { SectionHead } from "./SectionHead";
import { kindLabel, projects } from "../data/projects";
import { getPackage, whatsappMessages } from "../data/site";
import { useCurrency } from "../lib/currency";
import { formatPrice, formatShort } from "../lib/money";
import { useInView } from "../lib/useInView";

export function Work() {
  // The client work leads; our own builds follow as smaller cards
  const featured = projects.find((p) => p.kind === "client") ?? projects[0];
  const others = projects.filter((p) => p !== featured);
  const featuredPackage = getPackage(featured.packageSlug);
  const currency = useCurrency();
  const { ref, inView } = useInView<HTMLDivElement>(0.35);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="grain relative bg-ink py-24 md:py-32"
    >
      <Container>
        <SectionHead
          eyebrow="01 · Work"
          id="work-heading"
          title={
            <>
              Built to work, <span className="light-word">not just to look good.</span>
            </>
          }
          aside={
            <>
              Every site here is{" "}
              <strong className="font-semibold text-ice">designed and coded from scratch</strong>,
              for clinics, stores, salons and brands. Yours will be too.
            </>
          }
        />

        {/* The client project gets the stage */}
        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-16 md:mt-20">
          <div ref={ref} className="relative">
            <Link
              to={`/work/${featured.slug}`}
              className="block overflow-hidden rounded-md bg-teal"
              aria-label={`${featured.name} case study`}
            >
              <img
                src={featured.cardImage}
                alt={featured.cardImageAlt}
                width={1600}
                height={1000}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-left-top transition-transform duration-500 hover:scale-[1.02]"
              />
            </Link>
            <Chip
              title={featured.feature}
              tone="yellow"
              show={inView}
              delay={0.4}
              className="absolute -bottom-4 right-3 md:-right-5 md:bottom-[18%]"
            />
          </div>

          <div>
            <p className="text-[0.8125rem] font-bold uppercase tracking-[0.03em] text-yellow">
              Built for {featured.builtFor}
              <span className="ml-2 font-medium normal-case tracking-normal text-mute">
                · {kindLabel[featured.kind]}
              </span>
            </p>
            <h3 className="mt-3 text-[clamp(2rem,3.4vw,2.875rem)]">{featured.name}</h3>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-mint">{featured.summary}</p>

            {featured.keyPoints && (
              <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                {featured.keyPoints.map((point) => (
                  <li
                    key={point}
                    className="border-t-2 border-yellow pt-2.5 font-display text-[0.9375rem] font-bold leading-snug text-ice"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            )}

            {featured.result && (
              <p className="mt-4 font-semibold text-yellow">{featured.result}</p>
            )}
            {featured.quote && (
              <blockquote className="mt-6 border-l-[3px] border-yellow pl-4 text-lg leading-snug">
                “{featured.quote.text}”
                <footer className="mt-2 text-sm text-mute">
                  {featured.quote.name}, {featured.quote.role}
                </footer>
              </blockquote>
            )}

            <div className="mt-7 flex flex-wrap items-start gap-x-6 gap-y-4 border-t border-ice/15 pt-5">
              <ContactAction
                message={whatsappMessages.project(featured.name)}
                whatsappLabel="Want one like this?"
                packageSlug={featured.packageSlug}
              />
              <Button to={`/work/${featured.slug}`} variant="text">
                Read the case study
              </Button>
            </div>
            <p className="mt-4 text-sm text-mute">
              A site like this: {featuredPackage.name}, from{" "}
              <span className="font-semibold text-ice">
                {formatPrice(featuredPackage[currency], currency)}
              </span>
            </p>
          </div>
        </div>

        {/* Our own builds: honest labels, real features, no made-up activity */}
        <div className="mt-24 flex flex-wrap items-baseline justify-between gap-2 border-b border-ice pb-3 md:mt-32">
          <h3 className="text-2xl tracking-tight">Industry demos</h3>
          <p className="text-sm text-mute">Working sites we built to show how each one sells. Open them, try them.</p>
        </div>

        <ul className="mt-9 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((project) => {
            const pkg = getPackage(project.packageSlug);
            return (
              <li key={project.slug}>
                <Link to={`/work/${project.slug}`} className="group flex h-full flex-col">
                  <div className="overflow-hidden rounded-md bg-teal">
                    <img
                      src={project.cardImage}
                      alt={project.cardImageAlt}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.03em] text-yellow">
                    For {project.builtFor}
                  </p>
                  <h4 className="mt-2 font-display text-2xl font-bold tracking-tight">
                    {project.name}
                  </h4>
                  <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-mint">
                    {project.summary}
                  </p>
                  <p className="mt-3 border-l-2 border-yellow pl-3 text-[0.875rem] leading-snug text-ice">
                    {project.highlight}
                  </p>
                  {/* mt-auto keeps the bottom rows lined up across cards */}
                  <div className="mt-auto pt-4">
                    <div className="flex items-center justify-between gap-3 border-t border-ice/15 pt-3">
                      <span className="rounded-full bg-ice/10 px-2.5 py-1 text-xs font-bold text-mint">
                        {project.feature}
                      </span>
                      <span className="text-[0.8125rem] text-mute">
                        from <b className="font-semibold text-ice">{formatShort(pkg[currency], currency)}</b>
                      </span>
                    </div>
                  </div>
                  <span className="mt-3 text-[0.9375rem] font-bold group-hover:text-yellow">
                    View project &rarr;
                    <span className="ml-2 text-xs font-medium text-mute">
                      {kindLabel[project.kind]}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
