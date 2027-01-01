# SN Tech Solutions — Website 2.0

**Public website:** https://sntechsolutions.in/ (GitHub Pages)

**Administrator portal:** https://sn-tech-solutions.pages.dev/admin (Cloudflare Pages and D1)

The redesigned React website and Cloudflare API are in [redesign/](redesign/README.md). Public deployment retains the existing domain and GitHub Pages workflow. Install dependencies and run `npm run build` to generate the GitHub Pages `out/` directory. Run `npm run test:redesign` after installing the redesign dependencies to exercise its local API and storage workflows. The production D1 binding and credentials are managed in Cloudflare, never in this repository.

## Earlier website source (retained)

# SN Tech Solutions — Official Business Website

Modern, responsive Next.js business website for **SN Tech Solutions** (*"Your Trusted Partner for Smart Technology Solutions."*), built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, **React Hook Form**, **Zod**, and **Resend**.

## Setup & Execution

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Environment variables**:
   Copy `.env.example` to `.env.local` and optionally configure `RESEND_API_KEY` for direct server-side quote delivery.
3. **Run locally**:
   ```bash
   npm run dev
   ```
4. **Typecheck & Production Build**:
   ```bash
   npm run typecheck
   npm run build
   ```

## Customization
- Edit company details, service catalogs, process steps, FAQs, and founder details in `src/config/company.ts`.
- Replace visual banners inside `public/images/solutions/` or founder portrait at `public/images/founder-satvik.jpg`.

## Vercel Deployment
Import this folder in Vercel, add `NEXT_PUBLIC_SITE_URL=https://www.sntechsolutions.in` (and `RESEND_API_KEY` if used) under **Environment Variables**, and deploy.


## GitHub Pages

The GitHub Actions workflow builds the static site and publishes it from `main`
to [sntechsolutions.in](https://sntechsolutions.in/). In this build the enquiry form
opens a populated email draft. The server build can still use Resend.
