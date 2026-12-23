import type { PackageSlug } from "../data/site";
import { site, whatsappLink } from "../data/site";
import { useCurrency } from "./currency";

// How people are asked to get in touch.
// Nigerian visitors: WhatsApp first. Everyone else: a call or the form first,
// with WhatsApp and email offered alongside.
export function useContact(message: string, packageSlug?: PackageSlug) {
  const currency = useCurrency();
  const whatsapp = whatsappLink(message);
  const email = `mailto:${site.email}?subject=${encodeURIComponent("New project enquiry")}`;
  const form = packageSlug ? `/start-project?package=${packageSlug}` : "/start-project";

  if (currency === "ngn") {
    return { whatsappFirst: true, whatsapp, email, primary: { href: whatsapp } } as const;
  }

  // Until there's a booking page, the honest first step is the form
  const primary = site.bookingUrl
    ? { href: site.bookingUrl, label: "Book a 15-min call" }
    : { to: form, label: "Start a project" };

  return { whatsappFirst: false, whatsapp, email, primary } as const;
}
