# Search indexing — filidisgroup.gr

Greek is the primary language (unprefixed URLs). English (`/en/…`) and Russian (`/ru/…`) are also indexable with `hreflang` + per-locale canonicals.

## Canonical host

| Setting | Value |
|---------|--------|
| Canonical | `https://filidisgroup.gr` (apex) |
| Env | `NEXT_PUBLIC_SITE_URL=https://filidisgroup.gr` |
| www | Permanent redirect `www.filidisgroup.gr` → apex (see `next.config.ts`) |

Do **not** submit Vercel preview URLs to Search Console. Keep production env on the apex URL only.

Sitemap (live): [https://filidisgroup.gr/sitemap.xml](https://filidisgroup.gr/sitemap.xml)  
Robots: [https://filidisgroup.gr/robots.txt](https://filidisgroup.gr/robots.txt)

## Index vs do not index

### Allow / submit via sitemap (all three locales via hreflang)

| Priority | Paths |
|----------|--------|
| P0 | `/` |
| P0 | `/anakainiseis/spitiou`, `/kouzinas`, `/mpaniou`, `/airbnb`, `/xenodocheiou`, `/epaggelmatikou-chorou` |
| P0 | `/erga` + completed projects (Nikaia, Glyfada, Kamina, Androutsou, Kallithea) |
| P1 | `/epikoinonia`, `/ependytika-programmata`, `/etaireia` |
| P1 | `/erga/project-akadimia-platonos` |
| P2 | `/oroi-xrisis`, `/politiki-aporritou` |

Submit **one sitemap** — do not hand-submit every URL. Optional: URL Inspection on P0 Greek URLs only if they stay “not on Google” after sitemap processing.

### Do not index / do not submit

| Case | How |
|------|-----|
| `/api/*` | `Disallow: /api/` in `robots.txt` |
| `/erga/project-upcoming` | 301 → Akademía; omitted from sitemap |
| 404 / not-found | `robots: noindex, follow` |
| Preview / staging hosts | Never add in GSC/Bing |
| Query variants (`?interest=…`) | Canonical stays the clean path |

## Google Search Console

1. Prefer a **Domain** property for `filidisgroup.gr` (covers apex + www).
2. Verify via DNS TXT (or the method GSC offers).
3. Confirm www → apex 301 in a browser (open `https://www.filidisgroup.gr` → lands on apex).
4. **Sitemaps** → submit `https://filidisgroup.gr/sitemap.xml`.
5. Wait until status is Success; fix reported errors.
6. **URL Inspection** (optional, P0 Greek first): home, top renovations, 1–2 projects → Request indexing only if needed.
7. After a few days: **Pages** report — watch for unexpected hosts, duplicate www, or thin 404s.

## Bing Webmaster Tools

1. Import from Google Search Console, or verify the site separately.
2. Submit the same sitemap: `https://filidisgroup.gr/sitemap.xml`.
3. Spot-check coverage after Bing processes the sitemap.

## Checklist

Do these **after** deploying the indexing code changes (apex host, `Disallow: /api/`, 404 `noindex`, www→apex redirect).

- [ ] Production `NEXT_PUBLIC_SITE_URL=https://filidisgroup.gr`
- [ ] Deploy includes current sitemap / robots / i18n pages
- [ ] Open [https://filidisgroup.gr/robots.txt](https://filidisgroup.gr/robots.txt) — expect `Disallow: /api/` and sitemap URL on apex
- [ ] Open [https://filidisgroup.gr/sitemap.xml](https://filidisgroup.gr/sitemap.xml) — expect HTTP 200 with Greek URLs + hreflang alternates (not 500)
- [ ] www → apex 301 works (`https://www.filidisgroup.gr` → apex)
- [ ] GSC Domain property verified — [Google Search Console](https://search.google.com/search-console)
- [ ] Sitemap submitted in GSC: `https://filidisgroup.gr/sitemap.xml`
- [ ] Sitemap submitted in Bing Webmaster Tools (import GSC or add manually)
- [ ] P0 Greek URLs inspected if still missing after crawl
- [ ] No preview URLs added as properties

**Note:** Live production previously returned **500** for `/sitemap.xml` while `/robots.txt` worked. After deploy, confirm the sitemap returns 200 before submitting it in GSC/Bing.

## Related code

- [`lib/site.ts`](../lib/site.ts) — `CANONICAL_SITE_URL`, `getSiteUrl()`
- [`lib/metadata.ts`](../lib/metadata.ts) — canonical + hreflang
- [`app/sitemap.ts`](../app/sitemap.ts)
- [`app/robots.ts`](../app/robots.ts)
- [`next.config.ts`](../next.config.ts) — www → apex redirect
