export const site = {
  name: "Trilot Technologies",
  shortName: "Trilot",
  email: "trilottechnologies@gmail.com",
  whatsapp: "2348149798764",
  location: "Ibadan, Nigeria",
  url: "https://trilottechnologies.vercel.app",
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

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  alternateName: site.shortName,
  url: `${site.url}/`,
  logo: `${site.url}/trilot.png`,
  description:
    "Trilot designs and builds fast, custom websites for growing businesses, with a fixed price agreed upfront. Based in Ibadan, Nigeria, working with clients everywhere.",
  email: site.email,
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
  },
  sameAs: [site.instagram, site.tiktok, site.facebook],
};

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/#about" },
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
  includes: string[];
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
    usd: 1_800,
    foundingNgn: 440_000,
    foundingUsd: 1_450,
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
      "Paystack payments",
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
export const yearlyCosts = "about ₦15,000–₦25,000 a year";

export const promises = [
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
    text: `Domain and hosting: ${yearlyCosts}, paid by you. We set it all up.`,
  },
];

export type AddOn = {
  name: string;
  description: string;
  ngn: string;
  usd: string;
};

export const addOns: AddOn[] = [
  {
    name: "Enquiry inbox",
    description: "Every form and WhatsApp enquiry lands in one place, so none get lost.",
    ngn: "₦150,000",
    usd: "$450",
  },
  {
    name: "Smart enquiry inbox",
    description: "The inbox, plus automatic sorting, reminders and follow-up messages.",
    ngn: "₦300,000",
    usd: "$900",
  },
  {
    name: "CRM setup",
    description: "A ready-made CRM set up around how you sell, with your team trained on it.",
    ngn: "₦200,000",
    usd: "$600",
  },
  {
    name: "Website AI assistant",
    description: "Answers customer questions on your site day and night, in your words.",
    ngn: "from ₦400,000 + ₦40,000/month",
    usd: "from $1,500 + $100/month",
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
    usd: "$85",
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

export const faqGroups = [
  {
    group: "Money",
    items: [
      {
        question: "How much will it really cost?",
        answer:
          "The price we agree is the price you pay. Packages start at ₦200,000 ($750), and you get a fixed quote after a free 15-minute chat. Anything extra is quoted before we do it, never after.",
      },
      {
        question: "Do I have to pay everything upfront?",
        answer:
          "No. Under ₦1M it's 50% to start and 50% at launch. From ₦1M up it's 50%, 30% when the design is signed off, and 20% at launch.",
      },
      {
        question: "Are there any yearly costs?",
        answer: `Only your domain and hosting, ${yearlyCosts}, paid directly by you so they're always in your name. Care plans are optional.`,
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
        answer:
          "Yes, we'll show you how. Or let us handle updates for you on a care plan, from ₦30,000 ($85) a month.",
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

/* ---------------------------------------------------------------------------
   OLD DATA, still read by sections we haven't rebuilt yet.
   Delete each block when its section is rebuilt in phase 4.
--------------------------------------------------------------------------- */

export const services = [
  {
    slug: "landing",
    title: "Landing pages & business websites",
    description:
      "Custom-coded pages built to turn visitors into enquiries, with a direct line to your WhatsApp. No templates.",
    bestFor: "Growing businesses, service brands, and launches.",
  },
  {
    slug: "redesign",
    title: "Performance redesign",
    description:
      "We rebuild slow, outdated sites into fast, mobile-friendly ones that are easier to find and easier to use.",
    bestFor: "Businesses whose current site is slow, dated or hard to use on a phone.",
  },
  {
    slug: "software",
    title: "Web apps & custom systems",
    description:
      "Web apps built around how your business actually runs: booking systems, admin dashboards and client portals.",
    bestFor: "Replacing spreadsheets, paperwork and endless back-and-forth messages.",
  },
  {
    slug: "care",
    title: "Monthly care plan",
    description:
      "After launch, we keep your site healthy: updates, monitoring, small content changes, and someone to message when something needs fixing.",
    bestFor: "Owners who want their site looked after without thinking about it.",
  },
];

export const processSteps = [
  {
    title: "The discovery chat",
    description:
      "You message us on WhatsApp or submit a quote request. Within one working day, we’ll reply and talk through your business goals and requirements. Once the scope is clear, we send a transparent, fixed-price proposal. No hidden fees.",
  },
  {
    title: "Design & engineering",
    description:
      "Once approved, we map your product’s architecture and design a custom visual identity. Then, we write clean, lightweight code from scratch, keeping you updated in a shared channel every step of the way.",
  },
  {
    title: "Testing & launch",
    description:
      "We test security basics and mobile responsiveness, then hand over the keys with a Lighthouse report so you can see the performance for yourself.",
  },
];

export const priceList = [
  {
    title: "Landing page",
    ngn: "₦250,000",
    usd: "$400",
    description:
      "One focused page that explains your offer and gets people to message you.",
    timeline: "2–3 weeks",
  },
  {
    title: "Business website",
    ngn: "₦500,000",
    usd: "$900",
    description:
      "Up to six pages: home, about, services, work or gallery, contact, and one more you need.",
    timeline: "3–4 weeks",
  },
  {
    title: "Web app or custom system",
    ngn: "₦1,500,000",
    usd: "$2,500",
    description:
      "Booking systems, dashboards and portals. We map the scope together before you commit.",
    timeline: "Agreed in the proposal",
  },
];

export const carePlan = {
  title: "Monthly care plan",
  ngn: "₦25,000",
  usd: "$50",
  includes: [
    "Up to three small content changes a month (text, photos, prices)",
    "Uptime monitoring, so we know if the site goes down before you do",
    "Updates and security checks",
    "Domain and hosting renewals handled for you (fees billed at cost)",
    "A short monthly check-in on how the site is doing",
  ],
};

export const cmsAddOn = {
  ngn: "₦100,000",
  usd: "$200",
};

export const pricingFactors = [
  {
    title: "Functional complexity",
    description:
      "A single custom-coded landing page needs far less behind the scenes than a multi-role database system or a full-stack web application.",
  },
  {
    title: "Interface scope & scale",
    description:
      "The number of unique page layouts and interactive details we design and build from scratch shapes how long a project takes.",
  },
  {
    title: "Integration requirements",
    description:
      "Connecting to a CRM, payment providers like Paystack or Flutterwave, custom APIs, or an admin panel adds work, and that is reflected in the price.",
  },
];

export const faqs = [
  {
    question: "How much does a website cost?",
    answer:
      "Landing pages start from ₦250,000, business websites from ₦500,000, and web apps from ₦1,500,000. For clients outside Nigeria, those start from $400, $900 and $2,500. Your proposal gives one fixed price for your exact scope before any work starts.",
  },
  {
    question:
      "Why should I choose custom code over a template builder like WordPress or Wix?",
    answer:
      "Template builders are a good fit for some businesses. But they often ship extra code you never use, which can slow a site down, and their layouts tend to look alike. A custom Trilot site is built around your business and kept lightweight, which helps it load quickly and gives search engines a clean page to read.",
  },
  {
    question: "How do we handle project payments?",
    answer:
      "Every project has a fixed price, agreed in writing before work starts. You pay in two parts: 50% to begin design, and 50% when the site is ready to launch. If the scope changes along the way, we quote the change first, so there are no surprises.",
  },
  {
    question: "Will I own my website and code completely?",
    answer:
      "Yes. Once the final payment is made, you own the website and its source code. We hand over the code repository and access to your hosting and domain accounts, so you are never locked in to us.",
  },
  {
    question: "How long does a standard project take?",
    answer:
      "A landing page or business website typically goes from first chat to launch in two to four weeks, depending on how quickly content and feedback come in. Custom software takes longer and depends on the scope, which we map out together before you commit.",
  },
  {
    question: "Can I update the website myself?",
    answer:
      "Your choice. Most clients just send changes on WhatsApp and we make them, which is included in the monthly care plan. If you'd rather edit text and photos yourself, we add a simple editor to your site, from ₦100,000 ($200).",
  },
  {
    question: "What else will I pay for, apart from the build?",
    answer:
      "A domain name, renewed every year and registered in your name, and hosting, which costs little or nothing for most small sites. We'll tell you the exact amounts in your proposal. The monthly care plan is optional.",
  },
  {
    question: "What do I need to provide?",
    answer:
      "Your logo if you have one, photos of your work or space, and the basics: what you sell, prices, opening hours and contact details. If you don't have the words ready, we'll help you shape them during the project.",
  },
  {
    question: "How many changes are included?",
    answer:
      "Two rounds of changes on the design, and a final round before launch. Small tweaks along the way are fine. If you want something new that wasn't in the agreed scope, we quote it first.",
  },
];