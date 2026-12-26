import { site, whatsappLink } from "../data/site";
import { cn } from "../lib/cn";

type Props = {
  // The ready-written WhatsApp message
  message: string;
  // Light text for dark sections, dark text for the yellow one
  tone?: "onDark" | "onLight";
  className?: string;
};

// For people who'd rather talk than fill in a form. A call is never required.
export function OtherWays({ message, tone = "onDark", className }: Props) {
  const linkClass = cn(
    "font-semibold underline underline-offset-4",
    tone === "onDark" ? "text-ice hover:text-yellow" : "text-ink hover:opacity-70",
  );
  const newTab = <span className="sr-only"> (opens in a new tab)</span>;

  return (
    <p
      className={cn(
        "text-sm leading-relaxed",
        tone === "onDark" ? "text-mute" : "text-yellow-ink",
        className,
      )}
    >
      Prefer to talk?{" "}
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={linkClass}>
        Message us on WhatsApp
        {newTab}
      </a>
      ,{" "}
      <a href={`mailto:${site.email}`} className={linkClass}>
        email us
      </a>{" "}
      or{" "}
      <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
        book a 15-minute call
        {newTab}
      </a>
      .
    </p>
  );
}
