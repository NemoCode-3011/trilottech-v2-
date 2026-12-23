import type { PackageSlug } from "../data/site";
import { site, whatsappLink } from "../data/site";
import { useCurrency } from "./currency";

// How people are asked to get in touch.
// Naira visitors: WhatsApp first, with "Or schedule a 15-min call" underneath.
// Dollar visitors: the 15-min call first, with WhatsApp and the quick form underneath.
export function useContact(message: string, packageSlug?: PackageSlug) {
  const currency = useCurrency();

  return {
    whatsappFirst: currency === "ngn",
    whatsapp: whatsappLink(message),
    booking: site.bookingUrl,
    form: packageSlug ? `/start-project?package=${packageSlug}` : "/start-project",
  };
}

// For the single buttons in the navbar and hero: the call for dollar visitors, the form otherwise
export function usePrimaryCta() {
  const currency = useCurrency();
  return currency === "usd"
    ? { href: site.bookingUrl, label: "Book a 15-min call" }
    : { to: "/start-project", label: "Start a project" };
}
