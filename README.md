# aldua-web

The ALDUA Properties agency website for Faisalabad, Pakistan. A database-backed
Next.js app with a private admin, built from the locked A6 decisions.

## Stack

- Next.js 16 (App Router) + React 19
- TypeScript
- Tailwind CSS v4 + shadcn/ui
- Drizzle ORM + PostgreSQL
- Better Auth (email/password, protected admin routes)
- Motion (reduced-motion aware reveals)

## Run

```bash
# PostgreSQL (already created for this project)
docker start aldua-web-postgres

npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

If a stale UI is showing after a source change:

```bash
fuser -k 3000/tcp
rm -rf .next
npm run dev
```

## Admin

- URL: `http://localhost:3000/admin/login`
- Seed login: `admin@aldua.com` / `Admin@12345`
- Protected screens: dashboard, properties CRUD, societies CRUD, homepage metrics,
  settings, account.

## What exists

- `/` — locked split hero, 4-metric band, 6 featured plots, derived society
  count, 3-step buying process, owner card, WhatsApp CTA.
- `/properties` — instant DB filters (society, size, price, sort), active chips,
  grid/list toggle, mobile filter sheet, 9-per-page pagination, zero-result CTA.
- `/properties/[slug]` — price and WhatsApp above the fold, key facts, what we
  check, map link, similar plots, sold handling, JSON-LD and metadata.
- `/about` — company blocks, named owner card, document-check process.
- `/contact` — WhatsApp-first card, phone, office, hours, FAQs.
- `/admin/*` — protected admin shell; `/admin/login` is public.
- `/projects` and `/sell` redirect to `/properties` and `/contact`.
- `robots.txt`, dynamic `sitemap.xml`, `llms.txt`, styled 404, indexable metadata.

## Brand is one file

Change `name`, `shortName`, `domain`, `phone`, `email`, socials and hours in
`lib/site.ts`. The header, footer, metadata, sitemap and WhatsApp links follow.

## Content and remaining work

- The database currently has `0` published plots; add real inventory in admin.
- Image uploads are URL-based for now (D21).
- 2FA after launch (D16), Umami analytics (D24), VPS/Coolify deploy and backups
  (D25–D26), and a final accessibility/performance pass on real images remain.
- No fake testimonials, no fake metrics, no sample listings in source.
