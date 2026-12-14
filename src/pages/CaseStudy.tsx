import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "../components/Button";
import { Container } from "../components/Container";
import { ContactCta } from "../components/ContactCta";
import { Seo } from "../components/Seo";
import { caseStudies, getCaseStudyBySlug } from "../data/caseStudies";
import NotFound from "./NotFound";

export default function CaseStudy({ slug }: { slug: string }) {
  const study = getCaseStudyBySlug(slug);
  if (!study) return <NotFound />;

  // Loop back to the first one after the last, so there's always a "next"
  const index = caseStudies.indexOf(study);
  const next = caseStudies[(index + 1) % caseStudies.length];

  const sections = [
    { heading: "The brief", text: study.brief },
    { heading: "Our approach", text: study.approach },
    { heading: "The result", text: study.outcome },
  ];

  return (
    <main id="main">
      <Seo
        title={`${study.name} case study`}
        description={study.summary}
        path={`/work/${study.slug}`}
        image={study.heroImage}
      />

      {/* Intro on dark */}
      <section className="bg-ink pb-16 pt-32 md:pb-20 md:pt-40">
        <Container>
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate hover:text-white"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All work
          </Link>

          <p className="mt-10 text-sm font-semibold text-blue-text">
            {study.industry}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold md:text-6xl">
            {study.name}
            <span className="text-green">.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate md:text-lg">
            {study.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-base border border-white/20 px-2.5 py-0.5 text-sm font-semibold text-slate">
              {study.label}
            </span>
          </div>

          <img
            src={study.heroImage}
            alt={`${study.name} homepage`}
            width={1600}
            height={900}
            className="mt-12 aspect-video h-auto w-full rounded-base border border-white/10 bg-surface object-cover object-top"
          />
        </Container>
      </section>

      {/* Story on light */}
      <section className="on-light bg-white py-20 text-ink md:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="space-y-12 lg:col-span-8">
              {sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="text-2xl font-semibold md:text-3xl">
                    {section.heading}
                    <span className="text-green-ink">.</span>
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-ink md:text-lg">
                    {section.text}
                  </p>
                </div>
              ))}
            </div>

            <aside className="space-y-8 lg:col-span-4">
              <div>
                <h2 className="text-sm font-semibold">What we did</h2>
                <ul className="mt-3 space-y-1 text-base text-slate-ink">
                  {study.services.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-sm font-semibold">Built with</h2>
                <ul className="mt-3 space-y-1 text-base text-slate-ink">
                  {study.stack.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col items-start gap-3">
                {study.liveUrl && (
                  <Button href={study.liveUrl} variant="dark" className="px-5 py-3">
                    View live site
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Button>
                )}
                <Button
                  href={study.githubUrl}
                  variant="outlineDark"
                  className="px-5 py-3"
                >
                  See the code
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Button>
              </div>
            </aside>
          </div>

          {/* Gallery */}
          <div className="mt-20 grid gap-6 md:grid-cols-2">
            {study.gallery.map((image, i) => (
              <img
                key={image}
                src={image}
                alt={`${study.name} screen ${i + 2}`}
                width={1200}
                height={750}
                loading="lazy"
                className={`h-auto w-full rounded-base border border-ink/10 bg-paper object-cover object-top ${
                  i === 0 ? "aspect-video md:col-span-2" : "aspect-16/10"
                }`}
              />
            ))}
          </div>

          {/* Next project */}
          <Link
            to={`/work/${next.slug}`}
            className="group mt-20 flex items-center justify-between gap-6 border-t border-ink/15 pt-10"
          >
            <span>
              <span className="block text-sm font-semibold text-slate-ink">
                Next project
              </span>
              <span className="mt-1 block font-display text-3xl font-semibold transition-colors group-hover:text-blue md:text-4xl">
                {next.name}
              </span>
            </span>
            <ArrowRight
              size={28}
              aria-hidden="true"
              className="shrink-0 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </Container>
      </section>

      <ContactCta />
    </main>
  );
}
