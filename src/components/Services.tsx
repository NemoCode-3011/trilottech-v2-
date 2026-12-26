import { Link } from "react-router-dom";
import { Container } from "./Container";
import { LiveLine } from "./LiveLine";
import { services } from "../data/site";
import { useInView } from "../lib/useInView";

// One wave joins the two services. Its high points line up with the dot above each one.
const joinPath = "M9 9 C 150 44, 420 -18, 700 9 C 900 34, 1120 -10, 1240 9";

export function Services() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="on-light bg-ice py-20 text-ink md:py-28"
    >
      <Container>
        <div className="grid items-end gap-5 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.04em] text-teal">
              01 · Services
            </p>
            <h2 id="services-heading" className="text-[clamp(2.25rem,4.6vw,4.25rem)]">
              What we build
            </h2>
          </div>
          <p className="text-[1.0625rem] leading-relaxed text-teal-ink">
            A website for your customers, software for running your business, or both.
          </p>
        </div>

        <div ref={ref} className="relative mt-12 md:mt-16">
          <LiveLine
            d={joinPath}
            viewBox="0 0 1312 60"
            preserveAspectRatio="none"
            drawn={inView}
            duration={2.2}
            className="absolute inset-x-0 top-0 hidden h-[60px] w-full text-teal lg:block"
          />

          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20 lg:pt-[64px]">
            {services.map((service) => (
              <div key={service.name} className="relative flex flex-col">
                {/* A logo dot, sitting on the line on big screens */}
                <span
                  aria-hidden="true"
                  className="mb-4 block size-[18px] rounded-full border-2 border-teal bg-yellow lg:absolute lg:-top-[64px] lg:mb-0"
                />
                <h3 className="text-[clamp(1.75rem,3vw,2.5rem)]">{service.name}</h3>
                <p className="mt-4 max-w-[34em] text-[1.0625rem] leading-relaxed text-teal-ink">
                  {service.intro}
                </p>

                <ul className="mt-6 border-t border-ink/15">
                  {service.items.map((item) => (
                    <li
                      key={item.name}
                      className="grid gap-x-6 gap-y-0.5 border-b border-ink/15 py-3 sm:grid-cols-[0.8fr_1fr]"
                    >
                      <b className="font-display text-lg font-bold leading-snug tracking-tight">
                        {item.name}
                        <span className="sr-only">:</span>
                      </b>
                      <span className="text-[0.9375rem] leading-relaxed text-teal-ink">{item.text}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-[0.9375rem] text-teal-ink lg:mt-auto lg:pt-6">
                  <b className="text-ink">{service.price}</b>{" "}
                  <Link
                    to={service.link.to}
                    className="inline-block font-bold text-ink underline underline-offset-4 hover:text-teal"
                  >
                    {service.link.label}
                  </Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
