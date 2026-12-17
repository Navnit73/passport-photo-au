# Passport Photo AU

An online passport and ID photo maker for Australia. A visitor uploads a photo, picks a country and document, and gets a compliant, correctly sized photo plus a printable sheet.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4, MongoDB and `sharp`.

## How it works

1. The browser uploads an image (JPG, PNG or HEIC) to `POST /api/photo/process`.
2. The server validates it (`src/lib/image-validation.ts`) and forwards it to the Passport Photo Checker API (`src/lib/photo-api.ts`). The API key never reaches the browser.
3. The processed image is stored in Cloudinary by the provider. A record of the result (URLs, dimensions, compliance checks) is saved to MongoDB (`src/lib/photo-records.ts`).
4. The visitor is shown `/preview/[id]`, and can download the single photo (`/api/photo/download`) or a print sheet (`/api/photo/sheet`).

Pricing is per currency, chosen from Cloudflare's `CF-IPCountry` header (`src/lib/pricing.ts`): AUD for Australia, GBP for the UK, USD for everyone else.

## Getting started

Requires Node.js 20+ and pnpm.

```bash
pnpm install
cp .env.example .env.local   # then fill in the values below
pnpm dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `PHOTO_API_KEY` | Yes | Passport Photo Checker API key (server only). |
| `PHOTO_API_BASE_URL` | No | Override the photo API base URL. |
| `MONGODB_URI` | Yes | MongoDB connection string for photo records. |
| `MONGODB_DB` | No | Database name (defaults to the one in the URI). |
| `CLOUDINARY_CLOUD_NAME` | No | Cloudinary cloud the provider stores results in. |
| `NEXT_PUBLIC_SITE_URL` | Yes | Public URL, used for canonicals, the sitemap and OG images. |
| `NEXT_PUBLIC_BUSINESS_NAME`, `NEXT_PUBLIC_LEGAL_ENTITY`, `NEXT_PUBLIC_ABN`, `NEXT_PUBLIC_BUSINESS_ADDRESS`, `NEXT_PUBLIC_POSTAL_ADDRESS`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_BUSINESS_PHONE`, `NEXT_PUBLIC_SUPPORT_HOURS` | Before launch | Business details shown in the footer and trust pages. Replace the placeholders. |

Never commit `.env.local`. All `.env*` files are gitignored.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the dev server. |
| `pnpm build` / `pnpm start` | Production build and server. |
| `pnpm lint` | Run ESLint. |
| `pnpm check:content` | Check that every SEO page has its own keyword, title and H1, and that related links resolve. |
| `pnpm check:pricing` | Check country-to-price mapping. |
| `pnpm tsx scripts/country-search.test.ts` | Test the country search filter. |

Run `check:content` after adding or editing any landing page.

## Project structure

```
src/
  app/
    page.tsx              Homepage (photo maker)
    [slug]/               SEO landing pages, generated from src/content
    preview/[id]/         Result page for a processed photo
    api/photo/            process, download and sheet route handlers
    og/                   Open Graph image generation
    sitemap.ts, robots.ts
    about, faq, contact, privacy-policy, ...   Trust and policy pages
  components/             UI: tool (uploader, preview, download), sections, site chrome
  content/                Landing page content, one file per cluster (passport, visa, licence, ...)
  lib/                    Photo API client, DB, validation, pricing, schema.org, site config
scripts/                  Content, pricing and search checks
```

### Adding a landing page

Add an entry to the matching file in `src/content/` (for example `visa-pages.ts`). It is picked up by `src/app/[slug]`, the sitemap and related links automatically. Give it a primary keyword no other page uses, then run `pnpm check:content`.

## Deployment

Any Node.js host that runs Next.js works (for example Vercel). Set the environment variables above. Pricing by country expects the site to sit behind Cloudflare; without the `CF-IPCountry` header every visitor sees USD.
