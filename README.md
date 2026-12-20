# Trilot Technologies

The website for Trilot Technologies, a web studio in Ibadan, Nigeria that builds fast, custom websites for growing businesses.

**Live:** https://trilottechnologies.vercel.app/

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

The enquiry email template uses `{{name}}`, `{{business}}`, `{{contact}}`, `{{contact_type}}`, `{{reply_link}}`, `{{package}}` and `{{details}}`.

## Where things live

| What | File |
| --- | --- |
| Packages, prices, founding offer, add-ons, care plans, FAQ, process steps, WhatsApp messages | `src/data/site.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Privacy Policy and Terms | `src/data/legal.ts` |
| Colours and fonts | `src/index.css` |

## Common updates

- **A founding client signs:** lower `foundingOffer.spotsLeft` in `site.ts`. At 0 the yellow strip and founding prices disappear on their own.
- **New project:** add it to `projects.ts` with an honest `kind` (`client`, `independent` or `concept`), and put its screenshots in `public/assets` as WebP, about 1600 px wide.
- **New page:** add its route in `src/App.tsx` and its address in `public/sitemap.xml`.
- **After big changes:** re-run PageSpeed Insights on mobile and update the score in `src/components/Hero.tsx`.