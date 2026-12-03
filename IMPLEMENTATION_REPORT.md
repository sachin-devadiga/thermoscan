# Implementation Report — ThermoScan Website

**Date:** 20 November 2026  
**Project:** `thermoscan`  
**Deliverable:** Redesigned single-page thermal imaging website and production-oriented enquiry flow

## 1. Executive status

The existing dark, cinematic HUD-style site was replaced with a restrained
corporate design matching the supplied palette and typography brief. The homepage
now contains all required sections, a cautious service narrative, illustrative
image disclosures, a video library, an accessible FAQ and service presentation, a
validated enquiry form, conditional contact actions, SEO metadata and legal
template pages.

**Premium animation upgrade:** Motion class names and CSS keyframes were added;
hero is fully upgraded; scroll triggers; service cards, gallery, why-us, process,
CTA, contact form, WhatsApp buttons, footer and Back-to-top are animated;
`prefers-reduced-motion` respected.

The supplied ThermoScan name, logo, phone (`+91 82966 30159`), WhatsApp number,
email (`thermoscan999@gmail.com`) and the `@thermoscan_official` Instagram and
YouTube profiles are configured. **Current state:** the application builds
cleanly, lint is warning-free and all 12 browser tests pass. It is **not
launch-ready as a real business site** because the canonical domain, street
address, service area, working hours, legal review and a live delivery integration
are still outstanding. The site remains honest about those gaps: unsupplied
address/hours fields render as bracketed placeholders, and an unconfigured enquiry
form returns a visible failure rather than a fake success.

## 2. What was delivered

### Brand and layout

- Exact supplied palette: `#142B45` navy, `#0B1929` midnight, `#2463A6` blue,
  `#F47B35` orange, `#FFFFFF`, `#F4F6F8`, `#E2E8F0`, `#172B40`, `#64748B`.
- Navy-dominant surfaces, white/mist content sections, orange reserved for primary
  actions and thermal accents.
- Manrope headings and Inter body text through `next/font`.
- Responsive type scale, consistent spacing, cards, section rules and the supplied
  ThermoScan logo in the navbar/footer.
- Supplied logo-derived generated favicon and a ThermoScan-branded Open Graph image
  that uses the full logo lock-up.
- No fake HUD telemetry, temperature readouts, glowing futuristic controls,
  before/after slider or gaming-style effects.

### Required sections

1. Sticky navigation with active-section state and mobile overlay menu
2. Hero with illustrative image and thermal reference card
3. Problem awareness section
4. About the service
5. Six service scopes with accessible detail dialogs
6. Four-step process
7. Why choose us
8. Illustrative gallery with disclosure captions
9. Video library from the business YouTube channel
10. Eight qualified FAQs
11. Contact call-to-action
12. Enquiry form with contact panel
13. Footer with legal and image-credit links
14. Conditional floating contact control

### Content integrity

- The supplied values are used exactly: the ThermoScan name and logo, phone
  `+91 82966 30159`, WhatsApp `918296630159`, email
  `thermoscan999@gmail.com`, the `@thermoscan_official` Instagram and YouTube
  profiles, and the three public YouTube clips referenced by the video library.
- No other registration number, street address, working hours, service area,
  certification, insurance detail, years-in-business, statistic, testimonial or
  project image was invented.
- Unsupplied values use clearly visible placeholders such as
  `[Add service area]` and `[Add working hours]`, or are omitted.
- Services and FAQs distinguish thermal observations from confirmed moisture,
  leaks or structural defects. No guarantee, diagnosis or outcome claim is made.
- Every stock or reference image is labelled illustrative in the interface.
- The gallery uses no fabricated before/after comparison.
- Legal pages are explicitly marked as templates requiring review.

### Interaction

- Mobile navigation is an absolute overlay under the sticky header, preventing
  anchor offset errors when the menu closes.
- Active navigation state uses `IntersectionObserver`.
- Service details use a native `<dialog>` with focus handling and Escape close.
- FAQ uses native `<details>`/`<summary>` disclosures.
- Framer Motion reveals respect `prefers-reduced-motion`.
- No scroll hijacking or autoplay media.
- Phone, WhatsApp and email actions render when the configured value passes
  validation. The supplied defaults are used when no `.env.local` is present.
- Instagram and YouTube links render in the contact panel and footer and open in a
  new tab with `rel="noopener noreferrer"`.
- The video library uses three local YouTube thumbnails and loads YouTube only after
  a visitor presses play; hover movement, image hover and the play-button pulse are
  disabled with `prefers-reduced-motion`.
- Without contact details, the floating control becomes an **Enquiry** link and
  never emits a fake `tel:` or `wa.me` URL.

### Enquiry form and API

- Shared Zod schema for client and server validation.
- React Hook Form state handling with loading, success, delivery failure,
  validation failure, timeout and network failure states.
- Accessible labels, required indicators, `aria-invalid`, `aria-describedby`,
  live-region status and focus movement to the result.
- Hidden honeypot, streamed 20 KB request-body limit, malformed JSON handling and
  in-memory rate limit.
- Server-side validation and consent recording.
- Configurable webhook delivery with a 10-second timeout and optional bearer token.
- Optional local JSONL storage, constrained to the project directory.
- Success is reported only after a 2xx webhook response or a completed JSONL write.
- No delivery configured returns `503 DELIVERY_NOT_CONFIGURED`.
- Delivery failure returns `502 DELIVERY_FAILED`.
- Successful responses include a generated `ENQ-XXXXXXXX` reference.
- Form copy states that submission does not confirm an appointment or contract.

### SEO, metadata and legal pages

- `layout.tsx` metadata with configurable site name, canonical URL, Open Graph and
  Twitter card.
- Generated `/opengraph-image` and `/icon` PNG routes using the supplied logo.
- `robots.txt` with `/api/` disallowed.
- `sitemap.xml` containing the canonical homepage.
- `/privacy`, `/terms` and `/image-credits` pages.
- Legal pages use `noindex, follow`.
- No LocalBusiness JSON-LD was added because verified business details do not exist.
- Pexels and CC0 image sources are documented, including links to the licences.

### Accessibility and security

- Skip link, semantic landmarks, one `h1`, ordered headings and valid list markup.
- Corrected contrast tokens, including placeholder text in the unconfigured
  footer state.
- Keyboard-tested service dialog and mobile navigation.
- Axe scan reports no critical or serious WCAG A/AA violations on the homepage.
- Security headers include `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and HSTS in
  production.
- Webhook secrets remain server-only.
- Local store paths cannot escape the project directory.
- Dependency stack upgraded from Next.js 14.2.24 to Next.js 16.4.6, React 19.3.1
  and Zod 4.6.7 to close known production advisories.
- ESLint migrated from the removed `next lint` command to the ESLint CLI with a
  flat config.
- Unused `canvas-confetti` dependency removed.

## 3. Verification performed

| Check | Result |
| --- | --- |
| `npm run typecheck` (`tsc --noEmit`) | Passed |
| `npm run lint` (ESLint 9.39.5, flat config) | Passed with no errors or warnings |
| `npm run build` (Next.js 16.4.6, Turbopack) | Passed |
| `npm run test:e2e` (12 tests, Microsoft Edge) | 12/12 passed |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npm audit` (full tree) | 0 vulnerabilities |

Production build routes: `/`, `/api/enquiries`, `/icon`, `/image-credits`,
`/opengraph-image`, `/privacy`, `/robots.txt`, `/sitemap.xml`, `/terms`.

### Browser tests covered

1. All required section headings render.
2. Every image completes loading with a non-zero natural width.
3. No console errors or page errors.
4. No horizontal overflow at desktop or mobile width.
5. Desktop navigation anchors and core call-to-action links work.
6. Mobile menu opens, moves focus, navigates to FAQ, closes with Escape and leaves
   no horizontal overflow.
7. Service dialog opens, traps keyboard use and closes with Escape.
8. FAQ disclosures expose their answers.
9. Supplied phone, international WhatsApp, email, Instagram and YouTube links
   render with the expected values and new-tab attributes; no contact placeholders
   remain.
10. Video library shows three local thumbnails and begins YouTube playback only on
    demand; the frame has the expected title and no player is loaded before click.
11. Form validates required fields and associates errors with inputs.
12. Form shows success only after the API stores the enquiry, including reference
    number and persisted JSONL content.
13. Privacy, terms and image-credit pages render; the credits page documents video
    assets.
14. SEO endpoints and generated social assets respond: canonical and social tags,
    sitemap XML, robots text, PNG Open Graph image and PNG icon.
15. Homepage axe scan reports no critical or serious violations.

The test suite was run against the production build with no `.env.local`, using the
supplied contact defaults and the local JSONL test store. The phone, WhatsApp,
email, Instagram, YouTube, video-library and on-demand playback paths are asserted
explicitly rather than conditionally.

### Direct API checks

A production build was started without delivery configuration, then exercised
directly:

| Case | Result |
| --- | --- |
| Valid enquiry, no delivery configuration | `503 DELIVERY_NOT_CONFIGURED` |
| Honeypot field populated | `400 SPAM_REJECTED` |
| Invalid payload | `422 VALIDATION_FAILED` |
| Malformed JSON | `400 INVALID_JSON` |
| Body over 20 KB | `413 PAYLOAD_TOO_LARGE` |
| Chunked body over 20 KB without `Content-Length` | `413 PAYLOAD_TOO_LARGE` |
| Sixth request from one IP | `429 RATE_LIMITED`, `Retry-After: 600` |
| Webhook returns 2xx | `200`, reference ID returned |
| Webhook returns 503 | `502 DELIVERY_FAILED`, no reference ID |

The webhook checks used a local mock receiver. The received request included the
expected JSON fields and `Authorization: Bearer <token>`.

### Visual review

Desktop section captures, a 1440px gallery/video capture, a mobile YouTube-loaded
capture and a 1440px YouTube-loaded capture were reviewed after the logo, video and
premium animation integration. The video library renders three vertical cards with
local thumbnails and a clearly visible play-button ring; pressing the first play
button loads the expected `youtube-nocookie` frame in both desktop and mobile
widths. Premium motion is present in the hero, thermal scan/hotspots, service and
why-us cards, process timeline, gallery hovers, footer links, Back-to-top and
floating buttons; reduced-motion disables the custards of it. Layout and spacing
remain sound and there was no horizontal overflow. A full-page mobile Chromium
capture above 16,384 px duplicated content; DOM inspection confirmed one `h1`, one
header and 10 main sections, so this was a capture artifact rather than page
duplication. It was not treated as a site defect.

## 4. Tested vs. untested

### Verified

- TypeScript, lint, production build and dependency audit.
- Configured rendering of the supplied ThermoScan name, logo, phone, WhatsApp,
  email, YouTube profiles and video thumbnails with no `.env.local` present.
- Desktop and mobile-width navigation, anchor scrolling, dialogs, FAQs, CTAs and
  responsive overflow.
- Hero stagger, thermal hotspots, premium service/process/footer animations.
- Client validation, accessible error associations and browser-visible states.
- Local JSONL delivery, persisted payload and reference ID.
- Webhook success and failure handling against a local mock.
- API unconfigured, spam, validation, JSON, size (including chunked bodies) and
  rate-limit responses.
- Image loading, illustrative labels, credits page, SEO routes and axe scan.
- `tel:+918296630159`, `https://wa.me/918296630159`,
  `mailto:thermoscan999@gmail.com`, the Instagram profile and the YouTube channel
  hrefs; the video library has three local thumbnails and three `youtube-nocookie`
  embed srcs; no fictional contact details remain.
- Video library DOM and on-demand activation: the test loads `/`, asserts three
  play buttons and no initial YouTube frame, then clicks the first play button and
  checks the resulting iframe title and src. No video is played in the automated
  suite.

### Not verified / still dependent on third parties

- **Actual YouTube playback:** the on-demand activation is tested, but an iframe
  request is aborted in Playwright, so playback, autoplay, performance and YouTube
  embed behaviour are not exercised in the automated suite.
- **Real contact handling:** no live call, WhatsApp conversation or email delivery
  was performed. The supplied links and pre-filled message are asserted only at the
  markup level.
- **Video rights and permissions:** the business's YouTube channel is the supplied
  source, but final permission for showing or embedding its clips must be confirmed
  before launch.
- **Real webhook/CRM/email integration:** only a local mock receiver was tested. The
  chosen production provider, its authentication, retry behaviour and data
  handling have not been exercised.
- **Deployment:** no Vercel, container or other hosting deployment was performed.
  Production headers, TLS, DNS, environment injection and serverless filesystem
  behaviour remain to be confirmed on the target platform.
- **Real devices and browsers:** tests used Microsoft Edge, with a 390 × 844 mobile
  viewport rather than a physical phone. Firefox, Safari, iOS and Android were not
  run.
- **Manual assistive technology:** no screen-reader or switch-control session was
  performed; automated axe checks do not replace it.
- **Performance:** no Lighthouse or load test was performed. Static generation,
  local optimised images and AVIF/WebP configuration are in place, but field
  performance is unmeasured.
- **Legal and regulatory review:** privacy, terms, retention, liability, insurance,
  complaints and jurisdiction wording are templates only.
- **Real project imagery:** no client-owned photographs or verified matched
  thermal/visible pairs were available. The gallery is entirely illustrative; the
  YouTube clips are supplied business-channel assets, not client projects.
- **Business claims:** no qualifications, certifications, insurance, service
  coverage, response times, prices or statistics have been verified.
- **Multi-instance rate limiting and bot protection:** the built-in limiter is
  in-memory and per instance; no edge/WAF or distributed store was configured.
- **Analytics/consent:** no analytics or marketing cookies are implemented, so no
  consent-management flow exists.
- **Structured data:** no local-business schema was added because the underlying
  business data is unverified.

## 5. Known limitations and engineering notes

- The local JSONL store is suitable for development or a single persistent server.
  It is not durable on serverless hosting and contains personal data.
- The in-memory rate limiter resets on process restart and does not coordinate
  across instances.
- `x-forwarded-for` is trusted; deploy behind a proxy that overwrites it.
- No Content-Security-Policy is configured because the framework, fonts and motion
  runtime would require a carefully tested nonce/hash policy. This should be added
  at deployment hardening if required.
- The sitemap contains only the homepage; legal pages are intentionally noindex.
- The supplied logo is a 1254 × 1254 raster JPEG lock-up with a baked-in wordmark
  and tagline. At the 48px navbar/footer size the wordmark is not legible, so the
  adjacent text carries the brand name; the full lock-up is used at 300px in the
  social image. A vector or icon-only asset would improve small-size sharpness.
- The video library depends on YouTube for the player after activation. Independently
  stored thumbnails and the on-demand test make the section usable if a third-party
  video host changes, but actual YouTube availability is an operational risk.
- Individual Instagram Reels are not embedded because the public profile does not
  expose direct Reel URLs without login. Once their Reel post URLs are supplied, the
  component can embed them the same way.
- The mobile full-page screenshot limitation is a Chromium capture artifact at very
  tall page heights, not a DOM duplication issue.
- `npm install` prints the normal end-of-support notice for ESLint 9; ESLint 10 is
  not declared as a peer by some plugins bundled with `eslint-config-next` 16.4.6.
  The installed lint stack passes and the audit is clean.

## 6. Files of note

| File | Role |
| --- | --- |
| `README.md` | Setup, configuration, delivery, deployment and launch checklist |
| `src/app/page.tsx` | Homepage composition |
| `src/app/layout.tsx` | Fonts, metadata, viewport and skip link |
| `src/app/api/enquiries/route.ts` | Validation, spam controls, rate limit and delivery |
| `src/data/business.ts` | Environment-driven business and contact configuration |
| `src/data/services.ts` | Six cautious service definitions |
| `src/data/faqs.ts` | Eight FAQs |
| `src/data/gallery.ts` | Illustrative gallery metadata |
| `src/data/videos.ts` | YouTube clip references, neutral captions and watch links |
| `src/components/VideoCard.tsx` | On-demand YouTube-embed video cards |
| `src/components/Hero.tsx` | Premium hero with motion |
| `src/components/Navbar.tsx` | Sticky, scrolled and animated navigation |
| `src/components/ServicesSection.tsx` | Animated survey cards |
| `src/components/GallerySection.tsx` | Animated gallery and video library |
| `src/components/WhyChooseUs.tsx` | Animated why-us cards |
| `src/components/ProcessSection.tsx` | Animated process timeline |
| `src/components/ContactSection.tsx` | Accessible form and result states |
| `src/components/Footer.tsx` | Animated footer |
| `src/components/BackToTopButton.tsx` | Back-to-top motion |
| `src/components/WhatsAppButton.tsx` | Animated floating contact controls |
| `tailwind.config.ts` | Premium animation keyframes/timeline systems |
| `tests/site.spec.ts` | Browser, form, SEO and axe tests |
| `.env.example` | Complete environment template |
| `next.config.mjs` | Security headers and image configuration |
| `eslint.config.mjs` | ESLint flat configuration |

## 7. Required before go-live

1. Set the final `NEXT_PUBLIC_SITE_URL` and add the remaining address, service-area
   and working-hours values if they are to be published.
2. Configure and live-test a production webhook or durable database delivery path.
3. Confirm the supplied phone, WhatsApp and email links on real devices, and verify
   the Instagram and YouTube profiles remain current.
4. Complete and legally review the privacy notice and inspection terms.
5. Verify the legal entity, insurance, registrations, service area and any claimed
   qualifications.
6. Confirm final approval of the supplied logo and obtain a vector or icon-only
   version if available.
7. Replace illustrative imagery only with permissioned project images and update
   `/image-credits`.
8. Add distributed rate limiting and appropriate bot protection for the hosting
   environment.
9. Run real-browser, real-device, screen-reader and performance checks on the
   deployed site.
10. Decide whether analytics or marketing cookies are required and update consent
    and privacy wording accordingly.

No feature in this report is claimed as tested beyond the evidence described
above.
