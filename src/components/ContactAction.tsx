import { Link } from "react-router-dom";
import { Button } from "./Button";
import type { PackageSlug } from "../data/site";
import { useContact } from "../lib/contact";
import { cn } from "../lib/cn";

type Props = {
  // The ready-written WhatsApp message
  message: string;
  // The WhatsApp button's wording for naira visitors, e.g. "Chat on WhatsApp"
  whatsappLabel?: string;
  // The call button's wording for dollar visitors
  callLabel?: string;
  // One wording for everyone, whichever way the button leads
  label?: string;
  // Pre-selects a package when someone uses the form instead
  packageSlug?: PackageSlug;
  variant?: "primary" | "dark";
  // Light text for dark sections, dark text for the yellow one
  tone?: "onDark" | "onLight";
  className?: string;
  buttonClassName?: string;
};

// The main "get in touch" action, with the other ways in written underneath.
// Naira: WhatsApp, then "Or schedule a 15-min call".
// Dollars: the 15-min call (opens Cal.com in a new tab), then WhatsApp or the quick form.
export function ContactAction({
  message,
  whatsappLabel = "Message me on WhatsApp",
  callLabel = "Book a 15-min call",
  label,
  packageSlug,
  variant = "primary",
  tone = "onDark",
  className,
  buttonClassName,
}: Props) {
  const contact = useContact(message, packageSlug);
  const linkClass = cn(
    "font-semibold underline underline-offset-4",
    tone === "onDark" ? "text-ice hover:text-yellow" : "text-ink hover:opacity-70",
  );
  const noteClass = cn("text-sm", tone === "onDark" ? "text-mute" : "text-yellow-ink");
  const newTab = <span className="sr-only"> (opens in a new tab)</span>;

  if (contact.whatsappFirst) {
    return (
      <div className={cn("flex flex-col items-start gap-3", className)}>
        <Button href={contact.whatsapp} variant={variant} className={buttonClassName}>
          {label ?? whatsappLabel} &rarr;
        </Button>
        <p className={noteClass}>
          Or{" "}
          <a href={contact.booking} target="_blank" rel="noopener noreferrer" className={linkClass}>
            schedule a 15-min call
            {newTab}
          </a>
        </p>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col items-start gap-3", className)}>
      <Button href={contact.booking} variant={variant} className={buttonClassName}>
        {label ?? callLabel} &rarr;
      </Button>
      <p className={noteClass}>
        Or reach us on{" "}
        <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
          WhatsApp
          {newTab}
        </a>{" "}
        or use the{" "}
        <Link to={contact.form} className={linkClass}>
          quick enquiry form
        </Link>
        .
      </p>
    </div>
  );
}
