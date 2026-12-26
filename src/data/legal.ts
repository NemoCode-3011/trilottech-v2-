import { site, foundingOffer, yearlyCosts } from "./site";

export interface LegalSection {
  heading: string;
  // Shown first, then the bullets
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

// Change this whenever the wording below changes
const updated = "26 December 2026";

export const legal: Record<"privacy" | "terms", LegalDoc> = {
  privacy: {
    title: "Privacy Policy",
    updated,
    intro:
      "This page explains what personal information Trilot collects through this website, why we collect it, and what your rights are. We’ve kept it short and in plain language.",
    sections: [
      {
        heading: "Who we are",
        paragraphs: [
          `Trilot Technologies (“Trilot”, “we”, “us”) is a design and technology company based in Ibadan, Nigeria. You can reach us at ${site.email} or on WhatsApp at +${site.whatsapp}.`,
        ],
      },
      {
        heading: "What we collect",
        paragraphs: ["We do not collect payment card details through this website."],
        bullets: [
          "From the enquiry form: your name, your email address or WhatsApp number, the type of project, your description of it, and your business name if you give it.",
          "From call bookings: the details you enter when you book a call through Cal.com.",
          "From messages: anything you send us by WhatsApp or email, such as details about your business or project.",
          "Technical information: our hosting provider may log basic details when you visit, such as your IP address, browser type and the pages you request.",
        ],
      },
      {
        heading: "Why we use it",
        paragraphs: [
          "We use your information because you asked to hear from us, and because we have a legitimate interest in running our business. We don’t use it for advertising and we never sell it.",
        ],
        bullets: [
          "To reply to you and prepare a quote.",
          "To deliver your project and keep business and accounting records if we work together.",
          "To keep the website secure and working properly.",
        ],
      },
      {
        heading: "Who we share it with",
        paragraphs: [
          "We use a few service providers to run this website. Each one only receives what it needs:",
        ],
        bullets: [
          "EmailJS: delivers form enquiries to our inbox.",
          "Google (Gmail): where we receive and store emails.",
          "Cloudflare: hosts this website and may keep technical logs.",
          "Cal.com: handles call bookings, if you choose to book one.",
          "WhatsApp (Meta): if you message us on WhatsApp, that conversation is also covered by WhatsApp’s own privacy policy.",
        ],
      },
      {
        heading: "AI tools",
        paragraphs: [
          "We use AI tools to help us work faster, for example when drafting text or checking code. We don’t put your personal information or confidential business details into public AI tools without your permission. Every design and every line of code is reviewed and finished by a person.",
        ],
      },
      {
        heading: "Information leaving Nigeria",
        paragraphs: [
          "Some of our providers are based outside Nigeria, so your information may be processed in other countries. We choose established providers and share only what is needed.",
        ],
      },
      {
        heading: "Cookies and analytics",
        paragraphs: [
          // If analytics is ever switched on, name the tool here the same day
          "This website does not use analytics, advertising or tracking cookies. If you switch between naira and dollars, your browser remembers the choice on your device. We don’t receive it. If any of this changes, we will update this page first.",
        ],
      },
      {
        heading: "How long we keep it",
        paragraphs: [
          "If we don’t end up working together, we delete your enquiry within 12 months. If we do work together, we keep project and payment records for as long as our business and tax obligations require.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: ["Under the Nigeria Data Protection Act 2023, you can ask us to:"],
        bullets: [
          "tell you what information we hold about you and give you a copy,",
          "correct anything that is wrong,",
          "delete your information or limit how we use it,",
          "stop using it if you object to how we use it, and",
          "withdraw your consent where we rely on it.",
        ],
      },
      {
        heading: "How to make a request or complain",
        paragraphs: [
          `Email ${site.email} and we’ll respond within a reasonable time. If you’re unhappy with how we handle your information, you can complain to the Nigeria Data Protection Commission (NDPC).`,
        ],
      },
      {
        heading: "Security",
        paragraphs: [
          "We take reasonable steps to protect your information, including HTTPS and limiting who can access our inbox. No method of sending information over the internet is completely secure, so we can’t promise absolute security.",
        ],
      },
      {
        heading: "Children",
        paragraphs: ["Our services are for businesses and organisations and are not aimed at children."],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "We may update this page from time to time. The date at the top shows when it last changed.",
        ],
      },
    ],
  },

  terms: {
    title: "Terms of Use",
    updated,
    intro:
      "These terms cover your use of this website, run by Trilot Technologies (“Trilot”, “we”, “us”). Work we do for you is covered by the written quote or contract we agree with you. If that document says something different from this page, the document applies to your project.",
    sections: [
      {
        heading: "Using this website",
        paragraphs: [
          "By using this website you agree to these terms. If you don’t agree, please don’t use it.",
        ],
      },
      {
        heading: "Prices and quotes",
        paragraphs: [
          "Prices on this website are for website packages and add-ons. Custom software is quoted individually. Prices start from the amount shown and are a guide, not an offer. Your project starts only when we both agree a written quote that sets out the scope, price, payment schedule and timeline. Quotes are valid for 14 days. Dollar prices are for clients outside Nigeria and are confirmed in the quote.",
        ],
      },
      {
        heading: "Payments",
        paragraphs: [
          "Your quote confirms the exact amounts and dates. Work pauses if a payment is late.",
        ],
        bullets: [
          "Projects under ₦1,000,000: 50% before work starts and 50% before launch.",
          "Projects of ₦1,000,000 or more: 50% before work starts, 30% when the design is signed off and 20% before launch.",
        ],
      },
      {
        heading: "Founding offer",
        paragraphs: [
          `The founding offer is ${foundingOffer.discount * 100}% off the price of a website package, limited to ${foundingOffer.totalSpots} founding clients. In return, they agree to give a short testimonial and let us publish a case study of their project once it launches. The offer ends when the spots are taken and can’t be combined with other discounts.`,
        ],
      },
      {
        heading: "Design rounds and changes on website packages",
        bullets: [
          "We design your homepage first. You get two rounds of changes to the design, then you sign it off.",
          "Once the design is signed off, we build the site from it. Changing the approved design later is quoted as extra work.",
          "After the build, you get one round of fixes to correct anything that doesn’t match the approved design or the agreed scope.",
          "New ideas, pages or features outside the agreed scope are quoted separately before we do them.",
        ],
      },
      {
        heading: "Your content",
        paragraphs: [
          "You’re responsible for the logo, photos, text and other material you give us, and for having the right to use them. Our timeline starts once we have what we need from you.",
        ],
      },
      {
        heading: "Domain and hosting",
        paragraphs: [
          `Your domain and hosting are registered in your name and paid for by you. We estimate ${yearlyCosts}, but this is not a fixed price: it depends on the domain you choose and what your project needs to run, such as its own server. We confirm the cost in your quote and can set everything up for you. Third-party services such as payment providers, email or booking tools may have their own fees and terms.`,
        ],
      },
      {
        heading: "Ownership",
        paragraphs: [
          "Once the final payment is received, you own the finished website or software and its code. Third-party and open-source parts keep their own licences. We may show the finished work in our portfolio unless we agree otherwise in writing.",
        ],
      },
      {
        heading: "Care plans",
        paragraphs: [
          "Care plans are optional, billed monthly in advance, and can be cancelled with 30 days’ notice. What each plan covers is set out when you sign up.",
        ],
      },
      {
        heading: "AI tools",
        paragraphs: [
          "We may use AI tools to help with parts of our work, such as drafting text or checking code. Everything we deliver is reviewed and finished by us, and we don’t put your confidential information into public AI tools without your permission.",
        ],
      },
      {
        heading: "Our portfolio",
        paragraphs: [
          "Projects on this website are labelled as client projects, our own builds or concepts. Speed and performance scores were measured on a particular date. They change over time and are not a promise of future results.",
        ],
      },
      {
        heading: "Our content",
        paragraphs: [
          "The design, text and code of this website belong to Trilot. Please don’t copy or republish them without our permission.",
        ],
      },
      {
        heading: "Acceptable use",
        paragraphs: [
          "Please don’t misuse the website, for example by sending spam through the enquiry form, trying to break into our systems, or interfering with how the site works.",
        ],
      },
      {
        heading: "Liability",
        paragraphs: [
          "We work hard to keep this website accurate and available, but it is provided “as is”. To the extent the law allows, Trilot is not responsible for indirect or consequential losses, such as lost profits, that come from using it. Nothing in these terms limits any liability that can’t be limited by law.",
        ],
      },
      {
        heading: "Links to other sites",
        paragraphs: [
          "This website links to other websites, including our portfolio projects and WhatsApp. We are not responsible for their content or privacy practices.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: ["These terms are governed by the laws of the Federal Republic of Nigeria."],
      },
      {
        heading: "Changes and contact",
        paragraphs: [
          `We may update these terms from time to time. The date at the top shows the latest version. Questions? Email ${site.email}.`,
        ],
      },
    ],
  },
};
