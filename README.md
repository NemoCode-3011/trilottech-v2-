# Trilot Technologies

The website for Trilot Technologies, a design and technology company in Ibadan, Nigeria that designs and builds business websites, online stores and custom software.

**Live:** https://trilottechnologies.com/

## Tech stack

- React 19 and TypeScript
- Vite with vite-react-ssg (every page is pre-rendered to static HTML)
- Tailwind CSS v4
- EmailJS for the enquiry form, Zod for form checks

## Run locally

```bash
npm install
npm run dev
```

Before deploying:

```bash
npm run build
npm run lint
```

## Environment variables

Create a `.env` file (never commit it) with your EmailJS keys:

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

The enquiry email template uses `{{name}}`, `{{business}}`, `{{contact}}`, `{{contact_type}}`, `{{reply_link}}`, `{{package}}` and `{{details}}`. `{{package}}` now holds the project type, plus the package name when someone came from a pricing button.

## Where things live

| What | File |
| --- | --- |
| Services, packages, prices, founding offer, add-ons, care plans, FAQ, process steps, WhatsApp messages | `src/data/site.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Privacy Policy and Terms | `src/data/legal.ts` |
| Colours and fonts | `src/index.css` |

## Common updates

- **All founding spots are taken:** set `foundingOffer.active` to `false` in `site.ts`. The yellow strip and founding prices disappear on their own.
- **The Victory testimonial is approved:** fill in `quote` on that project in `projects.ts`. It shows on the homepage and the case study.
- **You change what the site collects or which services it uses:** update the wording and date in `legal.ts` the same day.
- **New project:** add it to `projects.ts` with an honest `kind` (`client`, `independent` or `concept`), and put its screenshots in `public/assets` as WebP, about 1600 px wide.
- **New page:** add its route in `src/App.tsx` and its address in `public/sitemap.xml`.
- **After big changes:** re-run PageSpeed Insights on mobile and update the score in `src/components/Hero.tsx`.