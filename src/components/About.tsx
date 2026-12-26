import { Container } from "./Container";
import { founder } from "../data/site";

// Each reason answers a worry people have about hiring a one-person studio
const reasons = [
  {
    title: "No middlemen",
    text: "Message me directly and get an answer from the person doing the work.",
  },
  {
    title: "Built around people",
    text: "Every screen is planned around the people who will use it.",
  },
  {
    title: "You're never stuck",
    text: "You own the code, and it's documented so any developer can pick it up.",
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="grain relative bg-ink py-20 md:py-32"
    >
      <Container className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.2fr] lg:gap-24">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <img
            src={founder.photo}
            alt={`${founder.name}, founder of Trilot`}
            width={800}
            height={1000}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-md bg-teal object-cover"
          />
          <span className="absolute bottom-4 left-4 rounded-full bg-yellow px-3 py-1.5 text-[0.8125rem] font-bold text-ink">
            Ibadan, Nigeria · working worldwide
          </span>
        </div>

        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.04em] text-yellow">
            05 · About
          </p>
          <h2 id="about-heading" className="text-[clamp(2.25rem,4.6vw,4rem)]">
            You'll work with me, <span className="light-word">directly.</span>
          </h2>
          <p className="mt-6 max-w-[34em] text-lg leading-relaxed text-mint">
            I'm Temilade, the founder of Trilot. I studied sociology before I learned to code,
            so I build around{" "}
            <strong className="font-semibold text-ice">how people actually think and decide</strong>,
            not just how the screen looks. Trilot is small on purpose: the person you talk to is
            the person building your project.
          </p>

          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {reasons.map((r) => (
              <li key={r.title} className="border-t-2 border-yellow pt-3 text-sm leading-relaxed text-mint">
                <b className="mb-1.5 block font-display text-lg font-bold leading-tight text-ice">
                  {r.title}
                  {/* Hidden colon so screen readers and copied text read "Title: sentence" */}
                  <span className="sr-only">:</span>
                </b>{" "}
                {r.text}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <p className="font-display text-xl font-bold">{founder.name}</p>
            <p className="text-sm text-mute">Founder, Trilot Technologies</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
