# aldua-web

The agency website for ALDUA Properties (working name) — a real-estate agency in
Faisalabad, Pakistan.

This is the first basic version. It is a real Next.js app with real page types,
not a mockup; inventory, forms and CRM wiring are the next layer.

## Stack

- Next.js 15 (App Router) + React 19
- TypeScript
- Tailwind CSS 3

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## What exists

- `/` — hero with area/purpose/budget search, trust strip, featured listings, how it works
- `/properties` — filtered index with an honest empty state
- `/properties/[slug]` — property detail with key facts and WhatsApp CTA
- `/projects` — booking-open project cards
- `/sell` — owner rate-opinion intake form
- `/about` — positioning, how we earn, what we refuse to do
- `/contact` — phone, WhatsApp, email, office, form
- `robots.txt`, `sitemap.xml`, `llms.txt`, styled 404, indexable metadata

## Brand is one file

The final company name is still being decided. Change `name`, `shortName`,
`domain`, `phone` and `email` in `lib/site.ts` and the header, footer, metadata,
sitemap and WhatsApp links all follow.

## Sample data — replace before launch

- `data/listings.ts` holds six sample listings.
- `app/projects/page.tsx` holds three sample project cards with “add …” fields.
- The sell/contact forms are not connected to a backend yet; they say so on the page.

## Next layer (not built yet)

- Supabase (or CRM) table for leads and listings
- Wire both forms to the lead table
- Real inventory and project data
- Google Business Profile + Meta/Google tracking
- Area pages (`/areas/[area]`) once real local content exists
