import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Container } from "./Container";
import { Button } from "./Button";
import { Logo } from "./Logo";
import { FoundingStrip } from "./FoundingStrip";
import { navLinks } from "../data/site";
import { cn } from "../lib/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  // How many logo dots are filled: one at the top, all three by the end of the page
  const [dots, setDots] = useState(1);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      setDots(1 + Math.min(2, Math.floor(progress * 3)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const behind = document.querySelectorAll("main, footer");
    behind.forEach((el) => el.setAttribute("inert", ""));
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    const button = menuButtonRef.current;
    return () => {
      behind.forEach((el) => el.removeAttribute("inert"));
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-base focus:bg-yellow focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50">
        <FoundingStrip hidden={scrolled || open} />

        <div
          className={cn(
            "border-b transition-colors duration-200",
            scrolled || open
              ? "border-ice/10 bg-ink/95 backdrop-blur"
              : "border-transparent bg-transparent",
          )}
        >
          <Container className="flex h-16 items-center justify-between md:h-20">
            <Link to="/" aria-label="Trilot home" onClick={() => setOpen(false)}>
              <Logo filled={open ? 3 : dots} className="h-6 w-auto md:h-7" />
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-[0.9375rem] font-medium text-mute transition-colors hover:text-ice"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <Button to="/start-project" className="hidden px-5 py-2.5 md:inline-flex">
              Start a project
            </Button>

            <div className="flex items-center gap-2 md:hidden">
              {/* On phones the button joins the header once the hero's own button starts to scroll away */}
              {scrolled && !open && (
                <Button to="/start-project" className="px-4 py-2.5 text-sm leading-tight">
                  Start a project
                </Button>
              )}
              <button
                type="button"
                className="inline-flex size-10 items-center justify-center rounded-base text-ice transition-colors hover:bg-ice/10"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                ref={menuButtonRef}
                onClick={() => setOpen((o) => !o)}
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </Container>
        </div>

        {open && (
          <div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-ink md:hidden"
          >
            <Container className="flex flex-col py-8">
              <nav aria-label="Mobile" className="flex flex-col">
                {navLinks.map((link, index) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    ref={index === 0 ? firstLinkRef : undefined}
                    onClick={() => setOpen(false)}
                    className="border-b border-ice/10 py-4 font-display text-3xl font-bold tracking-tight"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <Button
                to="/start-project"
                className="mt-8 w-full py-4"
                onClick={() => setOpen(false)}
              >
                Start a project &rarr;
              </Button>
            </Container>
          </div>
        )}
      </header>
    </>
  );
}
