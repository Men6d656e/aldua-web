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

## Database — one switch

`DB_PROVIDER` is the only thing that decides where the data lives:

| `DB_PROVIDER` | Connection variable | Where it runs |
|---------------|--------------------|---------------|
| `docker` | `DOCKER_DATABASE_URL` | PostgreSQL container — local dev, and the VPS |
| `neon` | `NEON_DATABASE_URL` | Neon cloud — Vercel |

Migrations and seeding use the direct/unpooled URL
(`DOCKER_DATABASE_URL` or `NEON_DATABASE_URL_UNPOOLED`). Credentials, auth secret
and canonical URL are the only other variables; the full list is in
`.env.example`. On startup the app logs which provider, environment, variable and
host it connected to.

## Run

```bash
npm install
cp .env.example .env.local   # first time only; keep DB_PROVIDER=docker

npm run db:up                # start PostgreSQL (docker compose up -d postgres)
npm run db:push              # create/update tables in the selected DB
npm run db:seed              # first time only: society, metrics, settings, admin

npm run dev                  # http://localhost:3000
npm run build                # production build
npm start                    # serve the production build
```

`npm run dev`, `npm run build` and `npm start` run `scripts/ensure-db.mjs`
first. If the container is stopped it is started automatically; if it is missing
it is created from `compose.yaml`; if it still cannot be reached the command
stops with the exact fix instead of a wall of `ECONNREFUSED` errors.

`npm run db:down` stops and removes the container — the data stays in the
`aldua_web_pgdata` volume.

To point local dev at Neon instead, set `DB_PROVIDER=neon` in `.env.local` and
run `npm run db:push` with `NEON_DATABASE_URL_UNPOOLED` filled in.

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
- Image uploads are written to `data/uploads` on local disk. That works in dev
  and on a VPS, but NOT on Vercel (read-only, ephemeral filesystem) — production
  uploads need object storage (e.g. Neon Object Storage / S3) before launch.
- 2FA after launch (D16), Umami analytics (D24), VPS/Coolify deploy and backups
  (D25–D26), and a final accessibility/performance pass on real images remain.
- No fake testimonials, no fake metrics, no sample listings in source.
