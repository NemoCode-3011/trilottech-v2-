import { Button } from "./Button";
import type { PackageSlug } from "../data/site";
import { useContact } from "../lib/contact";
import { cn } from "../lib/cn";

type Props = {
  // The ready-written WhatsApp message
  message: string;
  // The WhatsApp button's wording for Nigerian visitors, e.g. "Chat on WhatsApp"
  whatsappLabel?: string;
  // One wording for everyone, whichever way the button leads
  label?: string;
  // Pre-selects a package in the form for international visitors
  packageSlug?: PackageSlug;
  variant?: "primary" | "dark";
  // Light text for dark sections, dark text for the yellow one
  tone?: "onDark" | "onLight";
  className?: string;
  buttonClassName?: string;
};

// The main "get in touch" action. Shows WhatsApp to Nigerian visitors, and a call or
// the form to everyone else, with WhatsApp and email as quieter options underneath.
export function ContactAction({
  message,
  whatsappLabel = "Message me on WhatsApp",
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

  if (contact.whatsappFirst) {
    return (
      <Button href={contact.whatsapp} variant={variant} className={cn(className, buttonClassName)}>
        {label ?? whatsappLabel} &rarr;
      </Button>
    );
  }

  return (
    <div className={cn("flex flex-col items-start gap-3", className)}>
      <Button
        to={"to" in contact.primary ? contact.primary.to : undefined}
        href={"href" in contact.primary ? contact.primary.href : undefined}
        variant={variant}
        className={buttonClassName}
      >
        {label ?? contact.primary.label} &rarr;
      </Button>
      <p className={cn("text-sm", tone === "onDark" ? "text-mute" : "text-yellow-ink")}>
        Or reach us on{" "}
        <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
          WhatsApp<span className="sr-only"> (opens in a new tab)</span>
        </a>{" "}
        or by{" "}
        <a href={contact.email} className={linkClass}>
          email
        </a>
        .
      </p>
    </div>
  );
}
