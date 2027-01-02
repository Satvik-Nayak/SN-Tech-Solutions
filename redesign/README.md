# SN Tech Solutions 2.0 — redesign preview

An independent redesign of the existing SN Tech Solutions website. **No production site, domain, repo branch or Cloudflare resource has been modified.** Original logo, company profile, contact details and the 60-service catalogue were retained from the existing GitHub source. The hero uses an AI-edited likeness of Satvik Nayak from his supplied portrait. Server-room and service visuals are illustrative; six project records and their cover art are sourced from his portfolio and resume. The web-plan and digital add-on starting rates are based on the user-specified Sharva’s IT reference, with SN Tech Solutions copy and design. No product availability or testimonials have been fabricated. All package scope and support commitments require business approval before going live.

## Quick preview (Windows)

1. Extract the ZIP.
2. Open the directory in VS Code or File Explorer.
3. Install Node.js 24 LTS if it is not already installed.
4. Double-click `Start_preview.bat` or run `node server/local.mjs` from the folder.
5. Open http://127.0.0.1:4174 for the website; http://127.0.0.1:4174/admin for administration.
6. The terminal prints a **random local-only** password and admin email on each startup. It is not a production credential.
7. Use fake contact details to test. Preview uses a persistent local SQLite database in `data/preview.sqlite`. Forms do not send emails or WhatsApp messages. The WhatsApp links open a draft only after confirmation.
8. Stop with Ctrl+C. If the browser opens before the server starts, reload.

The separately provided **SN_Tech_Interactive_Preview.html** is an offline browser-only review artifact: double-click it or open in Chrome/Edge, navigate normally, and access the admin portal from the footer. Demo login: `preview@sntechsolutions.in` / `Preview2027!`. This is not a secure admin session; records are stored only in browser local storage. The server-backed ZIP is the authoritative functional version.

## Development

```bash
npm ci
npm run build
npm test
npm start
```

The ZIP contains the compiled `dist/` so starting the local server does not require installing dependencies. The program uses Node.js 24's built-in SQLite for the preview and the same query interface as Cloudflare D1. Node >= 22.13 is specified; Node 24 is recommended. Vite, React, GSAP ScrollTrigger and Lenis power the frontend. Scroll-controlled motion is a discrete 36-step camera push using one photo, not a filmed multi-image sequence. Reduced-motion settings are respected.

### Features
- Home, solutions directory with search and category filtering, service detail routes, products, projects, AMC, careers, about, contact, reviews and dark/light themes.
- Website pricing page and home plan section: 4 website packages, 7 digital add-ons and 3 specialist service packages. Admin can create, edit, hide and remove plans, set starting price, billing period, order, included features and support terms. Plan quote links prefill the enquiry category and title.
- Digital services section on the home and solutions pages: 10 featured offerings. Each published service has a detail page, editable descriptions and linked pricing records. Admin can feature any service, link package IDs or unpublish listings. Added 10 specialist services and e-commerce / SEO package rates. Existing admin edits and customer enquiries are preserved by the upgrade.
- Enquiry, application and review forms with persistent storage and reference IDs.
- Admin sign-in, server sessions, image upload, CRUD for services, products, projects, careers and reviews; request/booking-like status workflows, quotations with browser Print/Save PDF, AMC renewal tracking, application management, settings and basic event analytics.
- Optional GA4 with an explicit consent control. Configure the existing property after approval; no analytics data is sent to GA4 in preview.
- Product categories are seeded, actual SKUs, prices, inventory and customer reviews are left for admin to enter.

## Production deployment — after approval only

The current GitHub Pages/Cloudflare domain configuration must be inspected before switching traffic. Do not overwrite the existing website or any production database. Recommended architecture: Cloudflare Worker + Static Assets + D1, plus optional R2 for uploaded photos. The Cloudflare-compatible Worker is `server/worker.mjs`; bundle with esbuild (or compatible Cloudflare build workflow). The static build is `dist/`.

1. Create a staging Worker and a **separate** D1 database after approval. Apply `migrations/0001_schema.sql` followed by `0002_catalogue.sql`, `0003_portfolio_projects.sql`, `0004_website_plans.sql` and `0005_digital_services.sql` once to the new database. Bind it as `DB`.
2. Bind static assets as `ASSETS`; invoke the Worker for API routes, robots/sitemap, HTML page and SPA fallback routes. Use the normal assets cache for hashed static bundles.
3. Optionally create an R2 bucket and bind as `MEDIA`; if absent, uploaded images use D1. Enable production storage only after reviewing the account's available plan and limits.
4. Set secrets `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`. Generate the hash by passing a strong password on stdin to `node server/hash.mjs`. Never commit raw passwords. Set `PREVIEW=true` for staged QA and use a new strong secret. The API defaults to preview if PREVIEW is not literally 'false'.
5. Verify authorization, forms, image uploads, printing, database persistence, responsive layout, accessibility, redirects and analytics consent against staging. Configure anti-bot and rate limits suitable for the actual traffic. Review privacy and retention requirements before accepting real customer data.
6. Import or migrate only approved production content, set the existing measurement ID if applicable, and independently verify the company contact fields. Set `PREVIEW=false` only when approved. This enables indexing and canonical metadata; keep /admin excluded. The production domain stays unchanged until the user explicitly approves cutover. Keep the previous deployment available for rollback.
7. DNS/custom-domain cutover, Cloudflare D1/R2 binding and remote integration checks are NOT performed by this local preview.

## Verification

Production build and automated local API/database tests pass. Tests cover 75 seeded services, 14 seeded pricing records, plan CRUD/public visibility and plan enquiry persistence, admin auth and logout, unauthenticated access rejection, CSRF origin rejection, enquiry + quotation status, AMC contract date validation, application, unpublished-to-approved review, product CRUD, image upload and SPA fallback. Review the offline preview on Windows for final design approval. Cloudflare deployment, D1/R2 remote tests and real email notifications remain pending.

## Pricing reference
The user-selected reference is https://sharvasit.in/website-development and https://sharvasit.in/pricing (accessed 2 January 2027). The four project starting prices and seven digital-service starting rates are adapted as editable preview pricing, not verified SN Tech Solutions contractual commitments. Feature descriptions are newly written. Confirm hosting, domain, support, tax, reporting, software and other third-party costs in each quote. No guaranteed rankings, lifetime free support, unlimited work or 24/7 staffing is asserted.

The additional service catalogue draws from the public Sharva’s IT services page (https://sharvasit.in/services), SEO page (https://sharvasit.in/seo-services) and the company home page, accessed 2 January 2027. All descriptions are original. Digital health and competitor assessments are offered as human-led consultancy enquiries, not as claims of an existing automated analyzer.

## Production deployment (GitHub Pages + Cloudflare D1)
The GitHub Pages custom domain is `sntechsolutions.in` (unchanged). This source is in the redesign folder so the preceding Next.js site remains in repository history. Root `npm run build` creates `out` with all public routes, sitemap, CNAME and social metadata. Cloudflare Pages builds the same source with `npm --prefix redesign run build:cloudflare` and publishes `redesign/cf-dist`. Configure production DB binding `DB` and encrypted `ADMIN_PASSWORD_HASH`, along with `ADMIN_EMAIL` and `PREVIEW=false`. Apply migrations 0001–0005 only to a fresh database or in sequence as appropriate. Do not put the password/hash in the repository. Public requests are allowed only from the business domain; administrator sessions stay on the Cloudflare origin. Website content and enquiries live in D1. Production dashboard: https://sn-tech-solutions.pages.dev/admin. For local testing, run the redesign's npm install, build and start commands. GitHub Pages is not an API server.

## Administrator password recovery

Production admin login uses the private D1 `app_meta` record `admin_auth_v1` after provisioning; it contains only the salted PBKDF2 password hash and SHA-256 hash of a 128-bit random recovery code. The existing encrypted `ADMIN_PASSWORD_HASH` remains a bootstrap credential before the D1 record is provisioned. Never commit either a password or recovery code. The public catalogue does not expose the private metadata. Use **Forgot password?** on the Cloudflare admin portal with the configured email and saved code. A successful reset revokes the previous password, invalidates previously issued sessions and replaces the code. Save the replacement code immediately in a password manager. A signed-in administrator may generate a replacement code under **Account security** after re-entering their current password. No email or OTP service is required. If both the password and recovery code are lost, an authorized operator must re-provision the private D1 auth record through the Cloudflare dashboard; do not clear the record or change customer data. Existing passwords and recovery codes cannot be recovered from their hashes. Older deployments made before this update do not use this D1 credential record; do not roll back to them for authentication.
