import { useSyncExternalStore } from "react";
import type { Currency } from "./money";

// Which currency (and which version of the copy) a visitor sees.
// Visitors in Nigeria get naira, everyone else gets dollars, and anyone can switch.
// The choice is shared by every section and remembered on this device.

const STORAGE_KEY = "trilot-currency";

let chosen: Currency | null = null;
let detected: Currency | null = null;
const listeners = new Set<() => void>();

// Best guess from the browser, no IP lookup needed
function detect(): Currency {
  if (detected) return detected;
  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
    const nigerianLocale = languages.some((l) => /-NG$/i.test(l));
    // Africa/Lagos is also the time zone for a few French-speaking neighbours, so they get dollars
    const french = languages[0]?.toLowerCase().startsWith("fr");
    detected = nigerianLocale || (timeZone === "Africa/Lagos" && !french) ? "ngn" : "usd";
  } catch {
    detected = "usd";
  }
  return detected;
}

function read(): Currency {
  if (chosen) return chosen;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ngn" || saved === "usd") {
      chosen = saved;
      return saved;
    }
  } catch {
    // Private browsing can block storage; the guess still works
  }
  return detect();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setCurrency(currency: Currency) {
  chosen = currency;
  try {
    localStorage.setItem(STORAGE_KEY, currency);
  } catch {
    // Fine to forget it next visit
  }
  listeners.forEach((l) => l());
}

// The page is pre-rendered in dollars, then switches to naira in Nigerian browsers
export function useCurrency(): Currency {
  return useSyncExternalStore(subscribe, read, () => "usd");
}

// Copy that changes with the currency: a plain string, or one version for each
export type Localized = string | { ngn: string; usd: string };

export function local(value: Localized, currency: Currency) {
  return typeof value === "string" ? value : value[currency];
}
