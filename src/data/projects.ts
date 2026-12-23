

import type { PackageSlug } from "./site";

export type Project = {
  slug: string;
  name: string;
  industry: string;
  label: string;
  problem: string;
  solution: string;
  cardImage: string;
  cardImageAlt: string;
  metric?: { label: string; value: string };
  summary: string;
  brief: string;
  approach: string;
  outcome: string;
  goodFitFor: string;
  service: "landing" | "redesign" | "software";
  services: string[];
  stack: string[];
  heroImage: string;
  gallery: string[];

  liveUrl?: string;
  githubUrl?: string;

  // How the work is labelled on the site. Only real paying work is "client".
  kind: "client" | "independent" | "concept";
  // Short "built for" label on the card, e.g. "Clinics & healthcare"
  builtFor: string;
  // One real feature of the site, shown as a tag. Never made-up customer activity.
  feature: string;
  // One line on the business problem the site solves, shown on the card
  highlight: string;
  // The package a similar site would fall under, for the price anchor
  packageSlug: PackageSlug;
  // Up to three short, true highlights shown on the featured card
  keyPoints?: string[];
  // A fuller case study. When set, it replaces the brief/approach/outcome sections.
  // A list becomes bullet points: each one a bold lead-in, then the sentence.
  story?: { heading: string; text: string | { lead: string; text: string }[] }[];
  // Client work only: one real result and a quote, once the client agrees to share them
  result?: string;
  quote?: { text: string; name: string; role: string };
};

// How each kind of work is labelled wherever it appears
// Demos are labelled as demos: they're real, working sites, but not paid client work
export const kindLabel: Record<Project["kind"], string> = {
  client: "Featured client work",
  independent: "Live demo",
  concept: "Interactive demo",
};

export const projects: Project[] = [
  {
    slug: "victory-medical-center",
    kind: "client",
    builtFor: "Clinics & healthcare",
    feature: "Call or WhatsApp in one tap",
    highlight: "Makes a brand-new hospital look established, with help one tap away at any hour.",
    // TODO: re-run PageSpeed (mobile) before publishing and keep this number honest
    keyPoints: [
      "99/100 mobile speed",
      "1-tap emergency & WhatsApp routing",
      "Built for urgent patient decisions",
    ],
    packageSlug: "growth",
    name: "The Victory Medical Center",
    industry: "Healthcare / Hospital",
    label: "Built for a hospital in Ilorin",
    problem:
      "A brand-new hospital has no track record online. Families choosing where to go need to trust it, and reach it fast, before they walk in.",
    solution:
      "Six pages led by real photos of the building, wards and equipment, with call and WhatsApp buttons on every page, so help is one tap away at any hour.",
    cardImage: "/work/victory.webp",
    cardImageAlt: "The Victory Medical Center website homepage",
    summary:
      "How we helped a new 24-hour hospital in Ilorin earn patient trust online, and made it one tap for an urgent mobile visitor to call or WhatsApp.",
    brief:
      "The Victory Medical Center opened in 2026. People choosing a hospital, often in a hurry and often for someone they love, need to see quickly that it is real, well equipped and open. The hospital also needed a site it would fully own, on free hosting, that any developer could look after once we hand it over.",
    approach:
      "Every page leads with the hospital's own photos, so visitors see the actual building, wards and equipment. Services are written in plain language. Calling or messaging is always one tap away, and the contact page sends either a ready-written WhatsApp message or an email, whichever the visitor prefers.",
    outcome:
      "Live, on free hosting, with simple documentation so any developer can look after it.",
    story: [
      {
        heading: "The challenge",
        text: "A newly opened 24-hour hospital needed to look as trustworthy and established as competitors that have been around for years. Many of its visitors arrive on a phone, in a hurry, and often worried about someone they love.",
      },
      {
        heading: "The psychology & UX decisions",
        text: [
          {
            lead: "Help comes first.",
            text: "Call and WhatsApp buttons sit at the top of every page, so a worried visitor never has to scroll or search to reach a person.",
          },
          {
            lead: "Answers in seconds.",
            text: "The hospital's services are listed in plain words on the first screen, so an anxious visitor can see straight away whether it can help.",
          },
          {
            lead: "Proof before promises.",
            text: "Real photos of the building, wards and equipment lead every page, and “Open 24/7” is shown upfront, so visitors see the hospital is real before they read a word.",
          },
          {
            lead: "One less step.",
            text: "The contact page writes the WhatsApp message for them, or sends an email, whichever they prefer.",
          },
        ],
      },
      {
        heading: "The technical build",
        text: "Custom-coded from scratch in React and TypeScript, with no page builder or plugins weighing it down. It scores 99/100 for mobile performance on Google PageSpeed, so it opens quickly even on a slow mobile connection. It runs on free hosting, and the code is documented so any developer can look after it.",
      },
      {
        heading: "The outcome",
        text: "A fast, credible front door that makes reaching the hospital simple at any hour of the day or night. The site is now live at thevictorymedicalcenter.com.",
      },
    ],
    goodFitFor: "Hospitals, clinics, pharmacies and other health services",
    service: "landing",
    services: [
      "Information architecture",
      "UX design",
      "Visual design",
      "Frontend development",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Cloudflare"],
    heroImage: "/assets/victory.webp",
    gallery: [
      "/assets/victory2.webp",
      "/assets/victory3.webp",
      "/assets/victory4.webp",
    ],
    liveUrl: "https://thevictorymedicalcenter.com",
    // result: "Patients now …", // TODO: one real result once the site has been live a few weeks
    // quote: { text: "…", name: "…", role: "…, Victory Medical Center" }, // TODO: with their permission
  },
  {
    slug: "go-big-or-go-home",
    kind: "independent",
    builtFor: "Online stores",
    feature: "Multi-currency checkout",
    highlight: "Includes part-compatibility checks and checkout in naira, dollars or pounds.",
    packageSlug: "commerce",
    name: "GO BIG OR GO HOME",
    industry: "Gaming / E-commerce",
    label: "Live demo",
    problem:
      "Online shoppers give up when prices are in the wrong currency, parts don't fit together, or they can't tell what's happening with their order.",
    solution:
      "A complete store: prices in naira, dollars or pounds, a setup builder that checks parts work together, Paystack checkout, and an admin panel to run it all.",
    cardImage: "/work/gbgh.webp",
    cardImageAlt: "GO BIG OR GO HOME gaming store homepage",
    summary:
      "A full online store with multi-currency prices, Paystack checkout and a setup builder that checks parts work together.",
    brief:
      "An independent build to prove we can deliver a complete online store end to end: product catalogue, accounts, cart, checkout, payments, refunds, and the admin tools a shop needs to run day to day.",
    approach:
      "Shoppers see prices in their own currency, keep their cart on any device, and can plan a full setup part by part, with live compatibility checks and AI suggestions. Behind the scenes, staff manage products, stock, orders and promotional campaigns from their own admin panel. Built with React and TypeScript on the front, and a Node.js and Express API with PostgreSQL and Redis behind it.",
    outcome:
      "Live and fully working. Payments run in Paystack test mode, so you can go through the whole checkout yourself without being charged.",
    goodFitFor: "Online shops, retailers and brands selling products online",
    service: "software",
    services: [
      "Product design",
      "UX design",
      "Frontend development",
      "Backend development",
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "Paystack",
    ],
    heroImage: "/assets/gbgh.webp",
    gallery: ["/assets/gbgh2.webp", "/assets/gbgh3.webp", "/assets/gbgh4.webp"],
    liveUrl: "https://gobigorgohome-eight.vercel.app",
    githubUrl: "https://github.com/NemoCode-3011/go-big-or-go-home",
  },
  {
    slug: "de-prime-barbers",
    kind: "concept",
    builtFor: "Salons & barbers",
    feature: "WhatsApp booking",
    highlight: "Puts every price in plain view and turns phone visitors into bookings in one tap.",
    packageSlug: "launchpad",
    name: "De Prime Barbers",
    industry: "Grooming / Local business",
    label: "Interactive demo",
    problem:
      "On a phone, customers want two answers: what does it cost, and when can I come in? Every extra step between those answers loses a booking.",
    solution:
      "One fast page with every service and price in plain view, and a button that opens WhatsApp with the booking message already written.",
    cardImage: "/work/depp.webp",
    cardImageAlt: "De Prime Barbers website homepage",
    metric: { label: "Lighthouse performance", value: "90 / 100" },
    summary:
      "A one-page barbershop website concept that turns phone visitors into WhatsApp bookings.",
    brief:
      "A concept for a family-run barbershop: a website with the shop's personality that also works like a front desk. Show the services, show the prices, and get people booked without the back-and-forth.",
    approach:
      "Bold contrast and confident type give the shop its character, while the page follows the order a customer thinks in: what they offer, what it costs, where they are, book now. The booking button writes the WhatsApp message for the customer, so booking takes one tap and the barber gets every request in the app they already use.",
    outcome:
      "A live concept showing how a barbershop can go from a customer finding the shop to a booking request in a few taps.",
    goodFitFor: "Barbers, salons, spas and other appointment-based businesses",
    service: "landing",
    services: [
      "Brand expression",
      "UX design",
      "UI design",
      "Frontend development",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS"],
    heroImage: "/assets/depp.webp",
    gallery: [
      "/assets/deprime2.webp",
      "/assets/deprime4.webp",
      "/assets/deprime3.webp",
    ],
    liveUrl: "https://de-prime-barbers.vercel.app/",
    githubUrl: "https://github.com/NemoCode-3011/de-prime-barbers",
  },
  {
    slug: "knost-and-co",
    kind: "concept",
    builtFor: "Construction & property",
    feature: "Project showcase",
    highlight: "Shows what the firm can do at a glance, so visitors trust it before they scroll away.",
    packageSlug: "launchpad",
    name: "Knost & Co.",
    industry: "Construction",
    label: "Interactive demo",
    problem:
      "Construction clients hire firms they trust. Most firm websites hide what they can do under long blocks of text, so visitors leave before that trust is built.",
    solution:
      "A landing page that shows capabilities at a glance, walks through the process and past projects in one clear scroll, and ends with a direct way to start a conversation.",
    cardImage: "/work/knost.webp",
    cardImageAlt: "Knost & Co. construction website homepage",
    metric: { label: "Lighthouse performance", value: "89 / 100" },
    summary:
      "A construction company website concept built to show capability fast and win trust.",
    brief:
      "A concept for a civil engineering firm. The goal was to make the firm's expertise feel real within seconds, without the generic look most construction websites share.",
    approach:
      "Clear structure, confident type and a strict order: what the firm does, how it works, what it has built, how to get in touch. Each section answers the next question a serious client would ask.",
    outcome:
      "A concept showing how a construction firm can look established online and give serious clients a clear next step.",
    goodFitFor: "Construction, engineering, architecture and property firms",
    service: "landing",
    services: [
      "Content structure",
      "UX direction",
      "Visual design",
      "Frontend development",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS"],
    heroImage: "/assets/knost.webp",
    gallery: ["/assets/knost2.webp", "/assets/knost3.webp", "/assets/knost4.webp"],
    liveUrl: "https://knost-and-co.vercel.app/",
    githubUrl: "https://github.com/NemoCode-3011/knost-and-co",
  },
  {
    slug: "orita",
    kind: "concept",
    builtFor: "Restaurants & hospitality",
    feature: "Reservation button",
    highlight: "Sells the atmosphere first, with the reservation button never more than a tap away.",
    packageSlug: "growth",
    name: "Orita",
    industry: "Fine dining / Hospitality",
    label: "Interactive demo",
    problem:
      "People choose a restaurant on feeling. Sites that open with a menu file and opening hours lose the mood that makes someone book a table.",
    solution:
      "An image-led site that sets the atmosphere first, with the menu, details and reservation button never more than a tap away.",
    cardImage: "/work/orita.webp",
    cardImageAlt: "Orita fine dining website homepage",
    summary:
      "A fine-dining website concept that sells the experience first, then makes booking simple.",
    brief:
      "A concept for a fine-dining restaurant. The site needed to make guests feel the evening before they arrive, while keeping the practical details, like the menu, location and booking, easy to find.",
    approach:
      "Large photography and an editorial layout set the pace of an evening out. Navigation stays simple and the reservation button stays within reach, so the atmosphere never gets in the way of booking.",
    outcome:
      "A concept showing how a restaurant can sell the experience and still make booking a table quick.",
    goodFitFor: "Restaurants, lounges, hotels and event venues",
    service: "landing",
    services: [
      "Strategy",
      "UX direction",
      "Visual design",
      "Frontend development",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS"],
    heroImage: "/assets/orita.webp",
    gallery: ["/assets/orita2.webp", "/assets/orita3.webp", "/assets/orita4.webp"],
    githubUrl: "https://github.com/NemoCode-3011/Orita-fine-dining",
  },
];

export function getProjectBySlug(slug: string | undefined) {
  return projects.find((project) => project.slug === slug);
}