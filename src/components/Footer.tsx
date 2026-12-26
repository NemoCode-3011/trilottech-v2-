import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import { IoMailOutline, IoCalendarOutline } from "react-icons/io5";
import { Container } from "./Container";
import { CurrencyToggle } from "./CurrencyToggle";
import { Logo } from "./Logo";
import { site, whatsappLink, whatsappMessages } from "../data/site";

const linkClass = "text-mint transition-colors hover:text-ice";

const studioLinks = [
  { label: "Services", to: "/#services" },
  { label: "Work", to: "/#work" },
  { label: "How we work", to: "/#process" },
  { label: "Pricing", to: "/#pricing" },
  { label: "About", to: "/#about" },
  { label: "FAQs", to: "/#faq" },
];

const otherLinks = [
  { label: "Start a project", to: "/start-project" },
  { label: "Website add-ons", to: "/add-ons" },
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
];

// Only channels you actually post on. Remove any you stop using.
const socials = [
  { label: "Instagram", href: site.instagram, Icon: FaInstagram },
  { label: "TikTok", href: site.tiktok, Icon: FaTiktok },
  { label: "Facebook", href: site.facebook, Icon: FaFacebook },
];

function Heading({ children }: { children: string }) {
  return (
    <p className="mb-4 text-[0.8125rem] font-bold uppercase tracking-[0.05em] text-yellow">
      {children}
    </p>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-10">
        <div>
          <Link to="/" aria-label="Trilot home" className="inline-block">
            <Logo className="h-7 w-auto" />
          </Link>
          <p className="mt-5 max-w-[22em] text-[0.9375rem] leading-relaxed text-mute">
            Websites, online stores and custom software. Based in {site.location}, working with
            clients everywhere.
          </p>
        </div>

        <nav aria-label="Company">
          <Heading>Company</Heading>
          <ul className="space-y-2.5 text-[0.9375rem]">
            {studioLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <Heading>Contact</Heading>
          <ul className="space-y-2.5 text-[0.9375rem]">
            <li>
              <a
                href={whatsappLink(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} inline-flex items-center gap-2`}
              >
                <FaWhatsapp size={16} aria-hidden="true" focusable="false" />
                WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} inline-flex items-center gap-2`}
              >
                <IoCalendarOutline size={16} aria-hidden="true" focusable="false" />
                Book a 15-minute call
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={`${linkClass} inline-flex items-center gap-2`}>
                <IoMailOutline size={16} aria-hidden="true" focusable="false" />
                Email
              </a>
            </li>
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-flex items-center gap-2`}
                >
                  <Icon size={16} aria-hidden="true" focusable="false" />
                  {label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="More">
          <Heading>More</Heading>
          <ul className="space-y-2.5 text-[0.9375rem]">
            {otherLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <div className="border-t border-ice/10">
        <Container className="flex flex-col gap-4 py-6 text-[0.8125rem] text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span suppressHydrationWarning>{year}</span> Trilot Technologies
          </p>
          <p>Price agreed upfront · You own the code</p>
          {/* A second place to switch, for people who never reach the pricing */}
          <CurrencyToggle />
        </Container>
      </div>
    </footer>
  );
}
