import type { Localized } from "../lib/currency";

export const site = {
  name: "Trilot Technologies",
  shortName: "Trilot",
  email: "hello@trilottechnologies.com",
  whatsapp: "2348149798764",
  location: "Ibadan, Nigeria",
  // Every canonical link, share card and schema entry is built from this one address
  url: "https://trilottechnologies.com",
  // The free 15-minute discovery call. Dollar visitors get it as the main button;
  // naira visitors get WhatsApp first, with this offered underneath.
  bookingUrl: "https://cal.com/trilot-technologies-yiphv6/15-minute-website-discovery",
  instagram: "https://www.instagram.com/trilottechnologies_/",
  tiktok: "https://www.tiktok.com/@trilottechnologies_",
  facebook: "https://www.facebook.com/share/19sNBrH547/",
};

export const founder = {
  name: "Temilade Adeniyi",
  role: "Founder and full-stack developer",
  photo: "/assets/temilade.webp",
  linkedin: "https://www.linkedin.com/in/temilade-adeniyi-vivian",
  website: "https://adeniyitemilade-nine.vercel.app/",
};

// Tells Google who we are: the business (logo, contact) and the site name to show in results
export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: site.shortName,
      alternateName: site.name,
      url: `${site.url}/`,
    },
    {
      // "Organization" rather than a local business type, because we work with clients remotely
      "@type": "Organization",
      name: site.name,
      alternateName: site.shortName,
      url: `${site.url}/`,
      logo: `${site.url}/trilot.png`,
      description:
        "Trilot designs and builds fast, custom websites for growing businesses, with a fixed price agreed upfront. Based in Ibadan, Nigeria, working with clients everywhere.",
      email: site.email,
      telephone: `+${site.whatsapp}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ibadan",
        addressCountry: "NG",
      },
      areaServed: ["Nigeria", "Worldwide"],
      founder: {
        "@type": "Person",
        name: founder.name,
        url: founder.website,
        sameAs: [founder.linkedin],
      },
      sameAs: [site.instagram, site.tiktok, site.facebook],
    },
  ],
};

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Packages", href: "/#packages" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
];

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

/* ---------------------------------------------------------------------------
   Offer: packages, founding offer, promises, add-ons, care plans
   Prices are "from" amounts. The written quote is what a client actually pays.
--------------------------------------------------------------------------- */

// Update spotsLeft by hand as founding clients sign. At 0 the strip and tags disappear.
export const foundingOffer = {
  totalSpots: 3,
  spotsLeft: 2, // TODO: confirm the real number before launch
  discount: 0.2,
};

export type PackageSlug = "launchpad" | "growth" | "commerce";

export type Package = {
  slug: PackageSlug;
  name: string;
  forWho: string;
  result: string;
  includes: Localized[];
  ngn: number;
  usd: number;
  // Founding prices are rounded, so they're written out rather than worked out
  foundingNgn: number;
  foundingUsd: number;
  timeline: string;
  recommended?: boolean;
};

export const packages: Package[] = [
  {
    slug: "launchpad",
    name: "Launchpad",
    forWho: "For getting online properly for the first time.",
    result: "Customers can find you and message you.",
    includes: ["Up to 3 pages", "WhatsApp button", "Google-ready"],
    ngn: 200_000,
    usd: 750,
    foundingNgn: 160_000,
    foundingUsd: 600,
    timeline: "About 2 weeks",
  },
  {
    slug: "growth",
    name: "Growth Site",
    forWho: "For bringing in customers every week.",
    result: "Customers find you, trust you and book or enquire.",
    includes: [
      "Up to 8 pages",
      "Booking and enquiry forms",
      "Google Business setup",
      "Edit it yourself",
    ],
    ngn: 550_000,
    usd: 1_500,
    foundingNgn: 440_000,
    foundingUsd: 1_200,
    timeline: "About 3–4 weeks",
    recommended: true,
  },
  {
    slug: "commerce",
    name: "Commerce",
    forWho: "For selling online or running your business on the web.",
    result: "Customers buy and pay on your site, day or night.",
    includes: [
      "Online store or web app",
      { ngn: "Paystack payments", usd: "Stripe & online payments" },
      "Customer accounts",
      "Admin dashboard",
    ],
    ngn: 1_000_000,
    usd: 3_000,
    foundingNgn: 800_000,
    foundingUsd: 2_400,
    timeline: "About 6–8 weeks",
  },
];

export const getPackage = (slug: PackageSlug) =>
  packages.find((p) => p.slug === slug)!;

// TODO: confirm the real yearly domain and hosting cost
export const yearlyCosts = {
  ngn: "about ₦15,000–₦25,000 a year",
  usd: "about $15–$25 a year",
};

export const promises: { title: string; text: Localized }[] = [
  {
    title: "You approve the design",
    text: "before we write a line of code.",
  },
  {
    title: "Two design rounds",
    text: "and one round of fixes included in every package.",
  },
  {
    title: "You own it.",
    text: "Your site, your code, your domain.",
  },
  {
    title: "No hidden costs.",
    text: {
      ngn: `Domain and hosting: ${yearlyCosts.ngn}, paid by you. We set it all up.`,
      usd: `Domain and hosting: ${yearlyCosts.usd}, paid by you. We set it all up.`,
    },
  },
];

// Payment milestones, shown under the packages
export const paymentTerms: { label: Localized; text: string }[] = [
  { label: { ngn: "Under ₦1M:", usd: "Under $2,000:" }, text: "50% to start, 50% at launch" },
  { label: { ngn: "₦1M and up:", usd: "$2,000 and up:" }, text: "50% · 30% · 20%" },
  { label: "Quotes", text: "are valid for 14 days" },
];

// Dollar prices are set for the international market, not converted from naira

export type AddOn = {
  name: string;
  description: string;
  ngn: string;
  usd: string;
  // A short outcome line. Add-ons with one are shown under the packages on the homepage.
  highlight?: string;
};

export const addOns: AddOn[] = [
  {
    name: "Enquiry inbox",
    highlight: "Never miss an enquiry.",
    description: "Every form and WhatsApp enquiry lands in one place, so none get lost.",
    ngn: "₦150,000",
    usd: "$350",
  },
  {
    name: "Smart enquiry inbox",
    description: "The inbox, plus automatic sorting, reminders and follow-up messages.",
    ngn: "₦300,000",
    // TODO: confirm. Set at twice the enquiry inbox, as it is in naira
    usd: "$700",
  },
  {
    name: "CRM setup",
    highlight: "Know every customer.",
    description: "See who bought, when, and who to follow up with, set up around how you sell.",
    ngn: "₦200,000",
    usd: "$450",
  },
  {
    name: "Business dashboard",
    highlight: "See your business at a glance.",
    description: "Sales, bookings and enquiries in one live view, so you know what's working.",
    // TODO: confirm this price
    ngn: "from ₦350,000",
    usd: "from $750",
  },
  {
    name: "Website AI assistant",
    highlight: "Answer customers at 2 am.",
    description: "Replies to customer questions on your site day and night, in your words.",
    ngn: "from ₦400,000 + ₦40,000/month",
    usd: "from $850 + $85/month",
  },
  {
    name: "Custom CRM",
    description: "A system built from scratch around your exact workflow.",
    ngn: "from ₦1,800,000",
    usd: "from $4,500",
  },
];

export const carePlans = [
  {
    name: "Essential Care",
    includes: "Hosting checks, updates, backups and small fixes",
    ngn: "₦30,000",
    usd: "$100",
  },
  {
    name: "Growth Care",
    includes: "Everything in Essential, plus monthly changes and a short report",
    ngn: "₦75,000",
    usd: "$175",
  },
];

/* ---------------------------------------------------------------------------
   How it works: a week-by-week track
--------------------------------------------------------------------------- */

export const processTrack = [
  {
    when: "Day 1 · Free",
    title: "A 15-minute chat",
    text: "On WhatsApp or a call. We learn your business, your customers and your goals, then send a fixed quote.",
    you: "tell us about your business.",
    pay: "nothing.",
    chip: "Quote sent ✓",
  },
  {
    when: "Week 1",
    title: "Design you approve",
    text: "We design your homepage first. You get two rounds of changes, then you sign it off and we build.",
    you: "send logo, photos and details.",
    pay: "50% to start.",
    chip: "Design signed off ✓",
  },
  {
    when: "Weeks 2–3",
    title: "We build it",
    text: "Custom-coded, fast and tested on real phones. You get a private link to watch it come together.",
    you: "review the preview. One round of fixes included; new ideas get a quick quote.",
    chip: "Preview link shared ✓",
  },
  {
    when: "Week 4",
    title: "Launch, then support",
    text: "We put it live and connect Google and WhatsApp. Update it yourself, or let us handle it for you on a care plan.",
    you: "share it.",
    pay: "the other 50%.",
    chip: "You're live ✓",
  },
];

/* ---------------------------------------------------------------------------
   FAQ, grouped by the worry behind each question
--------------------------------------------------------------------------- */

export const faqGroups: {
  group: string;
  items: { question: string; answer: Localized }[];
}[] = [
  {
    group: "Money",
    items: [
      {
        question: "How much will it really cost?",
        answer: {
          ngn: "The price we agree is the price you pay. Packages start at ₦200,000, and you get a fixed quote after a free 15-minute chat. Anything extra is quoted before we do it, never after.",
          usd: "The price we agree is the price you pay. Packages start at $750, and you get a fixed quote after a free 15-minute call. Anything extra is quoted before we do it, never after.",
        },
      },
      {
        question: "Do I have to pay everything upfront?",
        answer: {
          ngn: "No. Under ₦1M it's 50% to start and 50% at launch. From ₦1M up it's 50%, 30% when the design is signed off, and 20% at launch.",
          usd: "No. Under $2,000 it's 50% to start and 50% at launch. From $2,000 up it's 50%, 30% when the design is signed off, and 20% at launch.",
        },
      },
      {
        question: "Are there any yearly costs?",
        answer: {
          ngn: `Only your domain and hosting, ${yearlyCosts.ngn}, paid directly by you so they're always in your name. Care plans are optional.`,
          usd: `Only your domain and hosting, ${yearlyCosts.usd}, paid directly by you so they're always in your name. Care plans are optional.`,
        },
      },
    ],
  },
  {
    group: "Time & process",
    items: [
      {
        question: "How long does it take?",
        answer:
          "About 2 weeks for a Launchpad, 3–4 weeks for a Growth Site and 6–8 weeks for Commerce. The clock starts once we have your content.",
      },
      {
        question: "What do I need to give you?",
        answer:
          "Your logo, photos and the details of your business. No logo or photos yet? We'll tell you exactly what to get, or help you with it.",
      },
      {
        question: "I already have a website. Can you rebuild it?",
        answer:
          "Yes. We rebuild it from scratch on the package that fits. We move your content and photos over, keep your domain and email working, and redirect your old pages so you don't lose your place on Google. We don't patch existing WordPress or Wix sites.",
      },
      {
        question: "Do you use AI to build websites?",
        answer:
          "We use AI tools to work faster, like any modern studio. Every design and every line of code is checked and finished by a person, and your business information is never put into public AI tools without your say-so.",
      },
    ],
  },
  {
    group: "After launch",
    items: [
      {
        question: "Do I own my website?",
        answer:
          "Yes. Your domain, your site and your code are yours once the final payment is made.",
      },
      {
        question: "Can I update it myself?",
        answer: {
          ngn: "Yes, we'll show you how. Or let us handle updates for you on a care plan, from ₦30,000 a month.",
          usd: "Yes, we'll show you how. Or let us handle updates for you on a care plan, from $100 a month.",
        },
      },
      {
        question: "What if you're not available one day?",
        answer:
          "Your site is documented and built with standard tools, so any developer can pick it up. You're never locked in to us.",
      },
    ],
  },
];

/* ---------------------------------------------------------------------------
   Ready-written WhatsApp messages, so every button starts the chat for them
--------------------------------------------------------------------------- */

export const whatsappMessages = {
  general: "Hi Trilot, I'd like a website for my business.",
  question: "Hi Trilot, I have a question about getting a website.",
  package: (name: string) =>
    `Hi Trilot, I'm interested in the ${name} package. Can we talk?`,
  project: (name: string) =>
    `Hi Trilot, I saw ${name} on your site. I'd like something like it for my business.`,
  notSure: "Hi Trilot, I'm not sure which package fits my business. Can you help me choose?",
};