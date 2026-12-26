import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Button } from "./Button";
import { Chip } from "./Chip";
import { Container } from "./Container";
import { SectionHead } from "./SectionHead";
import { kindLabel, projects, type Project } from "../data/projects";
import { useInView } from "../lib/useInView";

// Says what kind of project it is before anything else
function KindLabel({ project }: { project: Project }) {
  return (
    <p className="text-[0.8125rem] font-bold uppercase tracking-[0.03em] text-yellow">
      {kindLabel[project.kind]}
      <span className="ml-2 font-medium normal-case tracking-normal text-mute">
        · {project.builtFor}
      </span>
    </p>
  );
}

export function Work() {
  // Client work leads, then the product we built ourselves, then the concepts
  const client = projects.find((p) => p.kind === "client")!;
  const ownBuild = projects.find((p) => p.kind === "independent")!;
  const concepts = projects.filter((p) => p.kind === "concept");
  const { ref, inView } = useInView<HTMLDivElement>(0.35);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="grain relative bg-ink py-20 md:py-32"
    >
      <Container>
        <SectionHead
          eyebrow="02 · Work"
          id="work-heading"
          title={
            <>
              Built to work, <span className="light-word">not just to look good.</span>
            </>
          }
          aside="A client project, a store we built ourselves and three concepts. Each one is labelled, and all of them are designed and coded from scratch."
        />

        {/* The client project gets the stage */}
        <div className="mt-12 grid items-center gap-10 md:mt-20 lg:grid-cols-[1.55fr_1fr] lg:gap-16">
          <div ref={ref} className="relative">
            <Link
              to={`/work/${client.slug}`}
              className="block overflow-hidden rounded-md bg-teal"
              aria-label={`${client.name} case study`}
            >
              <img
                src={client.cardImage}
                alt={client.cardImageAlt}
                width={1600}
                height={1000}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-left-top transition-transform duration-500 hover:scale-[1.02]"
              />
            </Link>
            <Chip
              title={client.feature}
              tone="yellow"
              show={inView}
              delay={0.4}
              className="absolute -bottom-4 right-3 md:-right-5 md:bottom-[18%]"
            />
          </div>

          <div>
            <KindLabel project={client} />
            <h3 className="mt-3 text-[clamp(2rem,3.4vw,2.875rem)]">{client.name}</h3>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-mint">{client.summary}</p>

            {client.keyPoints && (
              <ul className="mt-6 hidden gap-3 sm:grid sm:grid-cols-3">
                {client.keyPoints.map((point) => (
                  <li
                    key={point}
                    className="border-t-2 border-yellow pt-2.5 font-display text-[0.9375rem] font-bold leading-snug text-ice"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            )}

            {/* The testimonial. It stays hidden until projects.ts has the approved quote. */}
            {client.quote && (
              <blockquote className="mt-6 border-l-[3px] border-yellow pl-4 text-lg leading-snug">
                “{client.quote.text}”
                <footer className="mt-2 text-sm text-mute">
                  {client.quote.name}, {client.quote.role}
                </footer>
              </blockquote>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button to={`/work/${client.slug}`} variant="secondary">
                Read the case study
              </Button>
              {client.liveUrl && (
                <Button href={client.liveUrl} variant="text">
                  Visit the live site
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Our own product: the best look at what sits behind a screen we build */}
        <div className="mt-16 grid items-center gap-8 rounded-md bg-noir p-5 sm:p-8 md:mt-24 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div className="lg:order-last">
            <Link
              to={`/work/${ownBuild.slug}`}
              className="block overflow-hidden rounded-md bg-teal"
              aria-label={`${ownBuild.name}: see how it works`}
            >
              <img
                src={ownBuild.cardImage}
                alt={ownBuild.cardImageAlt}
                width={800}
                height={500}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-left-top"
              />
            </Link>
          </div>
          <div>
            <KindLabel project={ownBuild} />
            <h3 className="mt-3 text-[clamp(1.75rem,2.8vw,2.375rem)]">{ownBuild.name}</h3>
            <p className="mt-4 max-w-[36em] text-base leading-relaxed text-mint">{ownBuild.summary}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button to={`/work/${ownBuild.slug}`} variant="secondary">
                See how it works
              </Button>
              {ownBuild.liveUrl && (
                <Button href={ownBuild.liveUrl} variant="text">
                  Try the demo store
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Concepts: a compact list on phones, three cards on bigger screens */}
        <div className="mt-16 flex flex-wrap items-baseline justify-between gap-2 border-b border-ice pb-3 md:mt-24">
          <h3 className="text-2xl tracking-tight">Concepts</h3>
          <p className="text-sm text-mute">
            Design and development projects we created ourselves. These are not client work.
          </p>
        </div>

        <ul className="mt-6 grid gap-6 sm:mt-9 sm:grid-cols-3 sm:gap-7">
          {concepts.map((project) => (
            <li key={project.slug}>
              <Link
                to={`/work/${project.slug}`}
                className="group grid grid-cols-[7rem_1fr] items-start gap-4 sm:flex sm:h-full sm:flex-col sm:gap-0"
              >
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
                <div className="sm:mt-5 sm:flex sm:flex-1 sm:flex-col">
                  <p className="text-xs font-bold uppercase tracking-[0.03em] text-yellow">
                    {kindLabel[project.kind]}
                  </p>
                  <h4 className="mt-1 font-display text-xl font-bold leading-tight tracking-tight sm:text-2xl">
                    {project.name}
                  </h4>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-mint">{project.summary}</p>
                  <span className="mt-2 block text-[0.9375rem] font-bold group-hover:text-yellow sm:mt-auto sm:pt-4">
                    {/* No live link means there's nothing to open, only screens to look at */}
                    {project.liveUrl ? "View concept" : "View screens"} &rarr;
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
