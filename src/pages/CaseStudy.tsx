import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "../components/Button";
import { Container } from "../components/Container";
import { ContactCta } from "../components/ContactCta";
import { ImageViewer } from "../components/ImageViewer";
import { Seo } from "../components/Seo";
import { projects, getProjectBySlug } from "../data/projects";
import { carePlan, whatsappLink } from "../data/site";
import NotFound from "./NotFound";

export default function CaseStudy({ slug }: { slug: string }) {
  const study = getProjectBySlug(slug);
  // Which image is open in the viewer (null = none)
  const [viewing, setViewing] = useState<number | null>(null);
  if (!study) return <NotFound />;

  // Hero first, then the gallery, so the viewer can step through them in page order
  const images = [
    { src: study.heroImage, alt: `${study.name} homepage` },
    ...study.gallery.map((src, i) => ({
      src,
      alt: `${study.name} screen ${i + 2}`,
    })),
  ];

  // Loop back to the first one after the last, so there's always a "next"
  const index = projects.indexOf(study);
  const next = projects[(index + 1) % projects.length];

  const sections = [
    { heading: "The challenge", text: study.brief },
    { heading: "What we built", text: study.approach },
    { heading: "Where it stands", text: study.outcome },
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

          {/* Keeps the screenshot's own shape, so nothing gets zoomed.
              Very tall shots are only trimmed at the bottom. Click to enlarge. */}
          <button
            type="button"
            onClick={() => setViewing(0)}
            className="mt-12 block w-full cursor-zoom-in"
          >
            <img
              src={images[0].src}
              alt={images[0].alt}
              width={1600}
              height={900}
              className="h-auto max-h-[80vh] w-full rounded-base border border-white/10 bg-surface object-cover object-top"
            />
            <span className="sr-only">View larger</span>
          </button>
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
                <h2 className="text-sm font-semibold">Good fit for</h2>
                <p className="mt-3 text-base text-slate-ink">
                  {study.goodFitFor}
                </p>
              </div>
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
                {study.githubUrl && (
                  <Button
                    href={study.githubUrl}
                    variant="outlineDark"
                    className="px-5 py-3"
                  >
                    See the code
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Button>
                )}
              </div>
            </aside>
          </div>

          {/* Gallery */}
          <div className="mt-20 grid gap-6 md:grid-cols-2">
            {images.slice(1).map((image, i) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setViewing(i + 1)}
                className={`block cursor-zoom-in ${i === 0 ? "md:col-span-2" : ""}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  className={`h-auto w-full rounded-base border border-ink/10 bg-paper object-cover object-top ${
                    i === 0 ? "aspect-video" : "aspect-16/10"
                  }`}
                />
                <span className="sr-only">View larger</span>
              </button>
            ))}
          </div>

          {/* Turn interest into a conversation while it's warm */}
          <div className="mt-20 rounded-base bg-paper p-8 md:p-12">
            <h2 className="text-3xl font-semibold md:text-4xl">
              Want something like this for your business
              <span className="text-green-ink">?</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-ink md:text-lg">
              Tell us what you run and what you need. You'll get a reply within
              one working day and a fixed-price proposal once the scope is
              clear. After launch, our care plan (from {carePlan.ngn} a month)
              keeps the site updated and looked after.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                to={`/start-project?service=${study.service}`}
                variant="dark"
                className="px-6 py-3.5"
              >
                Get a clear quote
              </Button>
              <Button
                href={whatsappLink(
                  `Hi Trilot, I saw your ${study.name} project and I'd like something similar for my business.`,
                )}
                variant="outlineDark"
                className="px-6 py-3.5 text-sm"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Chat on WhatsApp
              </Button>
            </div>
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

      <ImageViewer images={images} index={viewing} onChange={setViewing} />
    </main>
  );
}