import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "../components/Button";
import { ContactAction } from "../components/ContactAction";
import { Container } from "../components/Container";
import { ImageViewer } from "../components/ImageViewer";
import { Seo } from "../components/Seo";
import { getProjectBySlug, kindLabel, projects } from "../data/projects";
import { carePlans, getPackage, whatsappMessages } from "../data/site";
import { useCurrency } from "../lib/currency";
import { formatPrice } from "../lib/money";
import NotFound from "./NotFound";

export default function CaseStudy({ slug }: { slug: string }) {
  const study = getProjectBySlug(slug);
  // Which image is open in the viewer (null = none)
  const [viewing, setViewing] = useState<number | null>(null);
  const currency = useCurrency();
  if (!study) return <NotFound />;

  const pkg = getPackage(study.packageSlug);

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

  // A full story when we have one; otherwise the short three-part version
  const sections = study.story ?? [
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
      <section className="grain relative bg-ink pb-16 pt-32 md:pb-20 md:pt-40">
        <Container>
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-mute hover:text-ice"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All work
          </Link>

          <p className="mt-10 text-[0.8125rem] font-bold uppercase tracking-[0.03em] text-yellow">
            Built for {study.builtFor}
            <span className="ml-2 font-medium normal-case tracking-normal text-mute">
              · {kindLabel[study.kind]}
            </span>
          </p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2.75rem,6vw,5rem)]">
            {study.name}
            <span className="text-yellow">.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mint">{study.summary}</p>
          <p className="mt-4 max-w-2xl border-l-2 border-yellow pl-4 text-base text-ice">
            {study.highlight}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <span className="rounded-full bg-yellow px-3 py-1.5 text-[0.8125rem] font-bold text-ink">
              {study.feature}
            </span>
            {study.liveUrl && (
              <Button href={study.liveUrl} variant="text">
                {study.kind === "client" ? "Visit the live site" : "Open the live demo"}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Button>
            )}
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
              className="h-auto max-h-[80vh] w-full rounded-md border border-ice/10 bg-teal object-cover object-top"
            />
            <span className="sr-only">View larger</span>
          </button>
        </Container>
      </section>

      {/* Story on light */}
      <section className="on-light bg-ice py-20 text-ink md:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="space-y-12 lg:col-span-8">
              {sections.map((section, i) => (
                <div key={section.heading}>
                  <p className="font-body text-[0.8125rem] font-bold tracking-[0.05em] text-teal">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-1 text-[clamp(1.75rem,3vw,2.25rem)]">{section.heading}</h2>
                  {typeof section.text === "string" ? (
                    <p className="mt-4 text-lg leading-relaxed text-teal-ink">{section.text}</p>
                  ) : (
                    <ul className="mt-5 space-y-4">
                      {section.text.map((point) => (
                        <li
                          key={point.lead}
                          className="border-l-2 border-yellow pl-4 text-lg leading-relaxed text-teal-ink"
                        >
                          <b className="font-semibold text-ink">{point.lead}</b> {point.text}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {study.result && (
                <p className="font-display text-2xl font-bold tracking-tight">{study.result}</p>
              )}
              {study.quote && (
                <blockquote className="border-l-4 border-yellow pl-5 text-xl leading-snug">
                  “{study.quote.text}”
                  <footer className="mt-3 text-sm text-teal-ink">
                    {study.quote.name}, {study.quote.role}
                  </footer>
                </blockquote>
              )}
            </div>

            <aside className="space-y-8 lg:col-span-4">
              {[
                { title: "Good fit for", items: [study.goodFitFor] },
                { title: "What we did", items: study.services },
                { title: "Built with", items: study.stack },
              ].map((block) => (
                <div key={block.title}>
                  <h2 className="font-body text-[0.8125rem] font-bold uppercase tracking-[0.05em] text-teal">
                    {block.title}
                  </h2>
                  <ul className="mt-3 space-y-1 text-base text-teal-ink">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="flex flex-col items-start gap-3">
                {study.liveUrl && (
                  <Button href={study.liveUrl} variant="dark">
                    {study.kind === "client" ? "Visit the live site" : "Open the live demo"}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Button>
                )}
                {study.githubUrl && (
                  <Button href={study.githubUrl} variant="outlineDark" className="px-5 py-3 text-sm">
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
                  className={`h-auto w-full rounded-md border border-ink/10 bg-mint object-cover object-top ${
                    i === 0 ? "aspect-video" : "aspect-16/10"
                  }`}
                />
                <span className="sr-only">View larger</span>
              </button>
            ))}
          </div>

          {/* Turn interest into a conversation while it's warm */}
          <div className="on-dark mt-20 grid items-center gap-8 rounded-md bg-ink p-8 text-ice md:p-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-[clamp(2rem,3.6vw,3rem)]">
                Want a high-trust website{" "}
                <span className="light-word">built around how your customers decide?</span>
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-mint">
                A site like this is our{" "}
                <strong className="font-semibold text-ice">{pkg.name}</strong> package: from{" "}
                <strong className="font-semibold text-ice">{formatPrice(pkg[currency], currency)}</strong>,{" "}
                {pkg.timeline.toLowerCase()}. After launch, care plans from {carePlans[0][currency]} a
                month keep it looked after.
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 lg:items-end">
              {/* Nigerian visitors get WhatsApp first; everyone else gets the form, with WhatsApp and email under it */}
              <ContactAction
                message={whatsappMessages.project(study.name)}
                label="Book a free 15-min chat"
                packageSlug={pkg.slug}
                className="lg:items-end"
              />
              {currency === "ngn" && (
                <Button to={`/start-project?package=${pkg.slug}`} variant="text">
                  Or fill in the form
                </Button>
              )}
            </div>
          </div>

          {/* Next project */}
          <Link
            to={`/work/${next.slug}`}
            className="group mt-20 flex items-center justify-between gap-6 border-t border-ink/15 pt-10"
          >
            <span>
              <span className="block text-sm font-semibold text-teal-ink">Next project</span>
              <span className="mt-1 block font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight transition-colors group-hover:text-teal">
                {next.name}
              </span>
            </span>
            <ArrowRight
              size={32}
              aria-hidden="true"
              className="shrink-0 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </Container>
      </section>

      <ImageViewer images={images} index={viewing} onChange={setViewing} />
    </main>
  );
}
