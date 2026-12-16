# Meta Pixel + Conversions API Setup Guide

The site already fires `generate_lead` (form submitted successfully) and `phone_click` (phone link) to the `dataLayer`, and only after the cookie banner's **Αποδοχή**. Meta tracking reuses those events:

```text
Browser:  dataLayer → GTM → Meta Pixel (Lead / Contact / PageView)  ─┐
                                                                    ├─ same event_id → Meta deduplicates
Server:   /api/send → Conversions API (Lead, hashed email/phone)   ─┘
```

| Site event | Meta event | Sent by |
|---|---|---|
| Page view | `PageView` | GTM (browser) |
| `generate_lead` | `Lead` (+ `content_name` = `project_wizard` / `epikoinonia`) | GTM (browser) **and** `/api/send` (server) |
| `phone_click` | `Contact` | GTM (browser) |
| `contact_click` | — not sent (CTA click, too noisy for optimization) | — |

**Consent:** No consent → no Pixel and no CAPI call. The forms only send `metaEventId` to `/api/send` when consent is `granted` ([`lib/analytics.ts`](../lib/analytics.ts) → `hasAnalyticsConsent()`), and the server sends CAPI only when `metaEventId` is present ([`app/api/send/route.ts`](../app/api/send/route.ts), [`lib/meta-capi.ts`](../lib/meta-capi.ts)).

---

## Part A — Meta Business (once)

1. [Events Manager](https://business.facebook.com/events_manager2) → **Connect data** → **Web** → name `Filidis Group` → copy the **Pixel / Dataset ID**.
2. Business Settings → **Brand safety** → **Domains** → add `filidisgroup.gr` → verify with the **DNS TXT** record.
3. Events Manager → your Pixel → **Settings** → **Conversions API** → **Generate access token**. Treat it as a secret.
4. Events Manager → **Aggregated Event Measurement** → priority 1 `Lead`, priority 2 `Contact`.

## Part B — Environment (AWS Amplify → Hosting → Environment variables)

| Variable | Value | Notes |
|---|---|---|
| `META_PIXEL_ID` | Pixel / Dataset ID | server only |
| `META_CAPI_ACCESS_TOKEN` | token from A3 | **secret**, never `NEXT_PUBLIC_` |
| `META_GRAPH_API_VERSION` | e.g. `v21.0` | bump to the current Graph API version |
| `META_CAPI_TEST_EVENT_CODE` | `TEST…` from Events Manager → Test events | **testing only**, remove in production |

Without `META_PIXEL_ID` + `META_CAPI_ACCESS_TOKEN` the CAPI code stays inactive. Redeploy after changing env vars.

**Amplify note:** Amplify console variables are only available at build time. For the `/api/send` server runtime they must end up in a `.env.production` file during the build, e.g. in the build spec: `env | grep -e ^META_ -e ^RESEND_ -e ^CONTACT_EMAIL_TO >> .env.production` before `npm run build`. The CAPI call is awaited (not `after()`) because the Amplify Lambda can freeze after the response is sent.

## Part C — GTM (container `GTM-XXXXXXX`)

### C1. Variables (Data Layer Variable, Version 2)

- `DLV - event_id` → Data Layer Variable Name `event_id`
- `DLV - form_name` → Data Layer Variable Name `form_name`

### C2. Tags (Custom HTML)

**`Meta - Base + PageView`**

```html
<script>
if (!window.__filidisMetaPV) {
  window.__filidisMetaPV = true;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', 'YOUR_PIXEL_ID');
  fbq('track', 'PageView');
}
</script>
```

- Triggers: **All Pages** and Custom Event **`consent_update`** (same pattern as the Google Tag)
- Advanced Settings → Tag firing options: **Once per event** (not "Once per page")
- Consent Settings → **Require additional consent** → `ad_storage`

> **Why the `window.__filidisMetaPV` guard instead of "Once per page":** on page load the tag is blocked by consent (`ad_storage` still denied at `gtm.js`). With "Once per page", GTM treated that blocked attempt as used, so the tag never fired on the later `consent_update`. The in-code guard keeps a single `PageView` per page load even if both triggers fire.

**`Meta - Lead`**

```html
<script>
fbq('track', 'Lead', { content_name: {{DLV - form_name}} }, { eventID: {{DLV - event_id}} });
</script>
```

- Trigger: Custom Event `generate_lead`
- Tag Sequencing: fire `Meta - Base + PageView` before this tag
- Consent: require `ad_storage`

**`Meta - Contact`**

```html
<script>
fbq('track', 'Contact');
</script>
```

- Trigger: Custom Event `phone_click`
- Tag Sequencing: fire `Meta - Base + PageView` before this tag
- Consent: require `ad_storage`

**Do not** add a History Change trigger. The Pixel tracks App Router (pushState) navigations as `PageView` by itself. Confirm this in Part D.

Preview → test → **Publish** as version `Meta Pixel v1`.

## Part D — Testing

Use Chrome + [Meta Pixel Helper](https://chromewebstore.google.com/detail/meta-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc) + Events Manager → **Test events** (with `META_CAPI_TEST_EVENT_CODE` set).

1. **Decline:** Incognito → **Απόρριψη** → submit a form. Pixel Helper shows nothing. The `/api/send` request body has no `metaEventId`. Test events stays empty.
2. **Accept:** Incognito → **Αποδοχή** → one `PageView`. Navigate 2–3 pages: exactly **one** `PageView` per page.
3. **Phone:** click a phone number → `Contact`.
4. **Lead:** submit `/el/ektimisi`. Test events shows `Lead` from **Browser** and **Server** with the same event ID, marked as deduplicated. Event Match Quality should be about 6 or higher.
5. **Failure safety:** with a wrong token the form still succeeds and the email arrives. Server logs show only a `[meta-capi]` error line.
6. Production: remove `META_CAPI_TEST_EVENT_CODE` and redeploy. After 24–48h, Events Manager → Lead should list both Browser and Server sources.

## Part E — Ads Manager

1. Events Manager → **Custom conversions**:
   - `Lead – Wizard`: event `Lead`, rule: event parameter `content_name` = `project_wizard`
   - `Lead – Επικοινωνία`: event `Lead`, `content_name` = `epikoinonia`
2. Campaign: objective **Leads** → conversion location **Website** → optimize for `Lead – Wizard`. If volume is very low, use plain `Lead`.
3. Landing page: `https://filidisgroup.gr/el/ektimisi`
4. Avoid **Instant Forms**. They bring volume but low-quality renovation leads.
5. Don't edit the campaign for 7–10 days (learning phase). Expect roughly 5–20 leads/week, not the 50/week Meta suggests.
