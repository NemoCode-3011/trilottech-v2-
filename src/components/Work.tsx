import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "./Button";
import { Container } from "./Container";
import { projects, type Project } from "../data/projects";

function ProjectTag({ label }: { label: string }) {
  return (
    <span className="inline-block rounded-base border border-ink/15 px-2.5 py-0.5 text-sm font-semibold text-slate-ink">
      {label}
    </span>
  );
}

function ProjectLinks({
  project,
  variant,
}: {
  project: Project;
  variant: "dark" | "outlineDark";
}) {
  return (
    <div className="flex flex-wrap items-center gap-5">
      {project.liveUrl && (
        <Button href={project.liveUrl} variant={variant} className="px-5 py-3">
          View live site
          <span className="sr-only">: {project.name}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </Button>
      )}
      <Link
        to={`/work/${project.slug}`}
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue underline underline-offset-4 hover:text-ink"
      >
        Read the case study
        <span className="sr-only">: {project.name}</span>
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}

function ProblemAndSolution({ project }: { project: Project }) {
  return (
    <>
      <p>
        <strong className="text-ink">The problem:</strong> {project.problem}
      </p>
      <p>
        <strong className="text-ink">What we built:</strong> {project.solution}
      </p>
    </>
  );
}

export function Work() {
  const [featured, ...rest] = projects;
  const hasMetrics = projects.some((p) => p.metric);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="on-light bg-white py-24 text-ink md:py-32"
    >
      <Container>
        <p className="text-sm font-semibold text-blue">Work</p>

        <h2
          id="work-heading"
          className="mt-4 max-w-3xl text-4xl font-semibold md:text-5xl"
        >
          Builds you can open and test
          <span className="text-green-ink">.</span>
        </h2>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-ink md:text-lg">
          Some were built for real clients, others are independent builds. Each
          one is labelled, so you always know which is which.
        </p>

        {/* Featured project: the first one in projects.ts */}
        {featured && (
          <article className="mt-14 md:mt-20">
            <img
              src={featured.cardImage}
              alt={featured.cardImageAlt}
              width={1200}
              height={514}
              loading="lazy"
              className="aspect-video h-auto w-full rounded-base border border-ink/10 bg-paper object-cover object-top md:aspect-21/9"
            />

            <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <h3 className="text-3xl font-semibold">{featured.name}</h3>
                <div className="mt-3">
                  <ProjectTag label={featured.label} />
                </div>
              </div>

              <div className="space-y-3 text-base leading-relaxed text-slate-ink lg:col-span-5">
                <ProblemAndSolution project={featured} />
              </div>

              <div className="flex flex-col items-start gap-5 lg:col-span-3">
                {featured.metric && (
                  <p className="text-sm text-slate-ink">
                    {featured.metric.label}
                    <span className="block text-xl font-semibold text-ink">
                      {featured.metric.value}
                    </span>
                  </p>
                )}
                <ProjectLinks project={featured} variant="dark" />
              </div>
            </div>
          </article>
        )}

        {/* The rest, two per row */}
        <div className="mt-16 grid gap-14 border-t border-ink/15 pt-16 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
          {rest.map((project) => (
            <article key={project.slug} className="flex flex-col">
              <img
                src={project.cardImage}
                alt={project.cardImageAlt}
                width={800}
                height={500}
                loading="lazy"
                className="aspect-16/10 h-auto w-full rounded-base border border-ink/10 bg-paper object-cover object-top"
              />

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <h3 className="text-2xl font-semibold">{project.name}</h3>
                <ProjectTag label={project.label} />
              </div>

              <div className="mt-4 space-y-2 text-sm leading-relaxed text-slate-ink md:text-base">
                <ProblemAndSolution project={project} />
              </div>

              {project.metric && (
                <p className="mt-5 text-sm text-slate-ink">
                  {project.metric.label}:{" "}
                  <span className="font-semibold text-ink">
                    {project.metric.value}
                  </span>
                </p>
              )}

              <div className="mt-5">
                <ProjectLinks project={project} variant="outlineDark" />
              </div>
            </article>
          ))}
        </div>

        {hasMetrics && (
          <p className="mt-12 text-sm text-slate-ink">
            Lighthouse scores measured in October 2026. Results vary between
            runs and devices.
          </p>
        )}
      </Container>
    </section>
  );
}