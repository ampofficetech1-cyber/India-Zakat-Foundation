# IndiaZakat 2026 — Frontend Prototype

A complete frontend reimagining of IndiaZakat.com — India's Zakat-based crowdfunding
platform — built as a production-quality Next.js 15 application with mock data,
architected for a future ASP.NET Core Web API backend.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Shadcn-style UI (hand-built on
Radix primitives) · Framer Motion · Lucide Icons · React Hook Form + Zod ·
TanStack Table · Embla Carousel · Recharts · next-themes · Sonner

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm run typecheck
npm run lint
```

## Project structure

```
app/                 Routes (App Router) — one folder per page
components/
  ui/                Design-system primitives (button, card, dialog, form, table…)
  layout/             Navbar, mega menu, mobile nav, footer, theme provider
  shared/             Reusable cross-page pieces (cause card, donation sidebar…)
  sections/           Page-specific section compositions (hero, FAQ, forms…)
lib/
  data/               Mock "API" data — causes, categories, testimonials, FAQs…
  services/           Async facade over lib/data — swap the body for real fetch calls
  validations/        Zod schemas for every form
  utils.ts            Formatting + class-merging helpers
types/                Shared TypeScript interfaces
hooks/                Count-up, media query
```

## Connecting the real backend

Every page reads data through `lib/services/*.service.ts`, and every function there is
already `async`. To go live against the ASP.NET Core API:

1. Set `NEXT_PUBLIC_API_BASE_URL` in `.env.local` (see `.env.example`).
2. In each service file, replace the mock-data return with an `apiClient.get(...)` call
   (see `lib/services/api-client.ts`). No page or component needs to change.
3. Wire real authentication in place of the mocked login/signup/forgot-password forms —
   the forms already validate and submit; only the submit handlers need a real endpoint.
4. Swap the Razorpay/Stripe placeholder in `.env.example` and connect a real checkout
   inside `DonationSidebar`'s `handleDonate`.

## Before going live

- Placeholder photography is pulled from `picsum.photos` — replace with real,
  consented cause photography.
- The logo in `components/shared/logo.tsx` is a fresh placeholder mark in the brand
  colors — swap in the real IndiaZakat logo asset.
- Leadership bios, partner names, and testimonials in `lib/data/site-content.ts` are
  illustrative placeholders — replace with approved copy before publishing.
- This reuses the IndiaZakat name and brand palette, so make sure whoever deploys it
  is authorized to do so on IndiaZakat's behalf.
