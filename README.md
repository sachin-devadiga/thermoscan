# ThermoScan — Thermal Inspection Services Website

A production-oriented, single-page marketing website for ThermoScan. The design
uses the supplied navy, blue and orange palette, Manrope headings, Inter body text
and restrained corporate motion. The supplied ThermoScan logo is used in the
navbar and footer, and as the source for the generated favicon and social image.

The site has the supplied phone, WhatsApp, email and logo configured. It is **not
yet fully launch-ready**: the canonical domain, street address, service area,
working hours, legal review and a live enquiry delivery integration remain
outstanding. Unverified fields stay explicit placeholders.

## Stack

- Next.js 16.4.6 (App Router, Turbopack build)
- React 19 and TypeScript 5
- Tailwind CSS 3
- Framer Motion 11 with premium hero stagger, scrolled navbar, thermal hotspots,
  service/why-us/process/gallery/footer motion and reduced-motion support
- React Hook Form, Zod 4 and `@hookform/resolvers`
- Lucide icons
- Playwright and axe-core for browser and accessibility checks

## Quick start

Prerequisite: **Node.js 20.9 or later** (Next.js 16 minimum).

```bash
npm ci
```

Copy `.env.example` to `.env.local`, then start the development server:

```bash
npm run dev
```

Open <http://localhost:3000>.

For a production build:

```bash
npm run build
npm start
```

`npm start` serves the build on port 3000 by default. Pass `-- -p 3010` to use a
different port.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build and type validation |
| `npm start` | Start the production build |
| `npm run lint` | ESLint with the Next.js core-web-vitals and TypeScript rules |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test:e2e` | Build, then run the Playwright suite |
| `npm run verify` | Typecheck, lint, build and Playwright suite |

The Playwright configuration uses the installed **Microsoft Edge** channel. If
Edge is unavailable, change `use.channel` in `playwright.config.ts` or install a
Playwright browser. The suite writes synthetic form data to `.e2e-data/` and
screenshots to `test-results/`; both are gitignored and may be deleted after a run.

## Environment variables

Copy `.env.example` to `.env.local`. Values prefixed with `NEXT_PUBLIC_` are
embedded into the static build and must be set again before rebuilding when they
change.

### Public business configuration

| Variable | Purpose | Configured default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used by metadata, Open Graph, sitemap and robots | `https://example.com` — still a placeholder |
| `NEXT_PUBLIC_COMPANY_NAME` | Business name shown in the navbar, footer and legal pages | `ThermoScan` |
| `NEXT_PUBLIC_SITE_NAME` | Site name used in page titles | `ThermoScan` |
| `NEXT_PUBLIC_PHONE_NUMBER` | Dialable phone number, including country code | `+918296630159` |
| `NEXT_PUBLIC_PHONE_DISPLAY` | Formatted phone number shown to visitors | `+91 82966 30159` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number in international format, digits only | `918296630159` |
| `NEXT_PUBLIC_WHATSAPP_MESSAGE` | Pre-filled WhatsApp message | `Hello ThermoScan, I would like to ask about a thermal imaging inspection.` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact email address | `thermoscan999@gmail.com` |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Instagram profile link | `https://www.instagram.com/thermoscan_official` |
| `NEXT_PUBLIC_YOUTUBE_URL` | YouTube channel link | `https://www.youtube.com/@thermoscan_official` |
| `NEXT_PUBLIC_BUSINESS_ADDRESS` | Business address | `[Add business address]` where applicable |
| `NEXT_PUBLIC_SERVICE_AREA` | Area served, or service-area note | `[Add service area]` |
| `NEXT_PUBLIC_WORKING_HOURS` | Working hours | `[Add working hours]` |

Phone, WhatsApp and email links only render when the configured value passes a
basic format check. The supplied defaults are used when no `.env.local` is present.
If contact values are removed, the interface shows bracketed placeholders and a
floating **Enquiry** link instead of inventing contact data.

The supplied phone number is rendered with India's country code as `+91 82966
30159`, as confirmed for international calling and WhatsApp. Confirm the number,
email and WhatsApp account remain under the business's control before launch.

### Server-only enquiry delivery

Configure **at least one** delivery method before inviting enquiries:

| Variable | Purpose |
| --- | --- |
| `ENQUIRY_WEBHOOK_URL` | HTTPS endpoint that receives the validated enquiry as JSON |
| `ENQUIRY_WEBHOOK_TOKEN` | Optional bearer token sent to the webhook |
| `ENQUIRY_STORE_DIR` | Relative directory for local JSONL storage; development or persistent single-server use only |

If neither delivery method is configured, the API returns `503` with code
`DELIVERY_NOT_CONFIGURED`. The form displays an honest failure message and never
shows a reference number.

If a webhook is configured, it must return a **2xx** response for the submission
to be treated as delivered. Timeouts, non-2xx responses and network failures
return `502` with code `DELIVERY_FAILED`.

The webhook receives:

```json
{
  "referenceId": "ENQ-1234ABCD",
  "submittedAt": "2026-01-01T12:00:00.000Z",
  "fullName": "Visitor name",
  "email": "visitor@example.com",
  "phoneNumber": "+441234567890",
  "propertyType": "House",
  "serviceId": "water-leakage",
  "propertyLocation": "Town or postcode",
  "message": "Description of the concern",
  "consent": {
    "granted": true,
    "agreedAt": "2026-01-01T12:00:00.000Z",
    "notice": "/privacy"
  },
  "source": {
    "page": "/",
    "userAgent": "Visitor user agent"
  }
}
```

`ENQUIRY_STORE_DIR` appends one JSON object per line to
`<ENQUIRY_STORE_DIR>/enquiries.jsonl`. The path must resolve inside the project
directory. The file contains personal data: protect it, restrict access, back it
up, and apply the retention policy described in the privacy notice. Local file
storage is **not** suitable for serverless deployment because the filesystem is
ephemeral; use the webhook or a durable database integration in that case.

The in-memory rate limiter is per server instance: five submissions per client IP
per ten-minute window. A multi-instance or serverless deployment should add a
distributed rate limit at the edge, WAF or database layer. `x-forwarded-for` is
trusted for client identification, so deploy behind a proxy that overwrites the
header.

## Business content

The site keeps content and presentation separate:

- `src/data/business.ts` — environment-driven company and contact configuration
- `src/data/services.ts` — six survey scopes, limitations and next-step wording
- `src/data/faqs.ts` — eight FAQs focused on limitations and expectations
- `src/data/gallery.ts` — illustrative gallery metadata and honesty captions
- `src/data/videos.ts` — selected ThermoScan YouTube clips and neutral captions
- `src/app/privacy/page.tsx` — template privacy notice; legal review required
- `src/app/terms/page.tsx` — template inspection terms; legal review required
- `src/app/image-credits/page.tsx` — image sources and licences

Services, FAQs, gallery captions and legal text are deliberately cautious. Keep
the distinction between a thermal **observation** and a confirmed diagnosis if
the wording is edited. Do not add guarantees, verified leak claims, savings
figures, certifications, years in business, customer counts or testimonials
without evidence and permission.

The company name, logo, phone, WhatsApp number, email and the Instagram and
YouTube profiles are supplied and configured as defaults in
`src/data/business.ts`. The canonical site URL, street address, service area,
working hours, legal entity and registration details, and insurance have not been
supplied. They remain placeholders, are omitted, or are explicitly flagged for
confirmation.

The logo is used as supplied from `public/logo.jpeg`. It includes a baked-in
wordmark and tagline, so the navbar and footer show it as a small brand badge with
the business name beside it. The full lock-up is used in the generated social
image.

## Enquiry form behaviour

- Client and server validation use the same Zod schema.
- Required fields have programmatic labels, `aria-invalid` and error associations.
- Errors are announced; success and failure regions use live-region semantics.
- A hidden honeypot field rejects automated submissions.
- Request bodies over 20 KB return `413`.
- Malformed JSON returns `400`.
- Invalid fields return `422` with field errors.
- Repeated submissions return `429` with `Retry-After`.
- Success is shown only after the webhook or local JSONL write succeeds.
- The success state includes a server-generated reference number.
- Submission does not confirm an appointment or create a contract.

## Imagery and video

Photographs are illustrative:

- Pexels stock photography used under the Pexels licence.
- One CC0 thermal reference image by Jim D'Aloisio, via Wikimedia Commons.

Every relevant photograph is labelled as illustrative in the interface. The
gallery does not use fabricated before/after pairs. Sources and licence links are
listed at `/image-credits`.

The gallery also includes three short clips published on the ThermoScan YouTube
channel. Thumbnails are stored locally; the YouTube player is not requested until
a visitor presses play, and playback uses the privacy-enhanced
`youtube-nocookie.com` domain. The clips remain hosted by YouTube. Instagram Reels
are linked from the contact panel and footer, but individual Reels are not embedded
until their direct post URLs are supplied.

If real project images are added, record written client permission, remove the
illustrative label only where accurate, update the captions and add the image to
the credits page. Do not present stock imagery as a client project or verified
result.

The supplied ThermoScan logo in `public/logo.jpeg` is a business brand asset, not
stock photography. It is used in the navbar, footer, generated favicon and
generated social image.

## SEO and metadata

- Canonical URL, Open Graph and Twitter metadata in `src/app/layout.tsx`
- Generated Open Graph image at `/opengraph-image`, branded with the supplied logo
- Generated icon at `/icon`, derived from the supplied logo
- `robots.txt` with `/api/` disallowed
- `sitemap.xml` containing the canonical homepage
- Legal pages are `noindex, follow`
- Local business structured data is intentionally omitted until verified details exist

Set `NEXT_PUBLIC_SITE_URL` to the final public origin and rebuild. The default
`https://example.com` is a placeholder, not a live domain.

## Accessibility and motion

- Semantic landmarks, heading order, lists and form labels
- Skip-to-content link and visible focus treatment
- Keyboard-tested service dialog and mobile navigation
- Reduced-motion handling through Framer Motion, `motion-safe` utilities and
  Tailwind `motion-reduce` classes
- Hero stagger, thermal core/hotspot SVG animation and process connector motion are
  disabled with `prefers-reduced-motion`
- Video cards load YouTube only on activation; play-button motion is disabled when
  reduced motion is requested
- No scroll hijacking, autoplay video, flashing effects or game-like visuals
- Automated axe scan for critical and serious WCAG A/AA issues

The automated scan is not a substitute for manual testing with a screen reader,
keyboard-only use, zoom or real mobile devices.

## Deployment

### Vercel or another serverless platform

1. Push the project to a Git repository and import it.
2. Set `NEXT_PUBLIC_SITE_URL`, the business variables and
   `ENQUIRY_WEBHOOK_URL`/`ENQUIRY_WEBHOOK_TOKEN`.
3. Do not rely on `ENQUIRY_STORE_DIR` for durable delivery on serverless hosting.
4. Deploy and submit a real test enquiry through the live form; confirm the
   webhook or CRM received it and that the reference number appears.
5. Verify the production headers, canonical URL, Open Graph image, sitemap and
   robots output.

### Node server or container

1. Run `npm ci` and `npm run build`.
2. Set the environment variables in the process manager or container secrets.
3. Run `npm start` behind a TLS-terminating reverse proxy.
4. If using local JSONL storage, mount a persistent volume and back it up.
5. Protect `.data` (or the configured directory) from public access.

The app sets `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
`Permissions-Policy`, `Cross-Origin-Opener-Policy` and, in production, HSTS.
Review these headers against the final hosting provider and any embedded tools.

## Security and dependency status

- All form input is validated again on the server; client validation is not trusted.
- Enquiry delivery secrets are server-only.
- Webhook delivery has a 10-second timeout and requires a 2xx response.
- Local store paths are constrained to the project directory.
- Rate limiting, streamed body-size limits, honeypot rejection and no-store API
  responses are implemented.
- `npm audit` reported **0 vulnerabilities** after the Next.js 16 / React 19 / Zod 4 upgrade at the time of this handover.
- Re-run `npm audit`, `npm run lint`, `npm run typecheck` and `npm run test:e2e` as part of regular maintenance.

## Launch checklist

- [ ] Replace the remaining bracketed placeholders: address, service area and working hours, if they are to be published.
- [ ] Set the final canonical `NEXT_PUBLIC_SITE_URL` and rebuild.
- [ ] Configure and live-test webhook delivery; confirm a real reference number.
- [ ] Test the supplied phone, WhatsApp and email links on a real handset.
- [ ] Confirm the Instagram and YouTube profiles remain under the business's control and update them if the handles change.
- [ ] Confirm the business owns or has permission to publish each embedded video clip.
- [ ] Review the privacy notice for embedded YouTube playback in the operating jurisdiction.
- [ ] Confirm the supplied logo is the approved brand asset and obtain a vector or icon-only version if available.
- [ ] Confirm service coverage, access assumptions, pricing process and response times.
- [ ] Have the privacy notice, terms, retention policy, liability wording and complaints route reviewed by a qualified adviser for the operating jurisdiction.
- [ ] Confirm the legal entity, registration, insurance and any claimed qualifications.
- [ ] Replace illustrative imagery only with licensed, permissioned project images and update credits.
- [ ] Add a distributed rate limit and bot protection appropriate to the hosting platform.
- [ ] Run the site on current Chrome, Edge, Firefox and Safari, plus a real iOS and Android device.
- [ ] Complete a manual screen-reader, keyboard and zoom review.
- [ ] Decide whether analytics or marketing cookies are needed; if so, add consent controls and update the privacy notice.

## Project structure

```text
src/
  app/
    api/enquiries/route.ts   Server validation, spam controls, delivery
    privacy/                 Template privacy notice
    terms/                   Template inspection terms
    image-credits/           Source and licence register
    layout.tsx               Fonts, metadata, skip link
    page.tsx                 One-page composition
    opengraph-image.tsx      ThermoScan social image using the supplied logo
    icon.tsx                 Generated favicon derived from the supplied logo
    robots.ts                Robots policy
    sitemap.ts               Sitemap
  components/                Section and interaction components
  data/                      Business, service, FAQ, gallery and video content
  lib/                       Validation and utility helpers
public/videos/               Locally hosted video thumbnails
tests/site.spec.ts           Playwright end-to-end and axe checks
```

## Licence and disclaimer

The website code is provided for the client project. Photography and fonts retain
their respective licences described at `/image-credits`. Thermal imaging is a
screening tool: findings are observations, not proof of moisture, a leak, a
structural defect or a successful repair. No result, saving or outcome is
guaranteed by this website.
