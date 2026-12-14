export const site = {
  name: "Trilot Technologies",
  shortName: "Trilot",
  email: "trilottechnologies@gmail.com",
  whatsapp: "2348149798764",
  location: "Nigeria",
  // No trailing slash here, page paths already start with one
  url: "https://trilottechnologies.vercel.app",
  instagram: "https://www.instagram.com/trilottechnologies_/",
  tiktok: "https://www.tiktok.com/@trilottechnologies_",
  facebook: "https://www.facebook.com/share/19sNBrH547/",
};

export const founder = {
  name: "Temilade Adeniyi",
  role: "Founder and full-stack developer",
  // Add a square photo (at least 192×192) at public/assets/temilade.webp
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
    "Trilot designs and hand-codes fast, custom websites and web systems for businesses in Nigeria and beyond.",
  email: site.email,
  address: { "@type": "PostalAddress", addressCountry: "NG" },
  areaServed: "Nigeria",
  founder: {
    "@type": "Person",
    name: "Temilade Adeniyi",
    url: "https://adeniyitemilade-nine.vercel.app/",
  },
  sameAs: [site.instagram, site.tiktok, site.facebook],
};

// Same order as the sections on the homepage
export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/#about" },
];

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
    title: "Custom software & digital infrastructure",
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

export interface Project {
  id: string;
  name: string;
  tag: string;
  problem: string;
  solution: string;
  metricLabel: string;
  metricValue: string;
  liveUrl: string;
  imagePath: string;
  imageAlt: string;
  caseStudy?: string; // slug in caseStudies.ts
}

export const projects: Project[] = [
  {
    id: "arcadia",
    name: "Arcadia Homes",
    tag: "Concept build",
    problem:
      "Most property platforms treat homes as lifeless, disconnected listings while burying backend inventory management in clunky software.",
    solution:
      "A nature-led real estate experience with seamless property discovery, paired with a custom multi-role admin dashboard for tracking live sales (demo data) and access permissions.",
    metricLabel: "Lighthouse Performance",
    metricValue: "97 / 100",
    liveUrl: "https://arcadia-homes-wvni.vercel.app/",
    imagePath: "/work/arc1.webp",
    caseStudy: "arcadia-homes",
    imageAlt: "Arcadia Homes property website homepage",
  },
  {
    id: "knost",
    name: "Knost & Co.",
    tag: "Concept build",
    problem:
      "Civil engineering websites often bury their core capabilities under heavy text walls, losing potential clients before they establish trust.",
    solution:
      "A high-impact landing page that states the company's capabilities instantly, mapping out their production process and past projects onto a single, high-speed line.",
    metricLabel: "Lighthouse Performance",
    metricValue: "89 / 100",
    liveUrl: "https://knost-and-co.vercel.app/",
    imagePath: "/work/knost.webp",
    caseStudy: "knost-and-co",
    imageAlt: "Knost & Co. construction website homepage",
  },
  {
    id: "deprime",
    name: "De Prime Barbers",
    tag: "Built for a family barbershop",
    problem:
      "Local service sites often break user momentum by making them click through multiple slow pages just to look up a price or reserve a slot.",
    solution:
      "A fast, single-page interface putting services and pricing details in plain view. If a mobile user likes what they see, a single tap opens a pre-configured booking string on WhatsApp.",
    metricLabel: "Lighthouse Performance",
    metricValue: "90 / 100",
    liveUrl: "https://de-prime-barbers.vercel.app/",
    imagePath: "/work/depp.webp",
    caseStudy: "de-prime-barbers",
    imageAlt: "De Prime Barbers website homepage",
  },
];

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

// Starting prices. Naira for Nigerian clients, USD for clients abroad.
// The USD figures are set separately, not converted, so they don't move with the exchange rate.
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
