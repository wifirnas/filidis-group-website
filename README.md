# Filidis Group: construction & real estate website

This repository presents the website I designed and built for **Filidis Group**, a construction, renovation and real-estate investment company in Athens, Greece. The site is in Greek, English and Russian. It shows the company's projects and turns visitors into leads through a contact form and a multi-step project estimate wizard.

> **Public display repository.** This is **not** the codebase of the live project running at [filidisgroup.gr](https://filidisgroup.gr). It is a separate repository I prepared so that others can see how the project was built. The production project lives in a private repository with its own configuration, credentials, media and deployment setup, and none of these are included here.

**Live site:** the website is running in production at **[filidisgroup.gr](https://filidisgroup.gr)**. Open it to see the current version, including the [projects](https://filidisgroup.gr/erga), the [project estimate wizard](https://filidisgroup.gr/ektimisi) and the [English version](https://filidisgroup.gr/en).

![CI](https://github.com/wifirnas/filidis-group-website/actions/workflows/ci.yml/badge.svg)

**Stack:** Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, next-intl, Resend. The live site is hosted on AWS Amplify.

![Home page](docs/screenshots/home.webp)

| Project estimate wizard | Project case study |
|---|---|
| ![Project planner wizard](docs/screenshots/planner.webp) | ![Project detail page](docs/screenshots/project.webp) |

| Projects | Service page | Mobile |
|---|---|---|
| ![Projects](docs/screenshots/projects.webp) | ![Bathroom renovation](docs/screenshots/renovation.webp) | ![Mobile](docs/screenshots/mobile.webp) |

---

## Background & development process

Filidis Group was a client of mine. I built the site end to end: the information architecture, the UI, the multilingual routing, the lead forms and their API, the analytics and consent setup, the SEO, and the deployment. I have kept developing it since March 2026 as the company adds projects and services. The technical decisions are mine. They include static generation of every page per locale, keeping analytics off until the visitor consents, and sending leads to Meta server-side so they are not lost to ad blockers.

**This repository is for public display only.** It does not deploy anywhere and is not the code the live site runs from (see [About this repository](#about-this-repository)).

**Tools.** I used AI coding tools as assistants during implementation. The product and architecture decisions, and the responsibility for the code, are mine.

## Where to look

| What | Where |
|---|---|
| **141 statically generated pages** across 3 locales. Greek is the default with unprefixed URLs; `/en` and `/ru` are prefixed | [`i18n/routing.ts`](i18n/routing.ts), [`middleware.ts`](middleware.ts), [`app/[locale]/`](app/[locale]) |
| **Contact / lead API**: input validation, per-field length limits, honeypot, per-IP rate limiting, HTML escaping, email through Resend | [`app/api/send/route.ts`](app/api/send/route.ts), [`lib/utils.ts`](lib/utils.ts) |
| **7-step project estimate wizard** with typed option keys shared by the client and the API | [`components/ProjectPlannerWizard.tsx`](components/ProjectPlannerWizard.tsx), [`lib/project-wizard.ts`](lib/project-wizard.ts) |
| **Consent-first analytics**: Google Consent Mode v2 starts as *denied*, and GTM/GA4 load only after the visitor accepts. `dataLayer` events are typed | [`lib/analytics.ts`](lib/analytics.ts), [`components/CookieConsent.tsx`](components/CookieConsent.tsx), [`app/[locale]/layout.tsx`](app/[locale]/layout.tsx) |
| **Server-side Meta Conversions API**: PII is SHA-256 hashed and normalised (Greek phone numbers to E.164, accents stripped from names). A shared `event_id` deduplicates browser and server events. Calls time out after 4 s, never throw and are sent only after consent | [`lib/meta-capi.ts`](lib/meta-capi.ts) |
| **Technical SEO**: per-locale canonicals, `hreflang` sitemap with `x-default`, and JSON-LD (`LocalBusiness`, `Service`, `OfferCatalog`, `FAQPage`, `BreadcrumbList`, `AggregateRating`, `Review`), plus `robots` and `llms.txt` | [`app/sitemap.ts`](app/sitemap.ts), [`lib/metadata.ts`](lib/metadata.ts), [`components/JsonLd.tsx`](components/JsonLd.tsx) |
| **Local-SEO landing pages** for each service area and long-form guides, generated from typed data | [`lib/service-areas.ts`](lib/service-areas.ts), [`lib/odigoi.ts`](lib/odigoi.ts), [`app/[locale]/perioxes/[area]`](app/[locale]/perioxes/[area]) |
| **Before/after comparison slider** built on pointer events and `clip-path` | [`components/BeforeAfterShowcase.tsx`](components/BeforeAfterShowcase.tsx) |
| **Content tooling**: HEIC to web image conversion, i18n message migrations, and a smoke test that checks the translated HTML in the build output | [`scripts/`](scripts) |

## Project structure

```
app/
  [locale]/            # every page, statically generated per locale
    anakainiseis/      # renovation service pages
    erga/              # project case studies
    perioxes/[area]/   # service-area landing pages
    odigoi/[slug]/     # guides
  api/send/            # contact + wizard form endpoint
  media-fallback/      # dev/demo-only media proxy (see "Media" below)
  sitemap.ts, robots.ts
components/            # UI sections, forms, analytics and JSON-LD components
lib/                   # typed site data, analytics, Meta CAPI, SEO helpers
messages/              # el / en / ru translations (next-intl)
i18n/                  # routing + request config
scripts/               # content and i18n maintenance scripts
docs/                  # Meta CAPI and search-indexing notes
```

## Running locally

Requires Node.js 20 or later.

```bash
npm ci
cp .env.example .env.local   # every variable is optional for local work
npm run dev                  # http://localhost:3000
```

| Script | |
|---|---|
| `npm run dev` | Development server (Turbopack) |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint (`next/core-web-vitals` + `next/typescript`) |
| `npm run typecheck` | `tsc --noEmit` |

CI runs lint, typecheck and a production build on every push ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)).

Without `RESEND_API_KEY` the contact form returns a clean `503` instead of crashing. Analytics stays off until GTM/GA4 IDs are set. To try the cookie banner and the event flow without real IDs, set `NEXT_PUBLIC_ANALYTICS_DEBUG=true`, which adds an on-screen `dataLayer` panel.

### Media

The project photos and videos come to about 1 GB, so they are not in this repository. Requests for files under `/yliko/*` and `/Video/*` that are missing locally are rewritten to [`app/media-fallback`](app/media-fallback/[...path]/route.ts). That handler streams the file from the live site and supports `Range` requests, so videos can be seeked. Galleries therefore render normally on `npm run dev`. In production the files are on disk and always take priority. To turn the proxy off, set `MEDIA_FALLBACK_ORIGIN=`.

## About this repository

This repository exists for **public display**: to show the structure, code quality and engineering decisions behind the Filidis Group website. It is **not** the production project behind [filidisgroup.gr](https://filidisgroup.gr) and is not deployed. The production project is kept in a separate, private repository.

The display version was prepared from that work and differs from production:

- it has its own commit history; the production history is not included
- secrets, credentials, tracking IDs and the client's internal marketing documents are not included
- the project photos and videos are not included (see [Media](#media))
- it adds things that only exist for running it as a demo, such as the media fallback proxy

The business details in the content (address, phone numbers, project descriptions, published Google reviews) are the same public information shown on the live site.

## Rights

The source code is published to show my work. The brand, logo, text content and project photography belong to Filidis Group. No license is granted to reuse them.

Designed and developed by [Konstantinos Nasos](https://github.com/wifirnas).
