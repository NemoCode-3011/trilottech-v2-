import type { Localized } from "../lib/currency";

export const site = {
  name: "Trilot Technologies",
  shortName: "Trilot",
  email: "hello@trilottechnologies.com",
  whatsapp: "2348149798764",
  location: "Ibadan, Nigeria",
  // Every canonical link, share card and schema entry is built from this one address
  url: "https://trilottechnologies.com",
  // The free 15-minute call. Always optional: the enquiry form comes first for everyone.
  bookingUrl:
    "https://cal.com/trilot-technologies-yiphv6/15-minute-website-discovery",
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
        "Trilot designs and builds business websites, online stores and custom software. Based in Ibadan, Nigeria, working with clients everywhere.",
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
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/#about" },
];

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

/* ---------------------------------------------------------------------------
   Services: what we build, in plain words
--------------------------------------------------------------------------- */

export const services = [
  {
    name: "Web Design & Development",
    intro:
      "For when customers need to find you, understand what you offer, and contact you or buy from you.",
    items: [
      {
        name: "Business websites",
        text: "Your services, location and contact details in one clear place.",
      },
      {
        name: "Landing pages",
        text: "One page for one product, event or campaign.",
      },
      {
        name: "E-commerce and online stores",
        text: "Customers browse, order and pay online. You manage products and orders from an admin area.",
      },
      {
        name: "Website rebuilds",
        text: "Your current site redesigned and rebuilt, keeping your domain and content.",
      },
    ],
    price: "Fixed-price packages.",
    link: { label: "See website pricing", to: "/#pricing" },
  },
  {
    name: "Custom Software & Application Development",
    intro:
      "For when spreadsheets, paper or separate apps are slowing your work down.",
    items: [
      {
        name: "Web applications",
        text: "Tools your team or customers use in a browser, with nothing to install.",
      },
      {
        name: "Business management systems",
        text: "Orders, stock or bookings kept in one place.",
      },
      {
        name: "Custom CRM systems",
        text: "Designed around how your business manages customers, leads, sales and follow-ups.",
      },
      {
        name: "Customer portals",
        text: "Customers sign in to see their own orders, requests or documents.",
      },
      {
        name: "Custom platforms",
        text: "One system with separate areas for customers, staff and managers.",
      },
      {
        name: "Dashboards and internal tools",
        text: "Built around a task your team repeats.",
      },
    ],
    price: "Quoted once we understand what you need.",
    link: {
      label: "Tell us about your project",
      to: "/start-project?type=software",
    },
  },
];

/* ---------------------------------------------------------------------------
   Website pricing: packages, founding offer, promises, add-ons, care plans.
   Custom software has no price here on purpose. It's quoted once we agree the scope.
   Prices are "from" amounts. The written quote is what a client actually pays.
--------------------------------------------------------------------------- */

// Set active to false once all three spots are taken, and the offer disappears everywhere.
export const foundingOffer = {
  active: true,
  totalSpots: 3,
  discount: 0.2,
  limit: "Limited to 3 founding client spots.",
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
      "Client dashboard to edit your content",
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
    forWho: "For selling online.",
    result: "Customers buy and pay on your site, day or night.",
    includes: [
      "Online store",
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

// An estimate, not a fixed price: it moves with the domain chosen and the hosting a project needs
export const yearlyCosts = "about $15–$25 a year";

export const promises: { title: string; text: string }[] = [
  {
    title: "You approve the design",
    text: "before we write a line of code.",
  },
  {
    title: "Two design rounds",
    text: "and one round of fixes included in every website package.",
  },
  {
    title: "You own it.",
    text: "Your site, your code, your domain.",
  },
  {
    title: "No hidden costs.",
    text: `Domain and hosting are estimated at ${yearlyCosts}, paid by you. We confirm the final cost for your project in your quote.`,
  },
];

// Dollar prices are set for the international market, not converted from naira

export type AddOn = {
  name: string;
  description: string;
  ngn: string;
  usd: string;
};

// Extras for a website. A custom CRM isn't one of them: that's custom software, quoted on its own.
export const addOns: AddOn[] = [
  {
    name: "Enquiry inbox",
    description:
      "Every form and WhatsApp enquiry lands in one place, so none get lost.",
    ngn: "₦150,000",
    usd: "$350",
  },
  {
    name: "Smart enquiry inbox",
    description:
      "The inbox, plus automatic sorting, reminders and follow-up messages.",
    ngn: "₦300,000",
    usd: "$700",
  },
  {
    name: "Business dashboard",
    description:
      "Sales, bookings and enquiries from your website, together in one simple view.",
    ngn: "from ₦350,000",
    usd: "from $750",
  },
  {
    name: "Website AI assistant",
    description:
      "Replies to customer questions on your site day and night, in your words.",
    ngn: "from ₦400,000 + ₦40,000/month",
    usd: "from $850 + $85/month",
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
    includes:
      "Everything in Essential, plus monthly changes and a short report",
    ngn: "₦75,000",
    usd: "$175",
  },
];

/* ---------------------------------------------------------------------------
   How we work: the same four steps for websites and software
--------------------------------------------------------------------------- */

export const processSteps = [
  {
    title: "Tell us what you need",
    text: "Send the form, message us or book a call. It's free.",
  },
  {
    title: "Agree the plan",
    text: "You get a written scope, price and timeline.",
  },
  {
    title: "Design and build",
    text: "You approve the design before we build, then follow progress on a private link.",
  },
  {
    title: "Launch and hand over",
    text: "We put it live and give you the code once the final payment is made.",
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
          ngn: "The price we agree is the price you pay. Website packages start at ₦200,000 before any founding discount. You get a written quote, valid for 14 days, and anything extra is quoted before we do it.",
          usd: "The price we agree is the price you pay. Website packages start at $750 before any founding discount. You get a written quote, valid for 14 days, and anything extra is quoted before we do it.",
        },
      },
      {
        question: "How do you price custom software?",
        answer:
          "Every system is different, so we quote each one individually. We learn how your business works, agree what the software needs to do, then send you a written scope, price and timeline.",
      },
      {
        question: "Do I have to pay everything upfront?",
        answer: {
          ngn: "No. For projects under ₦1M it's 50% to start and 50% at launch. From ₦1M up it's 50%, 30% when the design is signed off, and 20% at launch.",
          usd: "No. For projects under $2,000 it's 50% to start and 50% at launch. From $2,000 up it's 50%, 30% when the design is signed off, and 20% at launch.",
        },
      },
      {
        question: "Are there any yearly costs?",
        answer: `Your domain and hosting, paid directly by you so they're always in your name. We estimate ${yearlyCosts}, depending on the domain you choose. Projects that need their own server or other services can cost more, so we confirm the final cost for yours in the quote. Care plans are optional.`,
      },
    ],
  },
  {
    group: "Time & process",
    items: [
      {
        question: "How long does it take?",
        answer:
          "About 2 weeks for a Launchpad, 3–4 weeks for a Growth Site and 6–8 weeks for Commerce, starting once we have your content. Custom software depends on the scope, so the timeline is agreed in your quote.",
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
        question: "Do you use AI in your work?",
        answer:
          "We use AI tools to work faster, like any modern studio. Every design and every line of code is checked and finished by a person, and your business information is never put into public AI tools without your say-so.",
      },
    ],
  },
  {
    group: "After launch",
    items: [
      {
        question: "Do I own what you build?",
        answer:
          "Yes. Your domain, your website or software and its code are yours once the final payment is made.",
      },
      {
        question: "Can I update my website myself?",
        answer: {
          ngn: "Yes, with the Growth Site. It comes with a client dashboard where you edit your website's content, and we show you how to use it. The design and code stay as we built them, so changes to those are done by us. You can also leave updates to us on a care plan, from ₦30,000 a month.",
          usd: "Yes, with the Growth Site. It comes with a client dashboard where you edit your website's content, and we show you how to use it. The design and code stay as we built them, so changes to those are done by us. You can also leave updates to us on a care plan, from $100 a month.",
        },
      },
      {
        question: "What if you're not available one day?",
        answer:
          "Your project is documented and built with standard tools, so any developer can pick it up. You're never locked in to us.",
      },
    ],
  },
];

/* ---------------------------------------------------------------------------
   Ready-written WhatsApp messages, so every button starts the chat for them
--------------------------------------------------------------------------- */

export const whatsappMessages = {
  general: "Hi Trilot, I'd like to talk about a project.",
  addOns: "Hi Trilot, I'd like to ask about the add-ons.",
  project: (name: string) =>
    `Hi Trilot, I saw ${name} on your site. I'd like to talk about something similar.`,
};
